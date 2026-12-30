import{s as A,t as me,c as cn,l as Mn,j as hs,a as cr,p as fn,f as Vn,i as Hs,b as oa,d as af,e as Zr,g as ro,r as gu,h as wo,k as xu,m as zi,n as wi,o as _u,q as vu,u as kl,v as Mu,w as Jr,x as Su,y as aa,z as yu,A as Eo,B as bu,C as Xs,D as wu,E as la,F as Eu,G as Tu}from"./index-Dz1xYtxw.js";const ei={fish:["银鳞鱼","Silverscale",4,2],ore:["星矿","Star ore",5,3],wood:["星木","Wood",4,2],dew:["月露","Dew",3,1],dust:["星砂","Dust",6,3],stew:["月露鱼汤","Moon soup",0,8],grill:["星火烤鱼","Star roast",0,12],tank:["星海鱼缸","Star aquarium",0,17],clock:["潮汐钟","Tide clock",0,21],spring:["樱花灯","Bloom lantern"],summer:["珊瑚灯","Coral lantern"],fall:["枫叶灯","Maple lantern"],winter:["冰晶灯","Frost lantern"],coin:["月币","Coins"]},ca={stew:{fish:1,dew:1},grill:{fish:2,dust:1},tank:{fish:1,ore:2,wood:1},clock:{ore:3,wood:2,dust:1}},Au=[["winter","冰湖星祭","Frozen Lake Festival",{ore:3,stew:1}],["spring","花朝集会","Blossom Fair",{wood:2,fish:2}],["summer","潮汐夜市","Summer Tides",{fish:3,dew:1}],["fall","丰收晚宴","Harvest Feast",{grill:1,wood:2}]],bn=i=>A(...ei[i]),Di=(i,t)=>{var n;const e=["wood","dew","dust"].indexOf(t);return e>=0?i.bag[e]:((n=i.life)==null?void 0:n.stock[t])||0},fa=(i,t)=>Object.entries(t).every(([e,n])=>Di(i,e)>=n);function Ce(i,t,e){if(["tank","clock","spring","summer","fall","winter"].includes(t)&&(e>0||Di(i,t)>0)){const s=i.keepsakes??(i.keepsakes=[]);s.includes(t)||s.push(t)}const n=["wood","dew","dust"].indexOf(t);n>=0?i.bag[n]+=e:i.life.stock[t]=Di(i,t)+e}function Ii(i){const t=new Date(i),e=t.getMonth(),n=t.getFullYear(),s=Math.floor(Date.UTC(n,e,t.getDate())/864e5),r=Au[Math.floor((e+1)%12/3)];return{serial:s,season:r,festival:r[0]+(n+(e===11?1:0)),tasks:["fish","ore",["cook","sell","craft"][s%3]]}}function Ye(i,t){const e=i.life??(i.life={stock:{coin:10},jobs:{},festivals:[],thanks:{},boost:0}),{serial:n}=Ii(t);return(!e.day||e.day.serial!==n)&&(e.day={serial:n,progress:{},claimed:[],wishes:[]}),e}function lf(i){return Array.from(i).reduce((t,e)=>t+e.codePointAt(0),0)}const cf=(i,t)=>["fish","ore","stew","grill"][(lf(i)+t)%4],qs=(i,t)=>["fish","ore","wood"][(lf(i)+t)%3];function Ru(i,t,e){var r;const n=Ye(i,e),s=[];for(const o of t){const a=(r=n.jobs)[o]??(r[o]={since:e}),c=Math.max(0,Math.floor((e-a.since)/9e4));if(!c)continue;const l=qs(o,Ii(a.since).serial),f=Math.min(c,6)*(1+Math.min(2,Math.floor((n.thanks[o]||0)/3)));Ce(i,l,f),s.push({who:o,id:l,n:f}),a.since+=c*9e4}return s}function Cu(i,t,e,n=[],s=Date.now()){var d,g;const r=Ye(i,s),o=r.day,{festival:a,season:c,tasks:l}=Ii(s);let f={},u={},p=t;if(t==="catch"&&["fish","ore"].includes(e)){i.gathers=Math.min(2,(i.gathers||0)+1);const v=n.some(m=>qs(m,o.serial)===e);u[e]=1+Number(v)+ +(r.boost>0),r.boost&&r.boost--,p=e}else if(t==="make"&&Object.hasOwn(ca,e))f=ca[e],u[e]=1,p=["stew","grill"].includes(e)?"cook":"craft";else if(t==="eat"&&["stew","grill"].includes(e)){if(r.boost||!Di(i,e))return;f[e]=1,r.boost=e==="stew"?3:5}else if(t==="buy"&&((d=ei[e])!=null&&d[2]))f.coin=ei[e][2],u[e]=1;else if(t==="sell"&&((g=ei[e])!=null&&g[3]))f[e]=1,u.coin=ei[e][3];else if(t==="wish"&&n.includes(e)){if(o.wishes.includes(e))return;f[cf(e,o.serial)]=1,u={coin:12,dust:1}}else if(t==="daily"&&l.includes(e)){if(o.claimed.includes(e)||!o.progress[e])return;u={coin:6,wood:1}}else if(t==="season"&&e===a){if(r.festivals.includes(a))return;f=c[3],u={[c[0]]:1,coin:15}}else return;if(fa(i,f)){t==="wish"&&(o.wishes.push(e),r.thanks[e]=(r.thanks[e]||0)+1),t==="daily"&&o.claimed.push(e),t==="season"&&r.festivals.push(a),o.progress[p]=(o.progress[p]||0)+1;for(const[v,m]of Object.entries(f))Ce(i,v,-m);for(const[v,m]of Object.entries(u))Ce(i,v,m);return u}}const ua=[["风羽","Wind feather","狮鹫说，第五座岛从海图上消失的那天，风里只剩半句歌。","The griffin heard half a song the day a fifth island vanished from the chart."],["潮珠","Tide pearl","水母从鲸歌里捞出后半句：有人替我们守着被遗忘的梦。","The medusa finds the missing verse in a whale song. Someone still guards our forgotten dreams."],["月种","Moon seed","古树根下埋着守梦人的信：我快忘了自己的名字。","A letter lies beneath the roots. “I guard your dreams, but my own name is fading.”"],["霜钥","Frost key","冰镜浮现一个名字：织夜。四枚信物能唤醒它，谁来接过它的长夜？","A name appears in the ice. Nightweaver. Four seals can wake it, but who will take its watch?"]];function tr(i){const t=i.voyage;return ua.map((e,n)=>{var s,r,o,a,c,l,f;return!!((r=(s=i.saga)==null?void 0:s.tokens)!=null&&r.includes(n)||(a=(o=i.album)==null?void 0:o.chapters)!=null&&a.includes(n)||(l=n?(c=t==null?void 0:t.islands)==null?void 0:c[n]:t==null?void 0:t.ruins)!=null&&l.won||!n&&((f=i.album)!=null&&f.lore)&&!i.album.chapters)})}function ff(i){var e,n;const t=tr(i).flatMap((s,r)=>s?[r]:[]);return!t.length||t.length===((n=(e=i.saga)==null?void 0:e.tokens)==null?void 0:n.length)?!1:((i.saga??(i.saga={})).tokens=t,!0)}const Pu=[["长夜的灯","Lamp of night","你接过灯，织夜第一次入睡。天亮时，窗边多了一封它写给你的梦。","You take the lamp. Nightweaver sleeps for the first time and leaves a dream on your sill."],["流星归海","Starfall","你打开星门，旧梦化作流星。织夜跟着最后一颗星，走进了你的家园。","You open the gate. Dreams fall like stars. Nightweaver follows the last one to your home."],["轮值星河","Shared watch","伙伴把灯分成四盏。四岛从此轮流守夜，你和织夜终于能一起做梦。","Your companions split the lamp in four. The islands take turns keeping watch. You and Nightweaver dream together."],["第五个黎明","The fifth dawn","伙伴唤出织夜的名字。梦群循声归来，在你们脚下织出永不消失的第五岛。","Your friends call Nightweaver by name. Returning dreams weave a fifth island that will never fade."]];function Lu(i,t,e){var o;if(!((o=i.saga)!=null&&o.victory)||!tr(i).every(Boolean)||![0,1].includes(t))return!1;const n=i.saga,s=t+(e>=5?2:0);n.last=s;const r=n.endings??(n.endings=[]);if(r.includes(s)||(Ye(i,Date.now()),Ce(i,"dust",10),r.push(s)),!n.reward){const a=i.visitors??(i.visitors=[]);a.includes("织夜")||a.push("织夜"),Ce(i,"coin",300),n.reward=!0}return!0}const rl=[["霜晶湾","Frost Bay","霜铃兔","Frost Hare","霜羽","Frost plume",10481663,4678030,"❄"],["樱雾岛","Bloom Isle","樱羽雀","Bloom Finch","花羽","Bloom plume",16755928,5600377,"✿"],["珊瑚礁","Coral Reef","潮汐鲸","Tide Whale","海羽","Tide plume",5832676,2124160,"≈"],["琥珀林","Amber Grove","枫灯狐","Maple Fox","枫羽","Maple plume",16759396,8409690,"❖"]];function ds(i=Date.now()){const{serial:t}=Ii(i),e=Math.floor((t+3)/7),n=e*7-3,s=Math.floor((new Date(n*864e5).getUTCMonth()+1)%12/3);let r=e;function o(){return r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296}function a(p){for(let d=p.length-1;d>0;d--){const g=Math.floor(o()*(d+1));[p[d],p[g]]=[p[g],p[d]]}return p}const c=a([0,1,2,3]),l=a([0,1,2,3]),f=a([0,1,2,3]).concat(e%4),u=new Date((n+7)*864e5);return{week:e,season:s,order:c,layout:l,echo:f,pattern:e%4,end:u.getUTCMonth()+1+"/"+u.getUTCDate(),angle:(o()-.5)*.55}}const Mo=(i,t)=>{var e;return((e=i.voyage)==null?void 0:e.week)===t?i.voyage:{week:t,lit:0,petals:[],chest:!1,echo:0}};function Du(i,t,e,n=Date.now()){var o,a;const s=ds(n);if(t!==s.week||((o=i.voyage)==null?void 0:o.week)>t)return!1;const r=Mo(i,t);if(e==="chest"){if(r.chest||r.lit!==4)return!1;r.chest=!0;const c=i.beacons??(i.beacons=[]);c.includes(s.season)||c.push(s.season),Ye(i,n),Ce(i,"beacon"+s.season,1),Ce(i,"coin",20)}else if(Number.isInteger(e)&&e>=4&&e<=6){if(r.petals.includes(e))return!1;if(r.petals.push(e),r.petals.length===3){const c=i.visitors??(i.visitors=[]),l=rl[s.season][2];c.includes(l)||c.push(l),Ye(i,n),Ce(i,"dust",3)}}else if(Number.isInteger(e)&&e>=0&&e<4)if(r.chest){if(r.echo>=5)return!1;if(r.echo=s.echo[r.echo]===e?r.echo+1:0,r.echo===5){const c=(a=i.album??(i.album={})).plumes??(a.plumes=[]);c.includes(s.season)||c.push(s.season),Ye(i,n),Ce(i,"coin",35)}}else{if(r.lit===4)return!1;r.lit=s.order[r.lit]===e?r.lit+1:0}else return!1;return i.voyage=r,!0}const qe=6,ls=32,Iu=[3,7,14,12],rs=i=>/鹿|鲸|狗/.test(i)?"ward":/狐|猫(?!头鹰)/.test(i)?"track":/鸟|雀|猫头鹰/.test(i)?"insight":"swift";function oo(i){let t=i*1987;const e=d=>(t=Math.imul(t,1664525)+1013904223>>>0,Math.floor(t/4294967296*d)),n=Array.from({length:qe*qe},()=>[]),s=[ls],r=new Set(s);for(;s.length;){const d=s.at(-1),g=[d-1,d+1,d-qe,d+qe].filter(m=>m>=0&&m<qe*qe&&!r.has(m)&&(Math.abs(d-m)===qe||Math.floor(d/qe)===Math.floor(m/qe)));if(!g.length){s.pop();continue}const v=g[e(g.length)];n[d].push(v),n[v].push(d),r.add(v),s.push(v)}function o(d,g){const v=[d],m=new Map([[d,null]]);for(const _ of v)for(const y of n[_])m.has(y)||(m.set(y,_),v.push(y));const h=[];for(let _=g;_!=null&&_!==d;_=m.get(_))h.unshift(_);return h}const a=n.map((d,g)=>g).sort((d,g)=>o(ls,d).length-o(ls,g).length),c=a.at(-1),l=[a[9+e(5)],a[21+e(6)]],f=a.filter(d=>d!==c&&d!==ls&&!l.includes(d)&&n[d].length===1).at(-1)??a[18],u=l.map(()=>1+e(13)),p=[e(3),e(3),e(3),e(3)];return{links:n,guardian:c,locks:l,secret:f,path:o,lamps:u,strikes:p}}function ha(i,t,e=0){var s;const n=Mo(i,t);return(e?(s=n.islands)==null?void 0:s[e]:n.ruins)||{lit:[],chest:!1,won:!1}}function Nu(i,t,e,n=Date.now(),s=0){var a;if(!Number.isInteger(s)||s<0||s>4||s===4&&!tr(i).every(Boolean)||ds(n).week!==t||((a=i.voyage)==null?void 0:a.week)>t)return!1;const r=Mo(i,t),o=ha(i,t,s);if(e===0||e===1){if(o.lit.includes(e))return!1;o.lit.push(e)}else if(e==="chest"){if(o.chest)return!1;o.chest=!0,Ye(i,n),Ce(i,"relic",1),Ce(i,"dust",5)}else if(e==="won"){if(o.won||o.lit.length!==2)return!1;o.won=!0,Ye(i,n),Ce(i,"coin",60),(i.album??(i.album={})).aegis=!0}else return!1;return o.chest&&o.won&&uf(i,s,n),s?(r.islands??(r.islands={}))[s]=o:r.ruins=o,i.voyage=r,ff(i),s===4&&o.won&&(i.saga.victory=!0),!0}function uf(i,t,e){const n=i.album??(i.album={});n.lore=!0;const s=n.chapters??(n.chapters=[]);return s.includes(t)?!1:(s.push(t),Ye(i,e),Ce(i,"totem"+t,1),!0)}function Uu(i){var t;return!((t=i.album)!=null&&t.lore)||i.album.chapters?!1:uf(i,0,Date.now())}const Gl=[["星盾 · 每层多挡一次","Ward · Block one more hit per floor"],["复苏 · 恢复 3 心","Bloom · Heal 3 hearts"],["洞察 · 每战多预知一次","Sight · One more reveal per battle"],["破阵 · 守护者少一轮","Breach · One less boss round"],["星钥 · 跳过一道机关","Key · Skip one puzzle"],["炼金 · 每层多得 15 月币","Alchemy · 15 extra coins per floor"]],Fu=[["焰尾蝠","Ember bat"],["棘刺灵","Thorn wisp"],["冰晶蛾","Frost moth"],["潮汐眼","Tide eye"]];function da(i){let t=i.seed+Math.imul(i.floor,2654435761)>>>0;function e(u){return t=Math.imul(t,1664525)+1013904223>>>0,Math.floor(t/4294967296*u)}const n=oo(t),s=e(5),r=e(5),o=[e(4),e(4)],a=[e(5),e(5)];o[1]===o[0]&&(o[1]=(o[1]+1)%4);const c=[0,1,2,3,4,5].filter(u=>![0,3].includes(u)||i.skills[u]<4),l=Array.from({length:3},()=>c.splice(e(c.length),1)[0]),f=[...o,r].map((u,p)=>Array.from({length:p===2?Math.max(3,Math.min(16,4+Math.floor(i.floor/2))-Math.min(4,i.skills[3])):Math.min(6,1+Math.ceil(i.floor/4))},(d,g)=>[e(3),(u+g+e(3))%3]));return{map:n,theme:s,boss:r,enemies:o,locks:a,draft:l,battles:f}}function hf(i){Object.assign(i,{lit:[],defeated:[],won:!1,chest:!1,picked:!1,shield:Math.min(4,i.skills[0])+Number(i.party.some(t=>rs(t)==="ward"))})}function Ou(i,t,e){var s;if(!((s=i.saga)!=null&&s.reward)||!t.length||t.length>2||new Set(t).size!==t.length||!t.every(r=>e.includes(r)))return!1;const n={seed:Math.floor(Math.random()*2**32),floor:1,hp:5,party:t,skills:[0,0,0,0,0,0],rev:0};return hf(n),i.run=n,!0}function Bu(i,t,e){const n=i.run;if(!n||n.seed!==t.seed||n.rev!==t.rev||!n.hp)return!1;if(n.won){if(e!=="next")return!1;n.floor++,hf(n)}else if(n.picked)if(e==="hit")n.shield?n.shield--:n.hp--;else if(e==="chest"){if(n.chest)return!1;n.chest=!0,n.hp++,Ye(i,Date.now()),Ce(i,"dust",5)}else if(e==="mob0"||e==="mob1"){const s=Number(e.at(-1));if(n.defeated.includes(s))return!1;n.defeated.push(s)}else if([0,1,"skip0","skip1"].includes(e)){const s=Number(String(e).at(-1));if(!n.defeated.includes(s)||n.lit.includes(s))return!1;if(typeof e=="string"){if(!n.skills[4])return!1;n.skills[4]--}n.lit.push(s)}else if(e==="won"){if(n.lit.length!==2)return!1;n.won=!0,Ye(i,Date.now()),Ce(i,"coin",30+15*n.skills[5]),Ce(i,"dust",5),n.floor%3===0&&Ce(i,"relic",1),i.depth=Math.max(i.depth||0,n.floor),i.depth>=3&&((i.album??(i.album={})).eclipse=!0),i.depth>=5&&(i.saga.ascended=!0)}else return!1;else{if(!da(n).draft.includes(e))return!1;n.skills[e]++,n.picked=!0,e===1&&(n.hp+=3),e===0&&(n.shield=Math.min(5,n.shield+1))}return n.rev++,!0}function zu({title:i,hint:t,button:e,mode:n,archive:s,roster:r,selected:o,go:a,swap:c,save:l,r:f,plan:u}){const p=s.run,d=()=>c(0,!1),g=()=>c(0,"endless"),v=A("最高通关 ","Best clear ")+(s.depth||0);if(n==="tower")i.textContent=A("无尽梦境","Endless dreams")+" · "+v,t.textContent=A("两名伙伴同行。每层击退两只梦魇、解机关、挑战守护者。第三层解锁蚀月羽冠，第五层织夜进化。","Bring up to two friends. Defeat two nightmares, solve seals and face a keeper. Floor 3 grants the Eclipse crest. Nightweaver evolves on floor 5."),p!=null&&p.hp&&e("resumeRun",A("续玩 · 第 ","Resume · F")+p.floor+" ♥"+p.hp,g),e("party",A("新挑战","New run"),()=>a("party"));else if(n==="party"){i.textContent=A("选择伙伴 ","Choose party ")+o.length+"/2",t.textContent=p!=null&&p.hp?A("开始新挑战会替换当前挑战进度，保留纪录与奖励。","Starting replaces this run. Records and rewards stay."):A("选择一至两名伙伴。每层选一次强化。","Select one or two friends. Draft one perk per floor.");for(const[m,h]of r.entries())e("ally"+m,(o.includes(h)?"✓ ":"")+me(h),()=>{const _=o.indexOf(h);_>=0?o.splice(_,1):(o.length===2&&o.shift(),o.push(h)),a("party")});e("startRun",A("开始挑战","Begin run"),()=>{cn(m=>Ou(m,o,r))?g():t.textContent=A("存档失败，请重试","Could not save. Retry.")}).disabled=!o.length}else if(n==="draft"){i.textContent=A("第 ","Floor ")+f.floor+A(" 层 · 选择强化"," · Pick a perk")+" ♥"+f.hp,t.textContent=A("本局持续生效。护盾强化上限 4，破阵上限 4。","Run perks persist. Ward and Breach cap at 4.");for(const m of u.draft)e("perk"+m,A(...Gl[m]),()=>{l(m)&&a("")})}else n==="lost"?(i.textContent=A("梦醒 · 第 ","Awake · Floor ")+f.floor+" · "+v,t.textContent=A("本局结束，已获得的奖励保留。","Run over. Your earned rewards are safe."),e("retry",A("重新组队","New party"),()=>a("party")),e("leaveRun",A("返回主线","Back to saga"),d)):n==="cleared"?(i.textContent=A("通关 · 第 ","Cleared · Floor ")+f.floor+" · "+v,t.textContent="✦ "+(30+15*f.skills[5])+A(" 月币 · 5 星砂"," coins · 5 dust")+(f.floor%3===0?A(" · 古钥匙"," · Ancient key"):"")+(f.floor===3?A(" · 蚀月羽冠已解锁，前往收藏册穿戴。"," · Eclipse crest unlocked in Companions."):"")+(f.floor===5?A(" · 织夜进化为星翼形态，每战额外预知一次。"," · Nightweaver evolved into Starwing. One extra reveal per fight."):""),e("nextFloor",A("下一层","Next floor"),()=>{l("next")&&g()}),e("leaveRun",A("稍后继续","Save & exit"),d)):(i.textContent=f.party.map(m=>me(m)).join(" × ")+" · "+v,t.textContent="♥ "+f.hp+" · ♢ "+f.shield+`
`+f.skills.map((m,h)=>m?A(...Gl[h]).split(" · ")[0]+" ×"+m:"").filter(Boolean).join(" · "),e("leaveRun",A("保存并返回","Save & exit"),d))}const df=i=>[0,1,2,3].every(t=>{var e;return(e=i==null?void 0:i.endings)==null?void 0:e.includes(t)}),Li=i=>{var t,e;return((e=(t=i.saga)==null?void 0:t.night)==null?void 0:e.rooms.filter(n=>n.won).length)||0};function ku(i){const t=i.saga;if(!(t!=null&&t.reward)||t.night)return!1;const e=[0,1,2,3,4];for(let n=4;n>0;n--){const s=Math.floor(Math.random()*(n+1));[e[n],e[s]]=[e[s],e[n]]}return t.night={seed:Math.floor(Math.random()*1e8),rooms:e.map(n=>({event:n,lit:[],won:!1,chest:!1}))},!0}function Gu(i,t){const e=oo(i+t*3571);return e.strikes.push(...oo(i+t*3571+1).strikes.slice(0,t===4?4:2)),e}const Hu=(i,t)=>(i.event+t+(t%2?1:0)+Math.floor(t/3))%3;function Vu(i,t,e){var s,r;const n=(r=(s=i.saga)==null?void 0:s.night)==null?void 0:r.rooms[t];if(!n||t>Li(i))return!1;if(e===0||e===1){if(n.lit.includes(e))return!1;n.lit.push(e)}else if(e==="chest"){if(n.chest)return!1;n.chest=!0,Ye(i,Date.now()),Ce(i,"dust",15)}else if(e==="listen"||e==="guard"){if(n.choice||n.lit.length!==2)return!1;n.choice=e}else if(e==="won"){if(!n.choice||n.won||n.lit.length!==2)return!1;n.won=!0,Ye(i,Date.now()),Ce(i,"coin",100),t===4&&Ce(i,"totem5",1)}else return!1;return!0}function Wu(i){var t;return!((t=i.saga)!=null&&t.victory)||!df(i.saga)||i.saga.dawn?!1:(Ye(i,Date.now()),Ce(i,"totem6",1),i.saga.dawn=!0,!0)}const Xu=[["无声的钟","Silent bell","钟摆停在你出生前一刻。","The pendulum stopped just before your birth.","钟里藏着你第一次笑的声音。","Inside the bell you hear your very first laugh."],["逆流来信","Letter upstream","一封湿透的信逆流而上，收件人是织夜。","A sodden letter floats upstream to Nightweaver.","信上只有一行：这次，换我等你回家。","One line remains. “My turn to wait for you at home.”"],["睡着的树","Sleeping tree","树在梦里轻声喊你的名字。","A tree whispers your name in its sleep.","树根缠着一枚旧路标，箭头指向你的枕边。","Roots cradle a signpost pointing to your pillow."],["雪中足迹","Snow prints","身后的脚印比你们多一双。","An extra trail of footsteps follows you.","是年幼的织夜。它一直害怕独自醒来。","A younger Nightweaver was afraid to wake alone."],["掉色的星","Fading star","星星的光从织夜指尖漏下。","Starlight slips through Nightweaver’s fingers.","每一束光都是一个醒来后仍记得它的人。","Each ray belongs to someone who remembered it after waking."]];/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ol="188",qu=0,Hl=1,Yu=2,Ys=1,Ku=2,Vs=3,Ni=0,un=1,Ln=2,cs=0,Ks=1,er=2,Vl=3,Wl=4,Zu=5,os=100,Ju=101,$u=102,Qu=103,ju=104,th=200,eh=201,nh=202,ih=203,pf=204,mf=205,sh=206,rh=207,oh=208,ah=209,lh=210,ch=211,fh=212,uh=213,hh=214,pa=0,ma=1,ga=2,nr=3,xa=4,_a=5,va=6,Ma=7,al=0,dh=1,ph=2,ii=0,gf=1,xf=2,_f=3,vf=4,Mf=5,Sf=6,yf=7,bf=300,xi=301,Ui=302,$r=303,Qr=304,Sa=1e3,ni=1001,ya=1002,Fe=1003,To=1004,Xl=1005,pn=1006,mh=1007,ps=1008,_n=1009,wf=1010,Ef=1011,ir=1012,ll=1013,Xn=1014,vn=1015,qn=1016,cl=1017,fl=1018,ms=1020,Tf=35902,Af=35899,Rf=1021,Cf=1022,Wn=1023,ri=1026,jn=1027,ul=1028,hl=1029,Fi=1030,dl=1031,pl=1033,jr=33776,to=33777,eo=33778,no=33779,ba=35840,wa=35841,Ea=35842,Ta=35843,Aa=36196,Ra=37492,Ca=37496,Pa=37488,La=37489,ao=37490,Da=37491,Ia=37808,Na=37809,Ua=37810,Fa=37811,Oa=37812,Ba=37813,za=37814,ka=37815,Ga=37816,Ha=37817,Va=37818,Wa=37819,Xa=37820,qa=37821,Ya=36492,Ka=36494,Za=36495,Ja=36283,$a=36284,lo=36285,Qa=36286,gh=3200,co=0,xh=1,gi="",xn="srgb",fo="srgb-linear",uo="linear",ye="srgb",Ao=7680,_h=519,vh=512,Mh=513,Sh=514,Pf=515,yh=516,bh=517,Lf=518,Df=519,If=35044,ql="300 es",Dn=2e3,sr=2001;function wh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Eh(){const i=rr("canvas");return i.style.display="block",i}const Yl={};function ho(...i){const t="THREE."+i.shift();console.log(t,...i)}function Nf(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function se(...i){i=Nf(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function _e(...i){i=Nf(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function In(...i){const t=i.join(" ");t in Yl||(Yl[t]=!0,se(...i))}function Th(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Ah={[pa]:pa,[ga]:va,[xa]:xa,[nr]:_a,[ma]:ma,[va]:ga,[Ma]:Ma,[_a]:nr};class Oi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Kl=1234567;const Zs=Math.PI/180,or=180/Math.PI;function vi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function ce(i,t,e){return Math.max(t,Math.min(e,i))}function ml(i,t){return(i%t+t)%t}function Rh(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ch(i,t,e){return i!==t?(e-i)/(t-i):0}function Js(i,t,e){return(1-e)*i+e*t}function Ph(i,t,e,n){return Js(i,t,1-Math.exp(-e*n))}function Lh(i,t=1){return t-Math.abs(ml(i,t*2)-t)}function Dh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ih(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Nh(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Uh(i,t){return i+Math.random()*(t-i)}function Fh(i){return i*(.5-Math.random())}function Oh(i){i!==void 0&&(Kl=i);let t=Kl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Bh(i){return i*Zs}function zh(i){return i*or}function kh(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Gh(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function po(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Hh(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),f=o((t+n)/2),u=r((t-n)/2),p=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*f,c*u,c*p,a*l);break;case"YZY":i.set(c*p,a*f,c*u,a*l);break;case"ZXZ":i.set(c*u,c*p,a*f,a*l);break;case"XZX":i.set(a*f,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*f,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*f,a*l);break;default:se("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function So(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gl(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=So(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function xl(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=So(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const gs={DEG2RAD:Zs,RAD2DEG:or,generateUUID:vi,clamp:ce,euclideanModulo:ml,mapLinear:Rh,inverseLerp:Ch,lerp:Js,damp:Ph,pingpong:Lh,smoothstep:Dh,smootherstep:Ih,randInt:Nh,randFloat:Uh,randFloatSpread:Fh,seededRandom:Oh,degToRad:Bh,radToDeg:zh,isPowerOfTwo:kh,ceilPowerOfTwo:Gh,floorPowerOfTwo:po,setQuaternionFromProperEuler:Hh,normalize:xl,denormalize:gl},Ul=class Ul{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ul.prototype.isVector2=!0;let qt=Ul;class bs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],f=n[s+2],u=n[s+3],p=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(u!==v||c!==p||l!==d||f!==g){let m=c*p+l*d+f*g+u*v;m<0&&(p=-p,d=-d,g=-g,v=-v,m=-m);let h=1-a;if(m<.9995){const _=Math.acos(m),y=Math.sin(_);h=Math.sin(h*_)/y,a=Math.sin(a*_)/y,c=c*h+p*a,l=l*h+d*a,f=f*h+g*a,u=u*h+v*a}else{c=c*h+p*a,l=l*h+d*a,f=f*h+g*a,u=u*h+v*a;const _=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=_,l*=_,f*=_,u*=_}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],f=n[s+3],u=r[o],p=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+f*u+c*d-l*p,t[e+1]=c*g+f*p+l*u-a*d,t[e+2]=l*g+f*d+a*p-c*u,t[e+3]=f*g-a*u-c*p-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),f=a(s/2),u=a(r/2),p=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=p*f*u+l*d*g,this._y=l*d*u-p*f*g,this._z=l*f*g+p*d*u,this._w=l*f*u-p*d*g;break;case"YXZ":this._x=p*f*u+l*d*g,this._y=l*d*u-p*f*g,this._z=l*f*g-p*d*u,this._w=l*f*u+p*d*g;break;case"ZXY":this._x=p*f*u-l*d*g,this._y=l*d*u+p*f*g,this._z=l*f*g+p*d*u,this._w=l*f*u-p*d*g;break;case"ZYX":this._x=p*f*u-l*d*g,this._y=l*d*u+p*f*g,this._z=l*f*g-p*d*u,this._w=l*f*u+p*d*g;break;case"YZX":this._x=p*f*u+l*d*g,this._y=l*d*u+p*f*g,this._z=l*f*g-p*d*u,this._w=l*f*u-p*d*g;break;case"XZY":this._x=p*f*u-l*d*g,this._y=l*d*u-p*f*g,this._z=l*f*g+p*d*u,this._w=l*f*u+p*d*g;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],f=e[6],u=e[10],p=n+a+u;if(p>0){const d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(f-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(f-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+f)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,f=e._w;return this._x=n*f+o*a+s*l-r*c,this._y=s*f+o*c+r*a-n*l,this._z=r*f+o*l+n*c-s*a,this._w=o*f-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){const l=Math.acos(a),f=Math.sin(l);c=Math.sin(c*l)/f,e=Math.sin(e*l)/f,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Fl=class Fl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),f=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*f,this.y=n+c*f+a*l-r*u,this.z=s+c*u+r*f-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ro.copy(this).projectOnVector(t),this.sub(Ro)}reflect(t){return this.sub(Ro.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Fl.prototype.isVector3=!0;let Z=Fl;const Ro=new Z,Zl=new bs,Ol=class Ol{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=c,f[6]=n,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],f=n[4],u=n[7],p=n[2],d=n[5],g=n[8],v=s[0],m=s[3],h=s[6],_=s[1],y=s[4],M=s[7],w=s[2],S=s[5],x=s[8];return r[0]=o*v+a*_+c*w,r[3]=o*m+a*y+c*S,r[6]=o*h+a*M+c*x,r[1]=l*v+f*_+u*w,r[4]=l*m+f*y+u*S,r[7]=l*h+f*M+u*x,r[2]=p*v+d*_+g*w,r[5]=p*m+d*y+g*S,r[8]=p*h+d*M+g*x,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8];return e*o*f-e*a*l-n*r*f+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],u=f*o-a*l,p=a*c-f*r,d=l*r-o*c,g=e*u+n*p+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*l-f*n)*v,t[2]=(a*n-s*o)*v,t[3]=p*v,t[4]=(f*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return In("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Co.makeScale(t,e)),this}rotate(t){return In("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Co.makeRotation(-t)),this}translate(t,e){return In("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Co.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ol.prototype.isMatrix3=!0;let oe=Ol;const Co=new oe,Jl=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$l=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vh(){const i={enabled:!0,workingColorSpace:fo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ye&&(s.r=si(s.r),s.g=si(s.g),s.b=si(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ye&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fo]:{primaries:t,whitePoint:n,transfer:uo,toXYZ:Jl,fromXYZ:$l,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:Jl,fromXYZ:$l,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),i}const ge=Vh();function si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ki;class Wh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ki===void 0&&(ki=rr("canvas")),ki.width=t.width,ki.height=t.height;const s=ki.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ki}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=rr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=si(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(si(e[n]/255)*255):e[n]=si(e[n]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Xh=0;class _l{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xh++}),this.uuid=vi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Po(s[o].image)):r.push(Po(s[o]))}else r=Po(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Po(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}let qh=0;const Lo=new Z;class Ke extends Oi{constructor(t=Ke.DEFAULT_IMAGE,e=Ke.DEFAULT_MAPPING,n=ni,s=ni,r=pn,o=ps,a=Wn,c=_n,l=Ke.DEFAULT_ANISOTROPY,f=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=vi(),this.name="",this.source=new _l(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lo).x}get height(){return this.source.getSize(Lo).y}get depth(){return this.source.getSize(Lo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sa:t.x=t.x-Math.floor(t.x);break;case ni:t.x=t.x<0?0:1;break;case ya:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sa:t.y=t.y-Math.floor(t.y);break;case ni:t.y=t.y<0?0:1;break;case ya:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=bf;Ke.DEFAULT_ANISOTROPY=1;const Bl=class Bl{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=ce(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],f=c[4],u=c[8],p=c[1],d=c[5],g=c[9],v=c[2],m=c[6],h=c[10];if(Math.abs(f-p)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+p)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,M=(d+1)/2,w=(h+1)/2,S=(f+p)/4,x=(u+v)/4,E=(g+m)/4;return y>M&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=x/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=E/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=E/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(p-f)*(p-f));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(p-f)/_,this.w=Math.acos((l+d+h-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bl.prototype.isVector4=!0;let Re=Bl;class Yh extends Oi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ke({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){const a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new _l(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Nn extends Yh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Uf extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Kh extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const vo=class vo{constructor(t,e,n,s,r,o,a,c,l,f,u,p,d,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,f,u,p,d,g,v,m)}set(t,e,n,s,r,o,a,c,l,f,u,p,d,g,v,m){const h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=o,h[9]=a,h[13]=c,h[2]=l,h[6]=f,h[10]=u,h[14]=p,h[3]=d,h[7]=g,h[11]=v,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vo().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/Gi.setFromMatrixColumn(t,0).length(),r=1/Gi.setFromMatrixColumn(t,1).length(),o=1/Gi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const p=o*f,d=o*u,g=a*f,v=a*u;e[0]=c*f,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=p-v*l,e[9]=-a*c,e[2]=v-p*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){const p=c*f,d=c*u,g=l*f,v=l*u;e[0]=p+v*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*f,e[9]=-a,e[2]=d*a-g,e[6]=v+p*a,e[10]=o*c}else if(t.order==="ZXY"){const p=c*f,d=c*u,g=l*f,v=l*u;e[0]=p-v*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*f,e[9]=v-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const p=o*f,d=o*u,g=a*f,v=a*u;e[0]=c*f,e[4]=g*l-d,e[8]=p*l+v,e[1]=c*u,e[5]=v*l+p,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const p=o*c,d=o*l,g=a*c,v=a*l;e[0]=c*f,e[4]=v-p*u,e[8]=g*u+d,e[1]=u,e[5]=o*f,e[9]=-a*f,e[2]=-l*f,e[6]=d*u+g,e[10]=p-v*u}else if(t.order==="XZY"){const p=o*c,d=o*l,g=a*c,v=a*l;e[0]=c*f,e[4]=-u,e[8]=l*f,e[1]=p*u+v,e[5]=o*f,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*f,e[10]=v*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zh,t,Jh)}lookAt(t,e,n){const s=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),hi.crossVectors(n,mn),hi.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),hi.crossVectors(n,mn)),hi.normalize(),gr.crossVectors(mn,hi),s[0]=hi.x,s[4]=gr.x,s[8]=mn.x,s[1]=hi.y,s[5]=gr.y,s[9]=mn.y,s[2]=hi.z,s[6]=gr.z,s[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],f=n[1],u=n[5],p=n[9],d=n[13],g=n[2],v=n[6],m=n[10],h=n[14],_=n[3],y=n[7],M=n[11],w=n[15],S=s[0],x=s[4],E=s[8],I=s[12],b=s[1],L=s[5],F=s[9],C=s[13],B=s[2],z=s[6],k=s[10],H=s[14],X=s[3],P=s[7],J=s[11],ht=s[15];return r[0]=o*S+a*b+c*B+l*X,r[4]=o*x+a*L+c*z+l*P,r[8]=o*E+a*F+c*k+l*J,r[12]=o*I+a*C+c*H+l*ht,r[1]=f*S+u*b+p*B+d*X,r[5]=f*x+u*L+p*z+d*P,r[9]=f*E+u*F+p*k+d*J,r[13]=f*I+u*C+p*H+d*ht,r[2]=g*S+v*b+m*B+h*X,r[6]=g*x+v*L+m*z+h*P,r[10]=g*E+v*F+m*k+h*J,r[14]=g*I+v*C+m*H+h*ht,r[3]=_*S+y*b+M*B+w*X,r[7]=_*x+y*L+M*z+w*P,r[11]=_*E+y*F+M*k+w*J,r[15]=_*I+y*C+M*H+w*ht,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],f=t[2],u=t[6],p=t[10],d=t[14],g=t[3],v=t[7],m=t[11],h=t[15],_=c*d-l*p,y=a*d-l*u,M=a*p-c*u,w=o*d-l*f,S=o*p-c*f,x=o*u-a*f;return e*(v*_-m*y+h*M)-n*(g*_-m*w+h*S)+s*(g*y-v*w+h*x)-r*(g*M-v*S+m*x)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],f=t[10];return e*(o*f-a*l)-n*(r*f-a*c)+s*(r*l-o*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],u=t[9],p=t[10],d=t[11],g=t[12],v=t[13],m=t[14],h=t[15],_=e*a-n*o,y=e*c-s*o,M=e*l-r*o,w=n*c-s*a,S=n*l-r*a,x=s*l-r*c,E=f*v-u*g,I=f*m-p*g,b=f*h-d*g,L=u*m-p*v,F=u*h-d*v,C=p*h-d*m,B=_*C-y*F+M*L+w*b-S*I+x*E;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/B;return t[0]=(a*C-c*F+l*L)*z,t[1]=(s*F-n*C-r*L)*z,t[2]=(v*x-m*S+h*w)*z,t[3]=(p*S-u*x-d*w)*z,t[4]=(c*b-o*C-l*I)*z,t[5]=(e*C-s*b+r*I)*z,t[6]=(m*M-g*x-h*y)*z,t[7]=(f*x-p*M+d*y)*z,t[8]=(o*F-a*b+l*E)*z,t[9]=(n*b-e*F-r*E)*z,t[10]=(g*S-v*M+h*_)*z,t[11]=(u*M-f*S-d*_)*z,t[12]=(a*I-o*L-c*E)*z,t[13]=(e*L-n*I+s*E)*z,t[14]=(v*y-g*w-m*_)*z,t[15]=(f*w-u*y+p*_)*z,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,f=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+n,f*c-s*o,0,l*c-s*a,f*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,f=o+o,u=a+a,p=r*l,d=r*f,g=r*u,v=o*f,m=o*u,h=a*u,_=c*l,y=c*f,M=c*u,w=n.x,S=n.y,x=n.z;return s[0]=(1-(v+h))*w,s[1]=(d+M)*w,s[2]=(g-y)*w,s[3]=0,s[4]=(d-M)*S,s[5]=(1-(p+h))*S,s[6]=(m+_)*S,s[7]=0,s[8]=(g+y)*x,s[9]=(m-_)*x,s[10]=(1-(p+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Gi.set(s[0],s[1],s[2]).length();const a=Gi.set(s[4],s[5],s[6]).length(),c=Gi.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Tn.copy(this);const l=1/o,f=1/a,u=1/c;return Tn.elements[0]*=l,Tn.elements[1]*=l,Tn.elements[2]*=l,Tn.elements[4]*=f,Tn.elements[5]*=f,Tn.elements[6]*=f,Tn.elements[8]*=u,Tn.elements[9]*=u,Tn.elements[10]*=u,e.setFromRotationMatrix(Tn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=Dn,c=!1){const l=this.elements,f=2*r/(e-t),u=2*r/(n-s),p=(e+t)/(e-t),d=(n+s)/(n-s);let g,v;if(c)g=r/(o-r),v=o*r/(o-r);else if(a===Dn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===sr)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Dn,c=!1){const l=this.elements,f=2/(e-t),u=2/(n-s),p=-(e+t)/(e-t),d=-(n+s)/(n-s);let g,v;if(c)g=1/(o-r),v=o/(o-r);else if(a===Dn)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===sr)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};vo.prototype.isMatrix4=!0;let ve=vo;const Gi=new Z,Tn=new ve,Zh=new Z(0,0,0),Jh=new Z(1,1,1),hi=new Z,gr=new Z,mn=new Z,Ql=new ve,jl=new bs;class oi{constructor(t=0,e=0,n=0,s=oi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],f=s[9],u=s[2],p=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ql.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ql,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jl.setFromEuler(this),this.setFromQuaternion(jl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}oi.DEFAULT_ORDER="XYZ";class vl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let $h=0;const tc=new Z,Hi=new bs,Yn=new ve,xr=new Z,Ps=new Z,Qh=new Z,jh=new bs,ec=new Z(1,0,0),nc=new Z(0,1,0),ic=new Z(0,0,1),sc={type:"added"},td={type:"removed"},Vi={type:"childadded",child:null},Do={type:"childremoved",child:null};let Io=!0,No=!0;class Ze extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$h++}),this.uuid=vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ze.DEFAULT_UP.clone();const t=new Z,e=new oi,n=new bs,s=new Z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new oe}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=Io,this.matrixWorldAutoUpdate=No,this.matrixWorldNeedsUpdate=!1,this.layers=new vl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hi.setFromAxisAngle(t,e),this.quaternion.multiply(Hi),this}rotateOnWorldAxis(t,e){return Hi.setFromAxisAngle(t,e),this.quaternion.premultiply(Hi),this}rotateX(t){return this.rotateOnAxis(ec,t)}rotateY(t){return this.rotateOnAxis(nc,t)}rotateZ(t){return this.rotateOnAxis(ic,t)}translateOnAxis(t,e){return tc.copy(t).applyQuaternion(this.quaternion),this.position.add(tc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ec,t)}translateY(t){return this.translateOnAxis(nc,t)}translateZ(t){return this.translateOnAxis(ic,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?xr.copy(t):xr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Ps,xr,this.up):Yn.lookAt(xr,Ps,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),Hi.setFromRotationMatrix(Yn),this.quaternion.premultiply(Hi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(_e("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sc),Vi.child=t,this.dispatchEvent(Vi),Vi.child=null):_e("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(td),Do.child=t,this.dispatchEvent(Do),Do.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sc),Vi.child=t,this.dispatchEvent(Vi),Vi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,t,Qh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,jh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),f=o(t.images),u=o(t.shapes),p=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const f=a[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return In('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Io}static set DEFAULT_MATRIX_AUTO_UPDATE(t){In('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Io=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return In('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),No}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){In('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),No=t}}Ze.DEFAULT_UP=new Z(0,1,0);class Le extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ed={type:"move"};class Uo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),h=this._getHandJoint(l,v);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],p=f.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&p>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ed)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},An={h:0,s:0,l:0},Ei={h:0,s:0,l:0};function Fo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ie{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=ml(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Fo(o,r,t+1/3),this.g=Fo(o,r,t),this.b=Fo(o,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=xn){function n(r){r!==void 0&&parseFloat(r)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xn){const n=Ff[t.toLowerCase()];return n!==void 0?this.setHex(n,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=si(t.r),this.g=si(t.g),this.b=si(t.b),this}copyLinearToSRGB(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xn){return ge.workingToColorSpace(nn.copy(this),t),Math.round(ce(nn.r*255,0,255))*65536+Math.round(ce(nn.g*255,0,255))*256+Math.round(ce(nn.b*255,0,255))}getHexString(t=xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(nn.copy(this),e);const n=nn.r,s=nn.g,r=nn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const f=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=f<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=xn){ge.workingToColorSpace(nn.copy(this),t);const e=nn.r,n=nn.g,s=nn.b;return t!==xn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(An),this.setHSL(An.h+t,An.s+e,An.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(An),t.getHSL(Ei),An.s===0&&(An.h=Ei.h),Ei.s===0&&(Ei.h=An.h);const n=Js(An.h,Ei.h,e),s=Js(An.s,Ei.s,e),r=Js(An.l,Ei.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new ie;ie.NAMES=Ff;class ws{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ie(t),this.density=e}clone(){return new ws(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class fr extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Rn=new Z,Kn=new Z,Oo=new Z,Zn=new Z,Wi=new Z,Xi=new Z,rc=new Z,Bo=new Z,zo=new Z,ko=new Z,Go=new Re,Ho=new Re,Vo=new Re;class ti{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Rn.subVectors(t,e),s.cross(Rn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Rn.subVectors(s,e),Kn.subVectors(n,e),Oo.subVectors(t,e);const o=Rn.dot(Rn),a=Rn.dot(Kn),c=Rn.dot(Oo),l=Kn.dot(Kn),f=Kn.dot(Oo),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const p=1/u,d=(l*c-a*f)*p,g=(o*f-a*c)*p;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Zn.x),c.addScaledVector(o,Zn.y),c.addScaledVector(a,Zn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Go.setScalar(0),Ho.setScalar(0),Vo.setScalar(0),Go.fromBufferAttribute(t,e),Ho.fromBufferAttribute(t,n),Vo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Go,r.x),o.addScaledVector(Ho,r.y),o.addScaledVector(Vo,r.z),o}static isFrontFacing(t,e,n,s){return Rn.subVectors(n,e),Kn.subVectors(t,e),Rn.cross(Kn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),Rn.cross(Kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ti.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ti.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return ti.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return ti.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ti.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Wi.subVectors(s,n),Xi.subVectors(r,n),Bo.subVectors(t,n);const c=Wi.dot(Bo),l=Xi.dot(Bo);if(c<=0&&l<=0)return e.copy(n);zo.subVectors(t,s);const f=Wi.dot(zo),u=Xi.dot(zo);if(f>=0&&u<=f)return e.copy(s);const p=c*u-f*l;if(p<=0&&c>=0&&f<=0&&c-f>0)return o=c/(c-f),e.copy(n).addScaledVector(Wi,o);ko.subVectors(t,r);const d=Wi.dot(ko),g=Xi.dot(ko);if(g>=0&&d<=g)return e.copy(r);const v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Xi,a);const m=f*g-d*u;if(m<=0&&u-f>=0&&d-g>=0)return rc.subVectors(r,s),a=(u-f)/(u-f+(d-g)),e.copy(s).addScaledVector(rc,a);const h=1/(m+v+p);return o=v*h,a=p*h,e.copy(n).addScaledVector(Wi,o).addScaledVector(Xi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Bi{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Cn):Cn.fromBufferAttribute(r,o),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_r.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_r.copy(n.boundingBox)),_r.applyMatrix4(t.matrixWorld),this.union(_r)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ls),vr.subVectors(this.max,Ls),qi.subVectors(t.a,Ls),Yi.subVectors(t.b,Ls),Ki.subVectors(t.c,Ls),!Wo(nd,qi,Yi,Ki,vr)))return!1;di.subVectors(Yi,qi),pi.subVectors(Ki,Yi),Ti.subVectors(qi,Ki);let e=[0,-di.z,di.y,0,-pi.z,pi.y,0,-Ti.z,Ti.y,di.z,0,-di.x,pi.z,0,-pi.x,Ti.z,0,-Ti.x,-di.y,di.x,0,-pi.y,pi.x,0,-Ti.y,Ti.x,0];return Wo(e,qi,Yi,Ki,vr)?(Mr.crossVectors(di,pi),e=[Mr.x,Mr.y,Mr.z],Wo(e,qi,Yi,Ki,vr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Jn=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Cn=new Z,_r=new Bi,qi=new Z,Yi=new Z,Ki=new Z,di=new Z,pi=new Z,Ti=new Z,Ls=new Z,vr=new Z,Mr=new Z,Ai=new Z,nd=[1,0,0,0,1,0,0,0,1];function Wo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ai.fromArray(i,r);const a=s.x*Math.abs(Ai.x)+s.y*Math.abs(Ai.y)+s.z*Math.abs(Ai.z),c=t.dot(Ai),l=e.dot(Ai),f=n.dot(Ai);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}const Be=new Z,Sr=new qt;let id=0;class Un extends Oi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:id++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=If,this.updateRanges=[],this.gpuType=vn,this.version=0,this._normalizationScale=t!==void 0?So(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Sr.fromBufferAttribute(this,e),Sr.applyMatrix3(t),this.setXY(e,Sr.x,Sr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):gl(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):xl(t,this.array)}}class Of extends Un{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Bf extends Un{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class de extends Un{constructor(t,e,n){super(new Float32Array(t),e,n)}}const sd=new Bi,Ds=new Z,Xo=new Z;class Es{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):sd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ds.subVectors(t,this.center);const e=Ds.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ds,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ds.copy(t.center).add(Xo)),this.expandByPoint(Ds.copy(t.center).sub(Xo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let rd=0;const yn=new ve,qo=new Ze,Zi=new Z,gn=new Bi,Is=new Bi,Bn=new Z,yr=new Z,br=new Z;class Oe extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wh(t)?Bf:Of)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new oe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,n){return yn.makeTranslation(t,e,n),this.applyMatrix4(yn),this}scale(t,e,n){return yn.makeScale(t,e,n),this.applyMatrix4(yn),this}lookAt(t){return qo.lookAt(t),qo.updateMatrix(),this.applyMatrix4(qo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new de(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){_e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(yr.addVectors(this.boundingBox.min,gn.min),br.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(yr),this.boundingBox.expandByPoint(br)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Es);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){_e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){const n=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Is.setFromBufferAttribute(a),this.morphTargetsRelative?(yr.addVectors(gn.min,Is.min),br.addVectors(gn.max,Is.max),gn.expandByPoint(yr),gn.expandByPoint(br)):(gn.expandByPoint(Is.min),gn.expandByPoint(Is.max))}gn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Bn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Bn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)Bn.fromBufferAttribute(a,l),c&&(Zi.fromBufferAttribute(t,l),Bn.add(Zi)),s=Math.max(s,n.distanceToSquared(Bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&_e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){_e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Un(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new Z,c[I]=new Z;const f=new Z,u=new Z,p=new Z,d=new qt,g=new qt,v=new qt,m=new Z,h=new Z;function _(I,b,L){l[I]=l[b]=l[L]=1,f.fromBufferAttribute(n,I),u.fromBufferAttribute(n,b),p.fromBufferAttribute(n,L),d.fromBufferAttribute(r,I),g.fromBufferAttribute(r,b),v.fromBufferAttribute(r,L),u.sub(f),p.sub(f),g.sub(d),v.sub(d);const F=1/(g.x*v.y-v.x*g.y);isFinite(F)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(p,-g.y).multiplyScalar(F),h.copy(p).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(F),a[I].add(m),a[b].add(m),a[L].add(m),c[I].add(h),c[b].add(h),c[L].add(h))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,b=y.length;I<b;++I){const L=y[I],F=L.start,C=L.count;for(let B=F,z=Math.min(t.count,F+C);B<z;B+=3)_(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const M=new Z,w=new Z,S=new Z,x=new Z;function E(I){S.fromBufferAttribute(s,I),x.copy(S);const b=a[I];M.copy(b),M.sub(S.multiplyScalar(S.dot(b))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),w.crossVectors(x,b);const F=w.dot(c[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,F)}for(let I=0,b=n.count;I<b;++I)l[I]&&E(I);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Un(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);const s=new Z,r=new Z,o=new Z,a=new Z,c=new Z,l=new Z,f=new Z,u=new Z;if(t)for(let p=0,d=t.count;p<d;p+=3){const g=t.getX(p+0),v=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(f),c.add(f),l.add(f),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,d=e.count;p<d;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),n.setXYZ(p+0,f.x,f.y,f.z),n.setXYZ(p+1,f.x,f.y,f.z),n.setXYZ(p+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Bn.fromBufferAttribute(t,e),Bn.normalize(),t.setXYZ(e,Bn.x,Bn.y,Bn.z)}toNonIndexed(){function t(a,c){const l=a.array,f=a.itemSize,u=a.normalized,p=new l.constructor(c.length*f);let d=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*f;for(let h=0;h<f;h++)p[g++]=l[d++]}return new Un(p,f,u)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Oe,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let f=0,u=l.length;f<u;f++){const p=l[f],d=t(p,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let u=0,p=l.length;u<p;u++){const d=l[u];f.push(d.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const f=s[l];this.setAttribute(l,f.clone(e))}const r=t.morphAttributes;for(const l in r){const f=[],u=r[l];for(let p=0,d=u.length;p<d;p++)f.push(u[p].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,f=o.length;l<f;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class od{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=If,this.updateRanges=[],this.version=0,this.uuid=vi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=oc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=oc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function oc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=vi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const on=new Z;class mo{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?So(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ho("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Un(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new mo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ho("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):gl(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):xl(t,this.data.array)}}const Yo=new Z,ad=new Z,ld=new oe;class Pn{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Yo.subVectors(n,e).cross(ad.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(Yo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ld.getNormalMatrix(t),s=this.coplanarPoint(Yo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let cd=0;class Mi extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=vi(),this.name="",this.type="Material",this.blending=Ks,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pf,this.blendDst=mf,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ao,this.stencilZFail=Ao,this.stencilZPass=Ao,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ie().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Pn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new qt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class zf extends Mi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ji;const Ns=new Z,$i=new Z,Qi=new Z,ji=new qt,Us=new qt,kf=new ve,wr=new Z,Fs=new Z,Er=new Z,ac=new qt,Ko=new qt,lc=new qt;class fd extends Ze{constructor(t=new zf){if(super(),this.isSprite=!0,this.type="Sprite",Ji===void 0){Ji=new Oe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new od(e,5);Ji.setIndex([0,1,2,0,2,3]),Ji.setAttribute("position",new mo(n,3,0,!1)),Ji.setAttribute("uv",new mo(n,2,3,!1))}this.geometry=Ji,this.material=t,this.center=new qt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&_e('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$i.setFromMatrixScale(this.matrixWorld),kf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Qi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$i.multiplyScalar(-Qi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Tr(wr.set(-.5,-.5,0),Qi,o,$i,s,r),Tr(Fs.set(.5,-.5,0),Qi,o,$i,s,r),Tr(Er.set(.5,.5,0),Qi,o,$i,s,r),ac.set(0,0),Ko.set(1,0),lc.set(1,1);let a=t.ray.intersectTriangle(wr,Fs,Er,!1,Ns);if(a===null&&(Tr(Fs.set(-.5,.5,0),Qi,o,$i,s,r),Ko.set(0,1),a=t.ray.intersectTriangle(wr,Er,Fs,!1,Ns),a===null))return;const c=t.ray.origin.distanceTo(Ns);c<t.near||c>t.far||e.push({distance:c,point:Ns.clone(),uv:ti.getInterpolation(Ns,wr,Fs,Er,ac,Ko,lc,new qt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}}function Tr(i,t,e,n,s,r){ji.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Us.x=r*ji.x-s*ji.y,Us.y=s*ji.x+r*ji.y):Us.copy(ji),i.copy(t),i.x+=Us.x,i.y+=Us.y,i.applyMatrix4(kf)}const $n=new Z,Zo=new Z,Ar=new Z,Rr=new Z;class Ml{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=$n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($n.copy(this.origin).addScaledVector(this.direction,e),$n.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Zo.copy(t).add(e).multiplyScalar(.5),Ar.copy(e).sub(t).normalize(),Rr.copy(this.origin).sub(Zo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Ar),a=Rr.dot(this.direction),c=-Rr.dot(Ar),l=Rr.lengthSq(),f=Math.abs(1-o*o);let u,p,d,g;if(f>0)if(u=o*c-a,p=o*a-c,g=r*f,u>=0)if(p>=-g)if(p<=g){const v=1/f;u*=v,p*=v,d=u*(u+o*p+2*a)+p*(o*u+p+2*c)+l}else p=r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*c)+l;else p=-r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*c)+l;else p<=-g?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+p*(p+2*c)+l):p<=g?(u=0,p=Math.min(Math.max(-r,-c),r),d=p*(p+2*c)+l):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+p*(p+2*c)+l);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Zo).addScaledVector(Ar,p),d}intersectSphere(t,e){if(t.radius<0)return null;$n.subVectors(t.center,this.origin);const n=$n.dot(this.direction),s=$n.dot($n)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),f>=0?(r=(t.min.y-p.y)*f,o=(t.max.y-p.y)*f):(r=(t.max.y-p.y)*f,o=(t.min.y-p.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-p.z)*u,c=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,c=(t.min.z-p.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,$n)!==null}intersectTriangle(t,e,n,s,r){const o=this.origin,a=this.direction,c=a.x,l=a.y,f=a.z,u=t.x-o.x,p=t.y-o.y,d=t.z-o.z,g=e.x-o.x,v=e.y-o.y,m=e.z-o.z,h=n.x-o.x,_=n.y-o.y,y=n.z-o.z,M=Math.abs(c),w=Math.abs(l),S=Math.abs(f);let x,E,I,b,L,F,C,B,z,k,H,X;if(M>=w&&M>=S?(I=c,F=u,z=g,X=h,c>=0?(x=l,E=f,b=p,L=d,C=v,B=m,k=_,H=y):(x=f,E=l,b=d,L=p,C=m,B=v,k=y,H=_)):w>=S?(I=l,F=p,z=v,X=_,l>=0?(x=f,E=c,b=d,L=u,C=m,B=g,k=y,H=h):(x=c,E=f,b=u,L=d,C=g,B=m,k=h,H=y)):(I=f,F=d,z=m,X=y,f>=0?(x=c,E=l,b=u,L=p,C=g,B=v,k=h,H=_):(x=l,E=c,b=p,L=u,C=v,B=g,k=_,H=h)),I===0)return null;const P=x/I,J=E/I,ht=1/I,_t=b-P*F,mt=L-J*F,nt=C-P*z,ft=B-J*z,At=k-P*X,Q=H-J*X,ot=At*ft-Q*nt,K=_t*Q-mt*At,xt=nt*mt-ft*_t;if(s){if(ot<0||K<0||xt<0)return null}else if((ot<0||K<0||xt<0)&&(ot>0||K>0||xt>0))return null;const q=ot+K+xt;if(q===0)return null;const $=ht*(ot*F+K*z+xt*X);return(q>0?$<0:$>0)?null:this.at($/q,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class we extends Mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const cc=new ve,Ri=new Ml,Cr=new Es,fc=new Z,Pr=new Z,Lr=new Z,Dr=new Z,uc=new Z,hc=new Z,dc=new Z,Ir=new qt,Nr=new qt,Ur=new qt,Jo=new Re,Fr=new Re,pc=new Z,Or=new Z;class ae extends Ze{constructor(t=new Oe,e=new we){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);const c=this.morphTargetInfluences;if(o&&c){Fr.setScalar(0);for(let l=0,f=o.length;l<f;l++){const u=c[l];u!==0&&(Jo.fromBufferAttribute(o[l],e),a?Fr.addScaledVector(Jo,u):Fr.addScaledVector(Jo.sub(n),u))}n.add(Fr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(r),Ri.copy(t.ray).recast(t.near),!(Cr.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(Cr,fc)===null||Ri.origin.distanceToSquared(fc)>(t.far-t.near)**2))&&(cc.copy(r).invert(),Ri.copy(t.ray).applyMatrix4(cc),!(n.boundingBox!==null&&Ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ri)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){const m=p[g],h=o[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=_,w=y;M<w;M+=3){const S=a.getX(M),x=a.getX(M+1),E=a.getX(M+2);s=Br(this,h,t,n,l,f,u,S,x,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,h=v;m<h;m+=3){const _=a.getX(m),y=a.getX(m+1),M=a.getX(m+2);s=Br(this,o,t,n,l,f,u,_,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){const m=p[g],h=o[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=_,w=y;M<w;M+=3){const S=M,x=M+1,E=M+2;s=Br(this,h,t,n,l,f,u,S,x,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=g,h=v;m<h;m+=3){const _=m,y=m+1,M=m+2;s=Br(this,o,t,n,l,f,u,_,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function ud(i,t,e,n,s,r,o,a){let c;if(t.side===un?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Ni,a),c===null)return null;Or.copy(a),Or.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Or);return l<e.near||l>e.far?null:{distance:l,point:Or.clone(),object:i}}function Br(i,t,e,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,Pr),i.getVertexAttribute("position",c,Lr),i.getVertexAttribute("position",l,Dr);const f=ud(i,t,e,n,Pr,Lr,Dr,pc);if(f){const u=new Z;ti.getBarycoord(pc,Pr,Lr,Dr,u),s&&(i.getVertexAttribute("uv",a,Ir),i.getVertexAttribute("uv",c,Nr),i.getVertexAttribute("uv",l,Ur),f.uv=new qt().addScaledVector(Ir,u.x).addScaledVector(Nr,u.y).addScaledVector(Ur,u.z)),r&&(i.getVertexAttribute("uv1",a,Ir),i.getVertexAttribute("uv1",c,Nr),i.getVertexAttribute("uv1",l,Ur),f.uv1=new qt().addScaledVector(Ir,u.x).addScaledVector(Nr,u.y).addScaledVector(Ur,u.z)),o&&(i.getVertexAttribute("normal",a,uc),i.getVertexAttribute("normal",c,hc),i.getVertexAttribute("normal",l,dc),f.normal=new Z().addScaledVector(uc,u.x).addScaledVector(hc,u.y).addScaledVector(dc,u.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const p={a,b:c,c:l,normal:new Z,materialIndex:0};ti.getNormal(Pr,Lr,Dr,p.normal),f.face=p,f.barycoord=u}return f}class Gf extends Ke{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Fe,f=Fe,u,p){super(null,o,a,c,l,f,s,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mc extends Un{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ts=new ve,gc=new ve,zr=[],xc=new Bi,hd=new ve,Os=new ae,Bs=new Es;class xs extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new mc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ts),xc.copy(t.boundingBox).applyMatrix4(ts),this.boundingBox.union(xc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Es),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ts),Bs.copy(t.boundingSphere).applyMatrix4(ts),this.boundingSphere.union(Bs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Os.geometry=this.geometry,Os.material=this.material,Os.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bs.copy(this.boundingSphere),Bs.applyMatrix4(n),t.ray.intersectsSphere(Bs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ts),gc.multiplyMatrices(n,ts),Os.matrixWorld=gc,Os.raycast(t,zr);for(let o=0,a=zr.length;o<a;o++){const c=zr[o];c.instanceId=r,c.object=this,e.push(c)}zr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new mc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gf(new Float32Array(s*this.count),s,this.count,ul,vn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Ci=new Es,dd=new qt(.5,.5),kr=new Z;class ar{constructor(t=new Pn,e=new Pn,n=new Pn,s=new Pn,r=new Pn,o=new Pn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Dn,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],f=r[4],u=r[5],p=r[6],d=r[7],g=r[8],v=r[9],m=r[10],h=r[11],_=r[12],y=r[13],M=r[14],w=r[15];if(s[0].setComponents(l-o,d-f,h-g,w-_).normalize(),s[1].setComponents(l+o,d+f,h+g,w+_).normalize(),s[2].setComponents(l+a,d+u,h+v,w+y).normalize(),s[3].setComponents(l-a,d-u,h-v,w-y).normalize(),n)s[4].setComponents(c,p,m,M).normalize(),s[5].setComponents(l-c,d-p,h-m,w-M).normalize();else if(s[4].setComponents(l-c,d-p,h-m,w-M).normalize(),e===Dn)s[5].setComponents(l+c,d+p,h+m,w+M).normalize();else if(e===sr)s[5].setComponents(c,p,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(t){Ci.center.set(0,0,0);const e=dd.distanceTo(t.center);return Ci.radius=.7071067811865476+e,Ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(kr.x=s.normal.x>0?t.max.x:t.min.x,kr.y=s.normal.y>0?t.max.y:t.min.y,kr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(kr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const _c=new ve;class Sl{constructor(){this.coordinateSystem=Dn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];_c.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ar),n[s].setFromProjectionMatrix(_c,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ar),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new Sl().copy(this)}}class yl extends Mi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const vc=new ve,ja=new Ml,Gr=new Es,Hr=new Z;class Hf extends Ze{constructor(t=new Oe,e=new yl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(s),Gr.radius+=r,t.ray.intersectsSphere(Gr)===!1)return;vc.copy(s).invert(),ja.copy(t.ray).applyMatrix4(vc);const a=r/s.getMaxScaleOnAxis(),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const p=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=p,v=d;g<v;g++){const m=l.getX(g);Hr.fromBufferAttribute(u,m),Mc(Hr,m,c,s,t,e,this)}}else{const p=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=p,v=d;g<v;g++)Hr.fromBufferAttribute(u,g),Mc(Hr,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Mc(i,t,e,n,s,r,o){const a=ja.distanceSqToPoint(i);if(a<e){const c=new Z;ja.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Vf extends Ke{constructor(t=[],e=xi,n,s,r,o,a,c,l,f){super(t,e,n,s,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class pd extends Ke{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _s extends Ke{constructor(t,e,n=Xn,s,r,o,a=Fe,c=Fe,l,f=ri,u=1){if(f!==ri&&f!==jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:t,height:e,depth:u};super(p,s,r,o,a,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _l(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Wf extends _s{constructor(t,e=Xn,n=xi,s,r,o=Fe,a=Fe,c,l=ri){const f={width:t,height:t,depth:1},u=[f,f,f,f,f,f];super(t,t,e,n,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Xf extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class sn extends Oe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],f=[],u=[];let p=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(f,3)),this.setAttribute("uv",new de(u,2));function g(v,m,h,_,y,M,w,S,x,E,I){const b=M/x,L=w/E,F=M/2,C=w/2,B=S/2,z=x+1,k=E+1;let H=0,X=0;const P=new Z;for(let J=0;J<k;J++){const ht=J*L-C;for(let _t=0;_t<z;_t++){const mt=_t*b-F;P[v]=mt*_,P[m]=ht*y,P[h]=B,l.push(P.x,P.y,P.z),P[v]=0,P[m]=0,P[h]=S>0?1:-1,f.push(P.x,P.y,P.z),u.push(_t/x),u.push(1-J/E),H+=1}}for(let J=0;J<E;J++)for(let ht=0;ht<x;ht++){const _t=p+ht+z*J,mt=p+ht+z*(J+1),nt=p+(ht+1)+z*(J+1),ft=p+(ht+1)+z*J;c.push(_t,mt,ft),c.push(mt,nt,ft),X+=6}a.addGroup(d,X,I),d+=X,p+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class bl extends Oe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],c=[],l=[],f=e/2,u=Math.PI/2*t,p=e,d=2*u+p,g=n*2+r,v=s+1,m=new Z,h=new Z;for(let _=0;_<=g;_++){let y=0,M=0,w=0,S=0;if(_<=n){const I=_/n,b=I*Math.PI/2;M=-f-t*Math.cos(b),w=t*Math.sin(b),S=-t*Math.cos(b),y=I*u}else if(_<=n+r){const I=(_-n)/r;M=-f+I*e,w=t,S=0,y=u+I*p}else{const I=(_-n-r)/n,b=I*Math.PI/2;M=f+t*Math.sin(b),w=t*Math.cos(b),S=t*Math.sin(b),y=u+p+I*u}const x=Math.max(0,Math.min(1,y/d));let E=0;_===0?E=-.5/s:_===g&&(E=.5/s);for(let I=0;I<=s;I++){const b=I/s,L=b*Math.PI*2,F=Math.sin(L),C=Math.cos(L);h.x=-w*C,h.y=M,h.z=w*F,a.push(h.x,h.y,h.z),m.set(-w*C,S,w*F),m.normalize(),c.push(m.x,m.y,m.z),l.push(b+E,x)}if(_>0){const I=(_-1)*v;for(let b=0;b<s;b++){const L=I+b,F=I+b+1,C=_*v+b,B=_*v+b+1;o.push(L,F,C),o.push(F,B,C)}}}this.setIndex(o),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(c,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bl(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class vs extends Oe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new Z,f=new qt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){const d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),f.x=(o[p]/t+1)/2,f.y=(o[p+1]/t+1)/2,c.push(f.x,f.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(a,3)),this.setAttribute("uv",new de(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vs(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class De extends Oe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const f=[],u=[],p=[],d=[];let g=0;const v=[],m=n/2;let h=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new de(u,3)),this.setAttribute("normal",new de(p,3)),this.setAttribute("uv",new de(d,2));function _(){const M=new Z,w=new Z;let S=0;const x=(e-t)/n;for(let E=0;E<=r;E++){const I=[],b=E/r,L=b*(e-t)+t;for(let F=0;F<=s;F++){const C=F/s,B=C*c+a,z=Math.sin(B),k=Math.cos(B);w.x=L*z,w.y=-b*n+m,w.z=L*k,u.push(w.x,w.y,w.z),M.set(z,x,k).normalize(),p.push(M.x,M.y,M.z),d.push(C,1-b),I.push(g++)}v.push(I)}for(let E=0;E<s;E++)for(let I=0;I<r;I++){const b=v[I][E],L=v[I+1][E],F=v[I+1][E+1],C=v[I][E+1];(t>0||I!==0)&&(f.push(b,L,C),S+=3),(e>0||I!==r-1)&&(f.push(L,F,C),S+=3)}l.addGroup(h,S,0),h+=S}function y(M){const w=g,S=new qt,x=new Z;let E=0;const I=M===!0?t:e,b=M===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*b,0),p.push(0,b,0),d.push(.5,.5),g++;const L=g;for(let F=0;F<=s;F++){const B=F/s*c+a,z=Math.cos(B),k=Math.sin(B);x.x=I*k,x.y=m*b,x.z=I*z,u.push(x.x,x.y,x.z),p.push(0,b,0),S.x=z*.5+.5,S.y=k*.5*b+.5,d.push(S.x,S.y),g++}for(let F=0;F<s;F++){const C=w+F,B=L+F;M===!0?f.push(B,B+1,C):f.push(B+1,B,C),E+=3}l.addGroup(h,E,M===!0?1:2),h+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new De(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class wn extends De{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new wn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ur extends Oe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),f(),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(r.slice(),3)),this.setAttribute("uv",new de(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const y=new Z,M=new Z,w=new Z;for(let S=0;S<e.length;S+=3)d(e[S+0],y),d(e[S+1],M),d(e[S+2],w),c(y,M,w,_)}function c(_,y,M,w){const S=w+1,x=[];for(let E=0;E<=S;E++){x[E]=[];const I=_.clone().lerp(M,E/S),b=y.clone().lerp(M,E/S),L=S-E;for(let F=0;F<=L;F++)F===0&&E===S?x[E][F]=I:x[E][F]=I.clone().lerp(b,F/L)}for(let E=0;E<S;E++)for(let I=0;I<2*(S-E)-1;I++){const b=Math.floor(I/2);I%2===0?(p(x[E][b+1]),p(x[E+1][b]),p(x[E][b])):(p(x[E][b+1]),p(x[E+1][b+1]),p(x[E+1][b]))}}function l(_){const y=new Z;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(_),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function f(){const _=new Z;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];const M=m(_)/2/Math.PI+.5,w=h(_)/Math.PI+.5;o.push(M,1-w)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){const y=o[_+0],M=o[_+2],w=o[_+4],S=Math.max(y,M,w),x=Math.min(y,M,w);S>.9&&x<.1&&(y<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),w<.2&&(o[_+4]+=1))}}function p(_){r.push(_.x,_.y,_.z)}function d(_,y){const M=_*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function g(){const _=new Z,y=new Z,M=new Z,w=new Z,S=new qt,x=new qt,E=new qt;for(let I=0,b=0;I<r.length;I+=9,b+=6){_.set(r[I+0],r[I+1],r[I+2]),y.set(r[I+3],r[I+4],r[I+5]),M.set(r[I+6],r[I+7],r[I+8]),S.set(o[b+0],o[b+1]),x.set(o[b+2],o[b+3]),E.set(o[b+4],o[b+5]),w.copy(_).add(y).add(M).divideScalar(3);const L=m(w);v(S,b+0,_,L),v(x,b+2,y,L),v(E,b+4,M,L)}}function v(_,y,M,w){w<0&&_.x===1&&(o[y]=_.x-1),M.x===0&&M.z===0&&(o[y]=w/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function h(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ur(t.vertices,t.indices,t.radius,t.detail)}}class lr extends ur{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new lr(t.radius,t.detail)}}class ai{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){se("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const f=n[s],p=n[s+1]-f,d=(o-f)/p;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new qt:new Z);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new Z,s=[],r=[],o=[],a=new Z,c=new ve;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new Z)}r[0]=new Z,o[0]=new Z;let l=Number.MAX_VALUE;const f=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);f<=l&&(l=f,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ce(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ce(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class qf extends ai{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new qt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=c-this.aX,d=l-this.aY;c=p*f-d*u+this.aX,l=p*u+d*f+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class md extends qf{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function wl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,f,u){let p=(o-r)/l-(a-r)/(l+f)+(a-o)/f,d=(a-o)/f-(c-o)/(f+u)+(c-a)/u;p*=f,d*=f,s(o,a,p,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Sc=new Z,yc=new Z,$o=new wl,Qo=new wl,jo=new wl;class Yf extends ai{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Z){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,f;this.closed||a>0?l=s[(a-1)%r]:(yc.subVectors(s[0],s[1]).add(s[0]),l=yc);const u=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(Sc.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Sc),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(f),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),$o.initNonuniformCatmullRom(l.x,u.x,p.x,f.x,g,v,m),Qo.initNonuniformCatmullRom(l.y,u.y,p.y,f.y,g,v,m),jo.initNonuniformCatmullRom(l.z,u.z,p.z,f.z,g,v,m)}else this.curveType==="catmullrom"&&($o.initCatmullRom(l.x,u.x,p.x,f.x,this.tension),Qo.initCatmullRom(l.y,u.y,p.y,f.y,this.tension),jo.initCatmullRom(l.z,u.z,p.z,f.z,this.tension));return n.set($o.calc(c),Qo.calc(c),jo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function bc(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function gd(i,t){const e=1-i;return e*e*t}function xd(i,t){return 2*(1-i)*i*t}function _d(i,t){return i*i*t}function $s(i,t,e,n){return gd(i,t)+xd(i,e)+_d(i,n)}function vd(i,t){const e=1-i;return e*e*e*t}function Md(i,t){const e=1-i;return 3*e*e*i*t}function Sd(i,t){return 3*(1-i)*i*i*t}function yd(i,t){return i*i*i*t}function Qs(i,t,e,n,s){return vd(i,t)+Md(i,e)+Sd(i,n)+yd(i,s)}class bd extends ai{constructor(t=new qt,e=new qt,n=new qt,s=new qt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new qt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qs(t,s.x,r.x,o.x,a.x),Qs(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class wd extends ai{constructor(t=new Z,e=new Z,n=new Z,s=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Z){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qs(t,s.x,r.x,o.x,a.x),Qs(t,s.y,r.y,o.y,a.y),Qs(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ed extends ai{constructor(t=new qt,e=new qt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new qt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new qt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Td extends ai{constructor(t=new Z,e=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Z){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ad extends ai{constructor(t=new qt,e=new qt,n=new qt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new qt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set($s(t,s.x,r.x,o.x),$s(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kf extends ai{constructor(t=new Z,e=new Z,n=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Z){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set($s(t,s.x,r.x,o.x),$s(t,s.y,r.y,o.y),$s(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class El extends ai{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new qt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],f=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(bc(a,c.x,l.x,f.x,u.x),bc(a,c.y,l.y,f.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new qt().fromArray(s))}return this}}var Rd=Object.freeze({__proto__:null,ArcCurve:md,CatmullRomCurve3:Yf,CubicBezierCurve:bd,CubicBezierCurve3:wd,EllipseCurve:qf,LineCurve:Ed,LineCurve3:Td,QuadraticBezierCurve:Ad,QuadraticBezierCurve3:Kf,SplineCurve:El});class li extends ur{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new li(t.radius,t.detail)}}class Tl extends Oe{constructor(t=[new qt(0,-.5),new qt(.5,0),new qt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ce(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],f=1/e,u=new Z,p=new qt,d=new Z,g=new Z,v=new Z;let m=0,h=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,h=t[_+1].y-t[_].y,d.x=h*1,d.y=-m,d.z=h*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:v.normalize(),c.push(v.x,v.y,v.z);break;default:m=t[_+1].x-t[_].x,h=t[_+1].y-t[_].y,d.x=h*1,d.y=-m,d.z=h*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(g)}for(let _=0;_<=e;_++){const y=n+_*f*s,M=Math.sin(y),w=Math.cos(y);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*M,u.y=t[S].y,u.z=t[S].x*w,o.push(u.x,u.y,u.z),p.x=_/e,p.y=S/(t.length-1),a.push(p.x,p.y);const x=c[3*S+0]*M,E=c[3*S+1],I=c[3*S+0]*w;l.push(x,E,I)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){const M=y+_*t.length,w=M,S=M+t.length,x=M+t.length+1,E=M+1;r.push(w,S,E),r.push(x,E,S)}this.setIndex(r),this.setAttribute("position",new de(o,3)),this.setAttribute("uv",new de(a,2)),this.setAttribute("normal",new de(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tl(t.points,t.segments,t.phiStart,t.phiLength)}}class pe extends ur{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new pe(t.radius,t.detail)}}class _i extends Oe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,f=c+1,u=t/a,p=e/c,d=[],g=[],v=[],m=[];for(let h=0;h<f;h++){const _=h*p-o;for(let y=0;y<l;y++){const M=y*u-r;g.push(M,-_,0),v.push(0,0,1),m.push(y/a),m.push(1-h/c)}}for(let h=0;h<c;h++)for(let _=0;_<a;_++){const y=_+l*h,M=_+l*(h+1),w=_+1+l*(h+1),S=_+1+l*h;d.push(y,M,S),d.push(M,w,S)}this.setIndex(d),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(v,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _i(t.width,t.height,t.widthSegments,t.heightSegments)}}class Al extends Oe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],f=[];let u=t;const p=(e-t)/s,d=new Z,g=new qt;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const h=r+m/n*o;d.x=u*Math.cos(h),d.y=u*Math.sin(h),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,f.push(g.x,g.y)}u+=p}for(let v=0;v<s;v++){const m=v*(n+1);for(let h=0;h<n;h++){const _=h+m,y=_,M=_+n+1,w=_+n+2,S=_+1;a.push(y,M,S),a.push(M,w,S)}}this.setIndex(a),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(l,3)),this.setAttribute("uv",new de(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Al(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ge extends Oe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const f=[],u=new Z,p=new Z,d=[],g=[],v=[],m=[];for(let h=0;h<=n;h++){const _=[],y=h/n,M=o+y*a,w=t*Math.cos(M),S=Math.sqrt(t*t-w*w);let x=0;h===0&&o===0?x=.5/e:h===n&&c===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){const I=E/e,b=s+I*r;u.x=-S*Math.cos(b),u.y=w,u.z=S*Math.sin(b),g.push(u.x,u.y,u.z),p.copy(u).normalize(),v.push(p.x,p.y,p.z),m.push(I+x,1-y),_.push(l++)}f.push(_)}for(let h=0;h<n;h++)for(let _=0;_<e;_++){const y=f[h][_+1],M=f[h][_],w=f[h+1][_],S=f[h+1][_+1];(h!==0||o>0)&&d.push(y,M,S),(h!==n-1||c<Math.PI)&&d.push(M,w,S)}this.setIndex(d),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(v,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ge(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ee extends Oe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);const c=[],l=[],f=[],u=[],p=new Z,d=new Z,g=new Z;for(let v=0;v<=n;v++){const m=o+v/n*a;for(let h=0;h<=s;h++){const _=h/s*r;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),l.push(d.x,d.y,d.z),p.x=t*Math.cos(_),p.y=t*Math.sin(_),g.subVectors(d,p).normalize(),f.push(g.x,g.y,g.z),u.push(h/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){const h=(s+1)*v+m-1,_=(s+1)*(v-1)+m-1,y=(s+1)*(v-1)+m,M=(s+1)*v+m;c.push(h,_,M),c.push(_,y,M)}this.setIndex(c),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(f,3)),this.setAttribute("uv",new de(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ee(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class Rl extends Oe{constructor(t=new Kf(new Z(-1,-1,0),new Z(-1,1,0),new Z(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new Z,c=new Z,l=new qt;let f=new Z;const u=[],p=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new de(u,3)),this.setAttribute("normal",new de(p,3)),this.setAttribute("uv",new de(d,2));function v(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),_(),h()}function m(y){f=t.getPointAt(y/e,f);const M=o.normals[y],w=o.binormals[y];for(let S=0;S<=s;S++){const x=S/s*Math.PI*2,E=Math.sin(x),I=-Math.cos(x);c.x=I*M.x+E*w.x,c.y=I*M.y+E*w.y,c.z=I*M.z+E*w.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=f.x+n*c.x,a.y=f.y+n*c.y,a.z=f.z+n*c.z,u.push(a.x,a.y,a.z)}}function h(){for(let y=1;y<=e;y++)for(let M=1;M<=s;M++){const w=(s+1)*(y-1)+(M-1),S=(s+1)*y+(M-1),x=(s+1)*y+M,E=(s+1)*(y-1)+M;g.push(w,S,E),g.push(S,x,E)}}function _(){for(let y=0;y<=e;y++)for(let M=0;M<=s;M++)l.x=y/e,l.y=M/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Rl(new Rd[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function Ms(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(wc(s))s.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(wc(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function an(i){const t={};for(let e=0;e<i.length;e++){const n=Ms(i[e]);for(const s in n)t[s]=n[s]}return t}function wc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Cd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}const Pd={clone:Ms,merge:an};var Ld=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fn extends Mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ld,this.fragmentShader=Dd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ms(t.uniforms),this.uniformsGroups=Cd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ie().setHex(s.value);break;case"v2":this.uniforms[n].value=new qt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Re().fromArray(s.value);break;case"m3":this.uniforms[n].value=new oe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ve().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Id extends Fn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class hn extends Mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Nd extends hn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new qt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ce(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return In('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){In('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Ud extends Mi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ie(16777215),this.specular=new ie(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=al,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Fd extends Mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Od extends Mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ta={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Ec(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Ec(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ec(i){try{const t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class Bd{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return l.push(f,u),this},this.removeHandler=function(f){const u=l.indexOf(f);return u!==-1&&l.splice(u,2),this},this.getHandler=function(f){for(let u=0,p=l.length;u<p;u+=2){const d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const zd=new Bd;class Cl{constructor(t){this.manager=t!==void 0?t:zd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}Cl.DEFAULT_MATERIAL_NAME="__DEFAULT";const es=new WeakMap;class kd extends Cl{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=ta.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=es.get(o);u===void 0&&(u=[],es.set(o,u)),u.push({onLoad:e,onError:s})}return o}const a=rr("img");function c(){f(),e&&e(this);const u=es.get(this)||[];for(let p=0;p<u.length;p++){const d=u[p];d.onLoad&&d.onLoad(this)}es.delete(this),r.manager.itemEnd(t)}function l(u){f(),s&&s(u),ta.remove(`image:${t}`);const p=es.get(this)||[];for(let d=0;d<p.length;d++){const g=p[d];g.onError&&g.onError(u)}es.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ta.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}}class Gd extends Cl{constructor(t){super(t)}load(t,e,n,s){const r=new Ke,o=new kd(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Pl extends Ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class hr extends Pl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ie(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const ea=new ve,Tc=new Z,Ac=new Z;class Jf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ar,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Tc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Tc),Ac.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ac),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ea.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ea,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===sr||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(ea)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Vr=new Z,Wr=new bs,zn=new Z;class $f extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Vr,Wr,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vr,Wr,zn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Vr,Wr,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vr,Wr,zn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const mi=new Z,Rc=new qt,Cc=new qt;class ln extends $f{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=or*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Zs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return or*2*Math.atan(Math.tan(Zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(mi.x,mi.y).multiplyScalar(-t/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-t/mi.z)}getViewSize(t,e){return this.getViewBounds(t,Rc,Cc),e.subVectors(Cc,Rc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Zs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Hd extends Jf{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0}}class Qf extends Pl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Hd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Ll extends $f{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Vd extends Jf{constructor(){super(new Ll(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ss extends Pl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new Vd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const ns=-90,is=1;class Dl extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ln(ns,is,t,e);s.layers=this.layers,this.add(s);const r=new ln(ns,is,t,e);r.layers=this.layers,this.add(r);const o=new ln(ns,is,t,e);o.layers=this.layers,this.add(o);const a=new ln(ns,is,t,e);a.layers=this.layers,this.add(a);const c=new ln(ns,is,t,e);c.layers=this.layers,this.add(c);const l=new ln(ns,is,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,f]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(u,p,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Wd extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const Pc=new ve;class Il{constructor(t,e,n=0,s=1/0){this.ray=new Ml(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new vl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):_e("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Pc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pc),this}intersectObject(t,e=!0,n=[]){return tl(t,this,n,e),n.sort(Lc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)tl(t[s],this,n,e);return n.sort(Lc),n}}function Lc(i,t){return i.distance-t.distance}function tl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)tl(r[o],t,e,!0)}}function Dc(i,t,e,n){const s=Xd(n);switch(e){case Rf:return i*t;case ul:return i*t/s.components*s.byteLength;case hl:return i*t/s.components*s.byteLength;case Fi:return i*t*2/s.components*s.byteLength;case dl:return i*t*2/s.components*s.byteLength;case Cf:return i*t*3/s.components*s.byteLength;case Wn:return i*t*4/s.components*s.byteLength;case pl:return i*t*4/s.components*s.byteLength;case jr:case to:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case eo:case no:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wa:case Ta:return Math.max(i,16)*Math.max(t,8)/4;case ba:case Ea:return Math.max(i,8)*Math.max(t,8)/2;case Aa:case Ra:case Pa:case La:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ca:case ao:case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Na:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ua:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ba:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case za:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ka:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Va:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case qa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ya:case Ka:case Za:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ja:case $a:return Math.ceil(i/4)*Math.ceil(t/4)*8;case lo:case Qa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xd(i){switch(i){case _n:case wf:return{byteLength:1,components:1};case ir:case Ef:case qn:return{byteLength:2,components:1};case cl:case fl:return{byteLength:2,components:4};case Xn:case ll:case vn:return{byteLength:4,components:1};case Tf:case Af:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ol}}));typeof window<"u"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ol);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function jf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function qd(i){const t=new WeakMap;function e(c,l){const f=c.array,u=c.usage,p=f.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,f,u),c.onUploadCallback();let g;if(f instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)g=i.HALF_FLOAT;else if(f instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)g=i.SHORT;else if(f instanceof Uint32Array)g=i.UNSIGNED_INT;else if(f instanceof Int32Array)g=i.INT;else if(f instanceof Int8Array)g=i.BYTE;else if(f instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:g,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:p}}function n(c,l,f){const u=l.array,p=l.updateRanges;if(i.bindBuffer(f,c),p.length===0)i.bufferSubData(f,0,u);else{p.sort(s);let d=0;for(let g=1;g<p.length;g++){const v=p[d],m=p[g];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,p[d]=m)}p.length=d+1;for(let g=0,v=p.length;g<v;g++){const m=p[g];i.bufferSubData(f,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);const l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const f=t.get(c);if(f===void 0)t.set(c,e(c,l));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,c,l),f.version=c.version}}return{get:r,remove:o,update:a}}var Yd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kd=`#ifdef USE_ALPHAHASH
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
#endif`,Zd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$d=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jd=`#ifdef USE_AOMAP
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
#endif`,tp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ep=`#ifdef USE_BATCHING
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
#endif`,np=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ip=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,op=`#ifdef USE_IRIDESCENCE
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
#endif`,ap=`#ifdef USE_BUMPMAP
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
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gp=`#define PI 3.141592653589793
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
} // validated`,xp=`vec3 transformedNormal = objectNormal;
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
#endif`,_p=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",bp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Tp=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rp=`#ifdef USE_ENVMAP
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
#endif`,Cp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ip=`#ifdef USE_GRADIENTMAP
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
}`,Np=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Up=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Op=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Bp=`#ifdef USE_ANISOTROPY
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
#endif`,zp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vp=`PhysicalMaterial material;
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
#endif`,Wp=`uniform sampler2D dfgLUT;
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
}`,Xp=`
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
#endif`,qp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$p=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,t0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,e0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,n0=`#if defined( USE_POINTS_UV )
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
#endif`,i0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,s0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,r0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,o0=`#if defined( USE_MORPHCOLORS )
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
#endif`,a0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l0=`#ifdef USE_MORPHTARGETS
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
#endif`,c0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,u0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,h0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,m0=`#ifdef USE_NORMALMAP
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
#endif`,g0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,x0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,M0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,y0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,b0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,E0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,T0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,A0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,R0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,L0=`float getShadowMask() {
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
}`,D0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I0=`#ifdef USE_SKINNING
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
#endif`,N0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,U0=`#ifdef USE_SKINNING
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
#endif`,F0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,O0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,B0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,z0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,k0=`#ifdef USE_TRANSMISSION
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
#endif`,G0=`#ifdef USE_TRANSMISSION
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
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const q0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Y0=`uniform sampler2D t2D;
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
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z0=`uniform float backgroundBlurriness;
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
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q0=`#include <common>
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
}`,j0=`#if DEPTH_PACKING == 3200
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
}`,tm=`#define DISTANCE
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
}`,em=`#define DISTANCE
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
}`,nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,im=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sm=`uniform float scale;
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
}`,rm=`uniform vec3 diffuse;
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
}`,om=`#include <common>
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
}`,am=`uniform vec3 diffuse;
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
}`,lm=`#define LAMBERT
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
}`,cm=`#define LAMBERT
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
}`,fm=`#define MATCAP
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
}`,um=`#define MATCAP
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
}`,hm=`#define NORMAL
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
}`,dm=`#define NORMAL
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
}`,pm=`#define PHONG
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
}`,mm=`#define PHONG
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
}`,gm=`#define STANDARD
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
}`,xm=`#define STANDARD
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
}`,_m=`#define TOON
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
}`,vm=`#define TOON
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
}`,Mm=`uniform float size;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,ym=`#include <common>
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
}`,bm=`uniform vec3 color;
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
}`,wm=`uniform float rotation;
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
}`,Em=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:Yd,alphahash_pars_fragment:Kd,alphamap_fragment:Zd,alphamap_pars_fragment:Jd,alphatest_fragment:$d,alphatest_pars_fragment:Qd,aomap_fragment:jd,aomap_pars_fragment:tp,batching_pars_vertex:ep,batching_vertex:np,begin_vertex:ip,beginnormal_vertex:sp,bsdfs:rp,iridescence_fragment:op,bumpmap_pars_fragment:ap,clipping_planes_fragment:lp,clipping_planes_pars_fragment:cp,clipping_planes_pars_vertex:fp,clipping_planes_vertex:up,color_fragment:hp,color_pars_fragment:dp,color_pars_vertex:pp,color_vertex:mp,common:gp,defaultnormal_vertex:xp,displacementmap_pars_vertex:_p,displacementmap_vertex:vp,emissivemap_fragment:Mp,emissivemap_pars_fragment:Sp,colorspace_fragment:yp,colorspace_pars_fragment:bp,envmap_fragment:wp,envmap_common_pars_fragment:Ep,envmap_pars_fragment:Tp,envmap_pars_vertex:Ap,envmap_physical_pars_fragment:Bp,envmap_vertex:Rp,fog_vertex:Cp,fog_pars_vertex:Pp,fog_fragment:Lp,fog_pars_fragment:Dp,gradientmap_pars_fragment:Ip,lightmap_pars_fragment:Np,lights_lambert_fragment:Up,lights_lambert_pars_fragment:Fp,lights_pars_begin:Op,lights_toon_fragment:zp,lights_toon_pars_fragment:kp,lights_phong_fragment:Gp,lights_phong_pars_fragment:Hp,lights_physical_fragment:Vp,lights_physical_pars_fragment:Wp,lights_fragment_begin:Xp,lights_fragment_maps:qp,lights_fragment_end:Yp,lightprobes_pars_fragment:Kp,logdepthbuf_fragment:Zp,logdepthbuf_pars_fragment:Jp,logdepthbuf_pars_vertex:$p,logdepthbuf_vertex:Qp,map_fragment:jp,map_pars_fragment:t0,map_particle_fragment:e0,map_particle_pars_fragment:n0,metalnessmap_fragment:i0,metalnessmap_pars_fragment:s0,morphinstance_vertex:r0,morphcolor_vertex:o0,morphnormal_vertex:a0,morphtarget_pars_vertex:l0,morphtarget_vertex:c0,normal_fragment_begin:f0,normal_fragment_maps:u0,normal_pars_fragment:h0,normal_pars_vertex:d0,normal_vertex:p0,normalmap_pars_fragment:m0,clearcoat_normal_fragment_begin:g0,clearcoat_normal_fragment_maps:x0,clearcoat_pars_fragment:_0,iridescence_pars_fragment:v0,opaque_fragment:M0,packing:S0,premultiplied_alpha_fragment:y0,project_vertex:b0,dithering_fragment:w0,dithering_pars_fragment:E0,roughnessmap_fragment:T0,roughnessmap_pars_fragment:A0,shadowmap_pars_fragment:R0,shadowmap_pars_vertex:C0,shadowmap_vertex:P0,shadowmask_pars_fragment:L0,skinbase_vertex:D0,skinning_pars_vertex:I0,skinning_vertex:N0,skinnormal_vertex:U0,specularmap_fragment:F0,specularmap_pars_fragment:O0,tonemapping_fragment:B0,tonemapping_pars_fragment:z0,transmission_fragment:k0,transmission_pars_fragment:G0,uv_pars_fragment:H0,uv_pars_vertex:V0,uv_vertex:W0,worldpos_vertex:X0,background_vert:q0,background_frag:Y0,backgroundCube_vert:K0,backgroundCube_frag:Z0,cube_vert:J0,cube_frag:$0,depth_vert:Q0,depth_frag:j0,distance_vert:tm,distance_frag:em,equirect_vert:nm,equirect_frag:im,linedashed_vert:sm,linedashed_frag:rm,meshbasic_vert:om,meshbasic_frag:am,meshlambert_vert:lm,meshlambert_frag:cm,meshmatcap_vert:fm,meshmatcap_frag:um,meshnormal_vert:hm,meshnormal_frag:dm,meshphong_vert:pm,meshphong_frag:mm,meshphysical_vert:gm,meshphysical_frag:xm,meshtoon_vert:_m,meshtoon_frag:vm,points_vert:Mm,points_frag:Sm,shadow_vert:ym,shadow_frag:bm,sprite_vert:wm,sprite_frag:Em};class Nl extends Nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Vf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new sn(5,5,5),r=new Fn({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:cs});r.uniforms.tEquirect.value=e;const o=new ae(s,r),a=e.minFilter;return e.minFilter===ps&&(e.minFilter=pn),new Dl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class tu{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Dl(1,10,null),this._boxMesh=new ae(new sn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===xi||t.mapping===Ui?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ic(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ic(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function go(i,t,e){return new Nl(i,{minFilter:ps,generateMipmaps:t,type:qn,colorSpace:fo,depthBuffer:e})}function Ts(i,t,e){return new Fn({name:i,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:un,blending:cs,depthTest:!1,depthWrite:!1})}function Ic(i){return Ts(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Nc(i){return Ts(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Tm=256,Uc=256,Am=512;class Rm{constructor(t){this._cubeMapGenerator=new tu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(po(6/r),16),Tm),a=Math.min(2*o,Uc),c=2/a,l=2/o,f=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=go(o,!1,!1),n.texture.minFilter=pn);const u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Cm());const p=this._blurMaterial.uniforms;return p.envMap.value=u.texture,p.falloff.value=-.5/(f*f),p.level.value=Math.log2(u.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*f/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===xi||t.mapping===Ui?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(po(s),Uc),Am);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=go(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function Cm(){return Ts("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Jt={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Hn={basic:{uniforms:an([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:an([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new ie(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:an([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:an([Jt.common,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.roughnessmap,Jt.metalnessmap,Jt.fog,Jt.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:an([Jt.common,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.gradientmap,Jt.fog,Jt.lights,{emissive:{value:new ie(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:an([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:an([Jt.points,Jt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:an([Jt.common,Jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:an([Jt.common,Jt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:an([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:an([Jt.sprite,Jt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:an([Jt.common,Jt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:an([Jt.lights,Jt.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};Hn.physical={uniforms:an([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};const Xr={r:0,b:0,g:0},Pm=new ve,eu=new oe;eu.set(-1,0,0,0,1,0,0,0,1);function Lm(i,t,e,n,s,r){const o=new ie(0);let a=s===!0?0:1,c,l,f=null,u=0,p=null,d=new WeakMap,g=null;function v(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){const x=S.mapping;(x===xi||x===Ui||x===$r||x===Qr)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(w):S=t.get(S)}return S}function m(w){const S=w.background;let x=d.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(w,x));const E=w.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==E){const I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new Rm(i)),x.renderTarget=g.fromTexture(S,E,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=E}return x.renderTarget.texture}function h(w){let S=!1;const x=v(w);x===null?y(o,a):x&&x.isColor&&(y(x,1),S=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(w,S){const x=v(S);x&&x.isCubeTexture?(l===void 0&&(l=new ae(new sn(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:Ms(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,I,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Pm.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(eu),l.material.toneMapped=ge.getTransfer(x.colorSpace)!==ye,(f!==x||u!==x.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,f=x,u=x.version,p=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new ae(new _i(2,2),new Fn({name:"BackgroundMaterial",uniforms:Ms(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ge.getTransfer(x.colorSpace)!==ye,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||u!==x.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=x,u=x.version,p=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function y(w,S){w.getRGB(Xr,Zf(i)),e.buffers.color.setClear(Xr.r,Xr.g,Xr.b,S,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(w,S=1){o.set(w),a=S,y(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,y(o,a)},render:h,addToRenderList:_,dispose:M}}function Dm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let r=s,o=!1;function a(L,F,C,B,z){let k=!1;const H=u(L,B,C,F);r!==H&&(r=H,l(r.object)),k=d(L,B,C,z),k&&g(L,B,C,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,M(L,F,C,B),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function f(L){return i.deleteVertexArray(L)}function u(L,F,C,B){const z=B.wireframe===!0;let k=n[F.id];k===void 0&&(k={},n[F.id]=k);const H=L.isInstancedMesh===!0?L.id:0;let X=k[H];X===void 0&&(X={},k[H]=X);let P=X[C.id];P===void 0&&(P={},X[C.id]=P);let J=P[z];return J===void 0&&(J=p(c()),P[z]=J),J}function p(L){const F=[],C=[],B=[];for(let z=0;z<e;z++)F[z]=0,C[z]=0,B[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:C,attributeDivisors:B,object:L,attributes:{},index:null}}function d(L,F,C,B){const z=r.attributes,k=F.attributes;let H=0;const X=C.getAttributes();for(const P in X)if(X[P].location>=0){const ht=z[P];let _t=k[P];if(_t===void 0&&(P==="instanceMatrix"&&L.instanceMatrix&&(_t=L.instanceMatrix),P==="instanceColor"&&L.instanceColor&&(_t=L.instanceColor)),ht===void 0||ht.attribute!==_t||_t&&ht.data!==_t.data)return!0;H++}return r.attributesNum!==H||r.index!==B}function g(L,F,C,B){const z={},k=F.attributes;let H=0;const X=C.getAttributes();for(const P in X)if(X[P].location>=0){let ht=k[P];ht===void 0&&(P==="instanceMatrix"&&L.instanceMatrix&&(ht=L.instanceMatrix),P==="instanceColor"&&L.instanceColor&&(ht=L.instanceColor));const _t={};_t.attribute=ht,ht&&ht.data&&(_t.data=ht.data),z[P]=_t,H++}r.attributes=z,r.attributesNum=H,r.index=B}function v(){const L=r.newAttributes;for(let F=0,C=L.length;F<C;F++)L[F]=0}function m(L){h(L,0)}function h(L,F){const C=r.newAttributes,B=r.enabledAttributes,z=r.attributeDivisors;C[L]=1,B[L]===0&&(i.enableVertexAttribArray(L),B[L]=1),z[L]!==F&&(i.vertexAttribDivisor(L,F),z[L]=F)}function _(){const L=r.newAttributes,F=r.enabledAttributes;for(let C=0,B=F.length;C<B;C++)F[C]!==L[C]&&(i.disableVertexAttribArray(C),F[C]=0)}function y(L,F,C,B,z,k,H){H===!0?i.vertexAttribIPointer(L,F,C,z,k):i.vertexAttribPointer(L,F,C,B,z,k)}function M(L,F,C,B){v();const z=B.attributes,k=C.getAttributes(),H=F.defaultAttributeValues;for(const X in k){const P=k[X];if(P.location>=0){let J=z[X];if(J===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(J=L.instanceColor)),J!==void 0){const ht=J.normalized,_t=J.itemSize,mt=t.get(J);if(mt===void 0)continue;const nt=mt.buffer,ft=mt.type,At=mt.bytesPerElement,Q=ft===i.INT||ft===i.UNSIGNED_INT||J.gpuType===ll;if(J.isInterleavedBufferAttribute){const ot=J.data,K=ot.isInterleavedBuffer===!0?ot.stride:ot.itemSize,xt=J.offset;if(ot.isInstancedInterleavedBuffer||ot.isInstancedBufferAttribute){for(let q=0;q<P.locationSize;q++)h(P.location+q,ot.meshPerAttribute);L.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let q=0;q<P.locationSize;q++)m(P.location+q);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let q=0;q<P.locationSize;q++)y(P.location+q,_t/P.locationSize,ft,ht,K*At,(xt+_t/P.locationSize*q)*At,Q)}else{if(J.isInstancedBufferAttribute){for(let ot=0;ot<P.locationSize;ot++)h(P.location+ot,J.meshPerAttribute);L.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ot=0;ot<P.locationSize;ot++)m(P.location+ot);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let ot=0;ot<P.locationSize;ot++)y(P.location+ot,_t/P.locationSize,ft,ht,_t*At,_t/P.locationSize*ot*At,Q)}}else if(H!==void 0){const ht=H[X];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(P.location,ht);break;case 3:i.vertexAttrib3fv(P.location,ht);break;case 4:i.vertexAttrib4fv(P.location,ht);break;default:i.vertexAttrib1fv(P.location,ht)}}}}_()}function w(){I();for(const L in n){const F=n[L];for(const C in F){const B=F[C];for(const z in B){const k=B[z];for(const H in k)f(k[H].object),delete k[H];delete B[z]}}delete n[L]}}function S(L){if(n[L.id]===void 0)return;const F=n[L.id];for(const C in F){const B=F[C];for(const z in B){const k=B[z];for(const H in k)f(k[H].object),delete k[H];delete B[z]}}delete n[L.id]}function x(L){for(const F in n){const C=n[F];for(const B in C){const z=C[B];if(z[L.id]===void 0)continue;const k=z[L.id];for(const H in k)f(k[H].object),delete k[H];delete z[L.id]}}}function E(L){for(const F in n){const C=n[F],B=L.isInstancedMesh===!0?L.id:0,z=C[B];if(z!==void 0){for(const k in z){const H=z[k];for(const X in H)f(H[X].object),delete H[X];delete z[k]}delete C[B],Object.keys(C).length===0&&delete n[F]}}}function I(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Im(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,f){f!==0&&(i.drawArraysInstanced(n,c,l,f),e.update(l,n,f))}function a(c,l,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,f);let p=0;for(let d=0;d<f;d++)p+=l[d];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Nm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Wn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){const E=x===qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==_n&&x!==vn&&!E&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const f=c(l);f!==l&&(se("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:M,maxSamples:w,samples:S}}function Um(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Pn,a=new oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){const d=u.length!==0||p||n!==0||s;return s=p,n=u.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=f(u,p,0)},this.setState=function(u,p,d){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,h=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?f(null):l();else{const _=r?0:n,y=_*4;let M=h.clippingState||null;c.value=M,M=f(g,p,y,d);for(let w=0;w!==y;++w)M[w]=e[w];h.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(u,p,d,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const h=d+v*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<h)&&(m=new Float32Array(h));for(let y=0,M=d;y!==v;++y,M+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}const Fc=256,Fm=3,Om=20,nu=256,iu=16,Bm=3,zm=new Z,km=new ie;class xo{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=zm}=r,c=this._renderer;this._setSize(o);const l=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);const u=c.autoClear,p=c.autoClearColor,d=c.autoClearDepth,g=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(km));const m=new Dl(n,s,f);return m.position.copy(a),m.update(c,t),c.autoClear=u,c.autoClearColor=p,c.autoClearDepth=d,c.autoClearStencil=g,t.background=v,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Fc,po(t))}_fromTexture(t,e){t.mapping===xi||t.mapping===Ui?this._setSize(t.image.length===0?Fc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=go(t,!1,!1),n=Math.log2(t)-Fm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=go(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Gm(),this._integrationMaterial=Hm());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/iu);for(let o=0;o<=n;o++){const a=xo.lodToRoughness(o,n);if(o>n-Bm)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{const c=a>0?Math.log2(e)+.5*Math.log2(6/(nu*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Vm());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}}function Gm(){return Ts("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nu}u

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
	`)}function Hm(){return Ts("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:iu}},`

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
	`)}function Vm(){return Ts("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Om}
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
	`)}function Wm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,d=!1){return p==null?null:d?o(p):r(p)}function r(p){if(p&&p.isTexture){const d=p.mapping;if(d===$r||d===Qr)if(t.has(p)){const g=t.get(p).texture;return a(g,p.mapping)}else{const g=p.image;if(g&&g.height>0){const v=new Nl(g.height);return v.fromEquirectangularTexture(i,p),t.set(p,v),p.addEventListener("dispose",l),a(v.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){const d=p.mapping,g=d===$r||d===Qr,v=d===xi||d===Ui;if(g||v){let m=e.get(p);const h=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==h)return n===null&&(n=new xo(i)),m=g?n.fromEquirectangular(p,m):n.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),m.texture;if(m!==void 0)return m.texture;{const _=p.image;return g&&_&&_.height>0||v&&_&&c(_)?(n===null&&(n=new xo(i)),m=g?n.fromEquirectangular(p):n.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),p.addEventListener("dispose",f),m.texture):null}}}return p}function a(p,d){return d===$r?p.mapping=xi:d===Qr&&(p.mapping=Ui),p}function c(p){let d=0;const g=6;for(let v=0;v<g;v++)p[v]!==void 0&&d++;return d===g}function l(p){const d=p.target;d.removeEventListener("dispose",l);const g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(p){const d=p.target;d.removeEventListener("dispose",f);const g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Xm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&In("WebGLRenderer: "+n+" extension not supported."),s}}}function qm(i,t,e,n){const s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(const m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);const v=r.get(g);v&&(t.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function f(g){const v=g.attributes;for(const m in v)t.update(v[m],i.ARRAY_BUFFER)}function u(g){const v=g.index,m=g.attributes.position;let h=0;if(m===void 0)return;const _=v!==null?v.count:m.count-1,y=m.count>=65535?Bf:Of,M=new y(Math.ceil(_/3)*6,1),w=M.array;if(v!==null){const x=v.array;h=v.version;for(let E=0,I=0;E<_;E+=3){const b=x[E+0],L=x[E+1],F=x[E+2];w[I++]=b,w[I++]=L,w[I++]=L,w[I++]=F,w[I++]=F,w[I++]=b}}else{h=m.version;for(let x=0,E=0;x<_;x+=3){const I=x+0,b=x+1,L=x+2;w[E++]=I,w[E++]=b,w[E++]=b,w[E++]=L,w[E++]=L,w[E++]=I}}M.version=h;const S=r.get(g);S&&t.remove(S),r.set(g,M)}function p(g){const v=r.get(g);if(v){const m=g.index;m!==null&&v.version<m.version&&u(g)}else u(g);return r.get(g)}function d(){for(const g in s){const v=s[g].deref();v!==void 0&&c(v)}}return{get:l,update:f,getWireframeAttribute:p,dispose:d}}function Ym(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,p){i.drawElements(n,p,r,u*o),e.update(p,n,1)}function l(u,p,d){d!==0&&(i.drawElementsInstanced(n,p,r,u*o,d),e.update(p,n,d))}function f(u,p,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,d);let v=0;for(let m=0;m<d;m++)v+=p[m];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f}function Km(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:_e("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Zm(i,t,e){const n=new WeakMap,s=new Re;function r(o,a,c){const l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0;let p=n.get(a);if(p===void 0||p.count!==u){let I=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",I)};p!==void 0&&p.texture.dispose();const d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let y=0;d===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let M=a.attributes.position.count*y,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const S=new Float32Array(M*w*4*u),x=new Uf(S,M,w,u);x.type=vn,x.needsUpdate=!0;const E=y*4;for(let b=0;b<u;b++){const L=m[b],F=h[b],C=_[b],B=M*w*4*b;for(let z=0;z<L.count;z++){const k=z*E;d===!0&&(s.fromBufferAttribute(L,z),S[B+k+0]=s.x,S[B+k+1]=s.y,S[B+k+2]=s.z,S[B+k+3]=0),g===!0&&(s.fromBufferAttribute(F,z),S[B+k+4]=s.x,S[B+k+5]=s.y,S[B+k+6]=s.z,S[B+k+7]=0),v===!0&&(s.fromBufferAttribute(C,z),S[B+k+8]=s.x,S[B+k+9]=s.y,S[B+k+10]=s.z,S[B+k+11]=C.itemSize===4?s.w:1)}}p={count:u,texture:x,size:new qt(M,w)},n.set(a,p),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];const g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Jm(i,t,e,n,s){let r=new WeakMap;function o(l){const f=s.render.frame,u=l.geometry,p=t.get(l,u);if(r.get(p)!==f&&(t.update(p),r.set(p,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==f&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return p}function a(){r=new WeakMap}function c(l){const f=l.target;f.removeEventListener("dispose",c),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:a}}const $m={[gf]:"LINEAR_TONE_MAPPING",[xf]:"REINHARD_TONE_MAPPING",[_f]:"CINEON_TONE_MAPPING",[vf]:"ACES_FILMIC_TONE_MAPPING",[Sf]:"AGX_TONE_MAPPING",[yf]:"NEUTRAL_TONE_MAPPING",[Mf]:"CUSTOM_TONE_MAPPING"};function Qm(i,t,e,n,s,r){const o=new Nn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,c=null,l=null;const f=new Oe;f.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new de([0,2,0,0,2,0],2));const u=new Id({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new ae(f,u),d=new Ll(-1,1,1,-1,0,1);let g=null,v=null,m=!1,h,_=null,y=[],M=!1,w=performance.now();this.setSize=function(S,x){o.setSize(S,x),a!==null&&a.setSize(S,x),c!==null&&c.setSize(S,x);for(let E=0;E<y.length;E++){const I=y[E];I.setSize&&I.setSize(S,x)}},this.setEffects=function(S){y=S,M=y.length>0&&y[0].isRenderPass===!0;const x=o.width,E=o.height;y.length>0&&a===null&&(a=new Nn(x,E,{type:qn,depthBuffer:!1,stencilBuffer:!1}),c=new Nn(x,E,{type:qn,depthBuffer:!1,stencilBuffer:!1}));const I=s===!0&&y.some(b=>b.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&l===null&&(l=new _s(x,E),r===!0&&(l.format=jn,l.type=ms)),o.dispose(),o.depthTexture=I?l:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let b=0;b<y.length;b++){const L=y[b];L.setSize&&L.setSize(x,E),I&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(S,x){if(m||S.toneMapping===ii&&y.length===0)return!1;if(_=x,x!==null){const E=x.width,I=x.height;(o.width!==E||o.height!==I)&&this.setSize(E,I)}return M===!1&&S.setRenderTarget(o),h=S.toneMapping,S.toneMapping=ii,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=h,m=!0;const x=performance.now(),E=(x-w)/1e3;w=x;let I=o,b=a;for(let L=0;L<y.length;L++){const F=y[L];F.enabled!==!1&&(F.render(S,b,I,E),F.needsSwap!==!1&&(I=b,b=b===a?c:a))}if(g!==S.outputColorSpace||v!==S.toneMapping){g=S.outputColorSpace,v=S.toneMapping,u.defines={},ge.getTransfer(g)===ye&&(u.defines.SRGB_TRANSFER="");const L=$m[v];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(_),S.render(p,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),f.dispose(),u.dispose()}}const su=new Ke,ru=new _s(1,1),ou=new Wf(1),au=new Uf,lu=new Kh,cu=new Vf,Oc=[],Bc=[],zc=new Float32Array(16),kc=new Float32Array(9),Gc=new Float32Array(4);function As(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Oc[s];if(r===void 0&&(r=new Float32Array(s),Oc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function He(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function yo(i,t){let e=Bc[t];e===void 0&&(e=new Int32Array(t),Bc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function jm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2fv(this.addr,t),Ve(e,t)}}function eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;i.uniform3fv(this.addr,t),Ve(e,t)}}function ng(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4fv(this.addr,t),Ve(e,t)}}function ig(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;Gc.set(n),i.uniformMatrix2fv(this.addr,!1,Gc),Ve(e,n)}}function sg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;kc.set(n),i.uniformMatrix3fv(this.addr,!1,kc),Ve(e,n)}}function rg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;zc.set(n),i.uniformMatrix4fv(this.addr,!1,zc),Ve(e,n)}}function og(i,t){const e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2iv(this.addr,t),Ve(e,t)}}function lg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3iv(this.addr,t),Ve(e,t)}}function cg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4iv(this.addr,t),Ve(e,t)}}function fg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ug(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2uiv(this.addr,t),Ve(e,t)}}function hg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3uiv(this.addr,t),Ve(e,t)}}function dg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4uiv(this.addr,t),Ve(e,t)}}function bo(i){return i.version===0&&(i.compareFunction=Df,i.needsUpdate=!0),i}function pg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=bo(ru):r=su,e.setTexture2D(t||r,s)}function mg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||lu,s)}function gg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=bo(ou):r=cu,e.setTextureCube(t||r,s)}function xg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||au,s)}function _g(i){switch(i){case 5126:return jm;case 35664:return tg;case 35665:return eg;case 35666:return ng;case 35674:return ig;case 35675:return sg;case 35676:return rg;case 5124:case 35670:return og;case 35667:case 35671:return ag;case 35668:case 35672:return lg;case 35669:case 35673:return cg;case 5125:return fg;case 36294:return ug;case 36295:return hg;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return xg}}function vg(i,t){i.uniform1fv(this.addr,t)}function Mg(i,t){const e=As(t,this.size,2);i.uniform2fv(this.addr,e)}function Sg(i,t){const e=As(t,this.size,3);i.uniform3fv(this.addr,e)}function yg(i,t){const e=As(t,this.size,4);i.uniform4fv(this.addr,e)}function bg(i,t){const e=As(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function wg(i,t){const e=As(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Eg(i,t){const e=As(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Tg(i,t){i.uniform1iv(this.addr,t)}function Ag(i,t){i.uniform2iv(this.addr,t)}function Rg(i,t){i.uniform3iv(this.addr,t)}function Cg(i,t){i.uniform4iv(this.addr,t)}function Pg(i,t){i.uniform1uiv(this.addr,t)}function Lg(i,t){i.uniform2uiv(this.addr,t)}function Dg(i,t){i.uniform3uiv(this.addr,t)}function Ig(i,t){i.uniform4uiv(this.addr,t)}function Ng(i,t,e){const n=this.cache,s=t.length,r=yo(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=bo(ru):o=su;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Ug(i,t,e){const n=this.cache,s=t.length,r=yo(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||lu,r[o])}function Fg(i,t,e){const n=this.cache,s=t.length,r=yo(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=bo(ou):o=cu;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Og(i,t,e){const n=this.cache,s=t.length,r=yo(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||au,r[o])}function Bg(i){switch(i){case 5126:return vg;case 35664:return Mg;case 35665:return Sg;case 35666:return yg;case 35674:return bg;case 35675:return wg;case 35676:return Eg;case 5124:case 35670:return Tg;case 35667:case 35671:return Ag;case 35668:case 35672:return Rg;case 35669:case 35673:return Cg;case 5125:return Pg;case 36294:return Lg;case 36295:return Dg;case 36296:return Ig;case 35678:case 36198:case 36298:case 36306:case 35682:return Ng;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Fg;case 36289:case 36303:case 36311:case 36292:return Og}}class zg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=_g(e.type)}}class kg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Bg(e.type)}}class Gg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const na=/(\w+)(\])?(\[|\.)?/g;function Hc(i,t){i.seq.push(t),i.map[t.id]=t}function Hg(i,t,e){const n=i.name,s=n.length;for(na.lastIndex=0;;){const r=na.exec(n),o=na.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Hc(e,l===void 0?new zg(a,i,t):new kg(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Gg(a),Hc(e,u)),e=u}}}class io{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Hg(a,c,this)}const s=[],r=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Vc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Vg=37297;let Wg=0;function Xg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Wc=new oe;function qg(i){ge._getMatrix(Wc,ge.workingColorSpace,i);const t=`mat3( ${Wc.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(i)){case uo:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Xc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Xg(i.getShaderSource(t),a)}else return r}function Yg(i,t){const e=qg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Kg={[gf]:"Linear",[xf]:"Reinhard",[_f]:"Cineon",[vf]:"ACESFilmic",[Sf]:"AgX",[yf]:"Neutral",[Mf]:"Custom"};function Zg(i,t){const e=Kg[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const qr=new Z;function Jg(){ge.getLuminanceCoefficients(qr);const i=qr.x.toFixed(4),t=qr.y.toFixed(4),e=qr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $g(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ws).join(`
`)}function Qg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function jg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ws(i){return i!==""}function qc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Yc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const tx=/^[ \t]*#include +<([\w\d./]+)>/gm;function el(i){return i.replace(tx,ex)}function ex(i,t){const e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return el(e)}const nx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kc(i){return i.replace(nx,ix)}function ix(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const sx={[Ys]:"SHADOWMAP_TYPE_PCF",[Vs]:"SHADOWMAP_TYPE_VSM"};function rx(i){return sx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const ox={[Ui]:"ENVMAP_MODE_REFRACTION"};function ax(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ox[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const lx={[al]:"ENVMAP_BLENDING_MULTIPLY",[dh]:"ENVMAP_BLENDING_MIX",[ph]:"ENVMAP_BLENDING_ADD"};function cx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":lx[i.combine]||"ENVMAP_BLENDING_NONE"}function fx(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=rx(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=ax(e),u=cx(e),p=$g(e),d=Qg(r),g=s.createProgram();let v,m,h=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ws).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ws).join(`
`),m.length>0&&(m+=`
`)):(v=[Zc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ws).join(`
`),m=[Zc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?fe.tonemapping_pars_fragment:"",e.toneMapping!==ii?Zg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,Yg("linearToOutputTexel",e.outputColorSpace),Jg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ws).join(`
`)),o=el(o),o=qc(o,e),o=Yc(o,e),a=el(a),a=qc(a,e),a=Yc(a,e),o=Kc(o),a=Kc(a),e.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=h+v+o,y=h+m+a,M=Vc(s,s.VERTEX_SHADER,_),w=Vc(s,s.FRAGMENT_SHADER,y);s.attachShader(g,M),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(b){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(M)||"",C=s.getShaderInfoLog(w)||"",B=L.trim(),z=F.trim(),k=C.trim();let H=!0,X=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,w);else{const P=Xc(s,M,"vertex"),J=Xc(s,w,"fragment");_e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+B+`
`+P+`
`+J)}else B!==""?se("WebGLProgram: Program Info Log:",B):(z===""||k==="")&&(X=!1);X&&(b.diagnostics={runnable:H,programLog:B,vertexShader:{log:z,prefix:v},fragmentShader:{log:k,prefix:m}})}s.deleteShader(M),s.deleteShader(w),x=new io(s,g),E=jg(s,g)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,Vg)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=w,this}let ux=0;class hx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new dx(t),e.set(t,n)),n}}class dx{constructor(t){this.id=ux++,this.code=t,this.usedTimes=0}}function px(i){return i===Fi||i===ao||i===lo}function mx(i,t,e,n,s,r){const o=new vl,a=new hx,c=new Set,l=[],f=new Map,u=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,E,I,b,L,F){const C=b.fog,B=L.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?b.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=t.get(x.envMap||z,k),X=p[x.type];let P=n.precision;x.precision!==null&&(P=n.getMaxPrecision(x.precision),P!==x.precision&&se("WebGLProgram.getParameters:",x.precision,"not supported, using",P,"instead."));const J=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ht=J!==void 0?J.length:0;let _t=0;B.morphAttributes.position!==void 0&&(_t=1),B.morphAttributes.normal!==void 0&&(_t=2),B.morphAttributes.color!==void 0&&(_t=3);let mt,nt,ft,At;if(X){const Pt=Hn[X];mt=Pt.vertexShader,nt=Pt.fragmentShader}else{mt=x.vertexShader,nt=x.fragmentShader;const Pt=a.getVertexShaderStage(x),Yt=a.getFragmentShaderStage(x);a.update(x,Pt,Yt),ft=Pt.id,At=Yt.id}const Q=i.getRenderTarget(),ot=i.state.buffers.depth.getReversed(),K=L.isInstancedMesh===!0,xt=L.isBatchedMesh===!0,q=!!x.map,$=!!x.matcap,vt=!!H,St=vt&&H.isPMREMTexture===!0,Rt=!!x.aoMap,it=!!x.lightMap,Bt=!!x.bumpMap&&x.wireframe===!1,Et=!!x.normalMap,Ft=!!x.displacementMap,Nt=!!x.emissiveMap,yt=!!x.metalnessMap,at=!!x.roughnessMap,bt=x.anisotropy>0,U=x.clearcoat>0,Zt=x.diffuseRoughness>0,Kt=x.dispersion>0,Wt=x.retroreflectivity>0,Tt=x.iridescence>0,ne=x.sheen>0,Lt=x.transmission>0,$t=bt&&!!x.anisotropyMap,N=U&&!!x.clearcoatMap,R=U&&!!x.clearcoatNormalMap,lt=U&&!!x.clearcoatRoughnessMap,Ct=Zt&&!!x.diffuseRoughnessMap,tt=Tt&&!!x.iridescenceMap,dt=Tt&&!!x.iridescenceThicknessMap,G=ne&&!!x.sheenColorMap,V=ne&&!!x.sheenRoughnessMap,W=!!x.specularMap,ct=!!x.specularColorMap,Mt=!!x.specularIntensityMap,D=Lt&&!!x.transmissionMap,et=Lt&&!!x.thicknessMap,O=!!x.gradientMap,j=!!x.alphaMap,gt=x.alphaTest>0,wt=!!x.alphaHash,Gt=!!x.extensions;let pt=ii;x.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(pt=i.toneMapping);const Dt=St?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ht={shaderID:X,shaderType:x.type,shaderName:x.name,vertexShader:mt,fragmentShader:nt,defines:x.defines,customVertexShaderID:ft,customFragmentShaderID:At,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:P,batching:xt,batchingColor:xt&&L._colorsTexture!==null,instancing:K,instancingColor:K&&L.instanceColor!==null,instancingMorph:K&&L.morphTexture!==null,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:q,matcap:$,envMap:vt,envMapMode:vt&&H.mapping,envMapPMREM:St,envMapMaxLod:St?Dt.length-1:null,envMapSize:St?Dt[0].width:null,aoMap:Rt,lightMap:it,bumpMap:Bt,normalMap:Et,displacementMap:Ft,emissiveMap:Nt,normalMapObjectSpace:Et&&x.normalMapType===xh,normalMapTangentSpace:Et&&x.normalMapType===co,packedNormalMap:Et&&x.normalMapType===co&&px(x.normalMap.format),metalnessMap:yt,roughnessMap:at,anisotropy:bt,anisotropyMap:$t,clearcoat:U,clearcoatMap:N,clearcoatNormalMap:R,clearcoatRoughnessMap:lt,diffuseRoughness:Zt,diffuseRoughnessMap:Ct,dispersion:Kt,retroreflection:Wt,iridescence:Tt,iridescenceMap:tt,iridescenceThicknessMap:dt,sheen:ne,sheenColorMap:G,sheenRoughnessMap:V,specularMap:W,specularColorMap:ct,specularIntensityMap:Mt,transmission:Lt,transmissionMap:D,thicknessMap:et,gradientMap:O,opaque:x.transparent===!1&&x.blending===Ks&&x.alphaToCoverage===!1,alphaMap:j,alphaTest:gt,alphaHash:wt,combine:x.combine,mapUv:q&&d(x.map.channel),aoMapUv:Rt&&d(x.aoMap.channel),lightMapUv:it&&d(x.lightMap.channel),bumpMapUv:Bt&&d(x.bumpMap.channel),normalMapUv:Et&&d(x.normalMap.channel),displacementMapUv:Ft&&d(x.displacementMap.channel),emissiveMapUv:Nt&&d(x.emissiveMap.channel),metalnessMapUv:yt&&d(x.metalnessMap.channel),roughnessMapUv:at&&d(x.roughnessMap.channel),anisotropyMapUv:$t&&d(x.anisotropyMap.channel),clearcoatMapUv:N&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:R&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ct&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:G&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:V&&d(x.sheenRoughnessMap.channel),specularMapUv:W&&d(x.specularMap.channel),specularColorMapUv:ct&&d(x.specularColorMap.channel),specularIntensityMapUv:Mt&&d(x.specularIntensityMap.channel),transmissionMapUv:D&&d(x.transmissionMap.channel),thicknessMapUv:et&&d(x.thicknessMap.channel),alphaMapUv:j&&d(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Et||bt),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!B.attributes.uv&&(q||j),fog:!!C,useFog:x.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&Et===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ot,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:_t,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:pt,decodeVideoTexture:q&&x.map.isVideoTexture===!0&&ge.getTransfer(x.map.colorSpace)===ye,decodeVideoTextureEmissive:Nt&&x.emissiveMap.isVideoTexture===!0&&ge.getTransfer(x.emissiveMap.colorSpace)===ye,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ln,flipSided:x.side===un,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Gt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&x.extensions.multiDraw===!0||xt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ht.vertexUv1s=c.has(1),Ht.vertexUv2s=c.has(2),Ht.vertexUv3s=c.has(3),c.clear(),Ht}function v(x){const E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(const I in x.defines)E.push(I),E.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(E,x),h(E,x)),E.push(x.customProgramCacheKey),E.join()}function m(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function h(x,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){const E=p[x.type];let I;if(E){const b=Hn[E];I=Pd.clone(b.uniforms)}else I=x.uniforms;return I}function y(x,E){let I=f.get(E);return I!==void 0?++I.usedTimes:(I=new fx(i,E,x,s),l.push(I),f.set(E,I)),I}function M(x){if(--x.usedTimes===0){const E=l.indexOf(x);l[E]=l[l.length-1],l.pop(),f.delete(x.cacheKey),x.destroy()}}function w(x){a.remove(x)}function S(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:_,acquireProgram:y,releaseProgram:M,releaseShaderCache:w,programs:l,dispose:S}}function gx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function xx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Jc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function $c(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p){let d=0;return p.isInstancedMesh&&(d+=2),p.isSkinnedMesh&&(d+=1),d}function a(p,d,g,v,m,h){let _=i[t];return _===void 0?(_={id:p.id,object:p,geometry:d,material:g,materialVariant:o(p),groupOrder:v,renderOrder:p.renderOrder,z:m,group:h},i[t]=_):(_.id=p.id,_.object=p,_.geometry=d,_.material=g,_.materialVariant=o(p),_.groupOrder=v,_.renderOrder=p.renderOrder,_.z=m,_.group=h),t++,_}function c(p,d,g,v,m,h,_){_.reversedDepth===!0&&(m=-m);const y=a(p,d,g,v,m,h);g.transmission>0?n.push(y):g.transparent===!0?s.push(y):e.push(y)}function l(p,d,g,v,m,h){const _=a(p,d,g,v,m,h);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function f(p,d){e.length>1&&e.sort(p||xx),n.length>1&&n.sort(d||Jc),s.length>1&&s.sort(d||Jc)}function u(){for(let p=t,d=i.length;p<d;p++){const g=i[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:f}}function _x(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new $c,i.set(n,[o])):s>=r.length?(o=new $c,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function vx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Z,color:new ie};break;case"SpotLight":e={position:new Z,direction:new Z,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[t.id]=e,e}}}function Mx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Sx=0;function yx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function bx(i){const t=new vx,e=Mx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Z,r=new ve,o=new ve;function a(l){let f=0,u=0,p=0,d=0,g=0,v=0,m=0,h=0,_=0,y=0,M=0,w=0,S=0,x=0,E=0,I=0;l.sort(yx);for(let L=0,F=l.length;L<F;L++){const C=l[L],B=C.color,z=C.intensity,k=C.distance;let H=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Fi?H=C.shadow.map.texture:H=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)f+=B.r*z,u+=B.g*z,p+=B.b*z;else if(C.isSunLight){const X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const P=C.shadow,J=e.get(C);J.shadowIntensity=P.intensity,J.shadowBias=P.bias,J.shadowNormalBias=P.normalBias,J.shadowRadius=P.radius,J.shadowMapSize.copy(P.mapSize).multiply(P.getFrameExtents()),n.sunShadow[g]=J,n.sunShadowMap[g]=H;const ht=P.getViewportCount();for(let _t=0;_t<ht;_t++)n.sunShadowMatrix[v+_t]=P.getMatrix(_t),n.sunShadowCascade[v+_t]=P._cascadeData[_t];v+=ht,g++}n.sun[d]=X,d++}else if(C.isDirectionalLight){const X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const P=C.shadow,J=e.get(C);J.shadowIntensity=P.intensity,J.shadowBias=P.bias,J.shadowNormalBias=P.normalBias,J.shadowRadius=P.radius,J.shadowMapSize=P.mapSize,n.directionalShadow[m]=J,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=C.shadow.matrix,w++}n.directional[m]=X,m++}else if(C.isSpotLight){const X=t.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(B).multiplyScalar(z),X.distance=k,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,n.spot[_]=X;const P=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,P.updateMatrices(C),C.castShadow&&I++),n.spotLightMatrix[_]=P.matrix,C.castShadow){const J=e.get(C);J.shadowIntensity=P.intensity,J.shadowBias=P.bias,J.shadowNormalBias=P.normalBias,J.shadowRadius=P.radius,J.shadowMapSize=P.mapSize,n.spotShadow[_]=J,n.spotShadowMap[_]=H,x++}_++}else if(C.isRectAreaLight){const X=t.get(C);X.color.copy(B).multiplyScalar(z),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),n.rectArea[y]=X,y++}else if(C.isPointLight){const X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){const P=C.shadow,J=e.get(C);J.shadowIntensity=P.intensity,J.shadowBias=P.bias,J.shadowNormalBias=P.normalBias,J.shadowRadius=P.radius,J.shadowMapSize=P.mapSize,J.shadowCameraNear=P.camera.near,J.shadowCameraFar=P.camera.far,n.pointShadow[h]=J,n.pointShadowMap[h]=H,n.pointShadowMatrix[h]=C.shadow.matrix,S++}n.point[h]=X,h++}else if(C.isHemisphereLight){const X=t.get(C);X.skyColor.copy(C.color).multiplyScalar(z),X.groundColor.copy(C.groundColor).multiplyScalar(z),n.hemi[M]=X,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Jt.LTC_FLOAT_1,n.rectAreaLTC2=Jt.LTC_FLOAT_2):(n.rectAreaLTC1=Jt.LTC_HALF_1,n.rectAreaLTC2=Jt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=p;const b=n.hash;(b.sunLength!==d||b.directionalLength!==m||b.pointLength!==h||b.spotLength!==_||b.rectAreaLength!==y||b.hemiLength!==M||b.numSunShadows!==g||b.numDirectionalShadows!==w||b.numPointShadows!==S||b.numSpotShadows!==x||b.numSpotMaps!==E)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=y,n.point.length=h,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+E-I,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=I,b.sunLength=d,b.directionalLength=m,b.pointLength=h,b.spotLength=_,b.rectAreaLength=y,b.hemiLength=M,b.numSunShadows=g,b.numDirectionalShadows=w,b.numPointShadows=S,b.numSpotShadows=x,b.numSpotMaps=E,n.version=Sx++)}function c(l,f){let u=0,p=0,d=0,g=0,v=0,m=0;const h=f.matrixWorldInverse;for(let _=0,y=l.length;_<y;_++){const M=l[_];if(M.isSunLight){const w=n.sun[u];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(h),u++}else if(M.isDirectionalLight){const w=n.directional[p];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(h),p++}else if(M.isSpotLight){const w=n.spot[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(h),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(h),g++}else if(M.isRectAreaLight){const w=n.rectArea[v];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(h),o.identity(),r.copy(M.matrixWorld),r.premultiply(h),o.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){const w=n.point[d];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(h),d++}else if(M.isHemisphereLight){const w=n.hemi[m];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(h),m++}}}return{setup:a,setupView:c,state:n}}function Qc(i){const t=new bx(i),e=[],n=[],s=[];function r(u){f.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function c(){t.setup(e),s.sort((u,p)=>u.priority-p.priority||u.id-p.id)}function l(u){t.setupView(e,u)}const f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function wx(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Qc(i),t.set(s,[a])):r>=o.length?(a=new Qc(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Ex=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tx=`uniform sampler2D shadow_pass;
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
}`,Ax=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],Rx=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],jc=new ve,zs=new Z,ia=new Z;function Cx(i,t,e){let n=new ar;const s=new qt,r=new qt,o=new Re,a=new Fd,c=new Od,l={},f=e.maxTextureSize,u={[Ni]:un,[un]:Ni,[Ln]:Ln},p=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:Ex,fragmentShader:Tx}),d=p.clone();d.defines.HORIZONTAL_PASS=1;const g=new Oe;g.setAttribute("position",new Un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ae(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ys;let h=this.type;this.render=function(S,x,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Ku&&(se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ys);const I=i.getRenderTarget(),b=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),F=i.state;F.setBlending(cs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const C=h!==this.type;C&&x.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(z=>z.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,z=S.length;B<z;B++){const k=S[B],H=k.shadow;if(H===void 0){se("WebGLShadowMap:",k,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const X=H.getFrameExtents();s.multiply(X),r.copy(H.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/X.x),s.x=r.x*X.x,H.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/X.y),s.y=r.y*X.y,H.mapSize.y=r.y));const P=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=P,H.map===null||C===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Vs){if(k.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Nn(s.x,s.y,{format:Fi,type:qn,minFilter:pn,magFilter:pn,generateMipmaps:!1}),H.map.texture.name=k.name+".shadowMap",H.map.depthTexture=new _s(s.x,s.y,vn),H.map.depthTexture.name=k.name+".shadowMapDepth",H.map.depthTexture.format=ri,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Fe,H.map.depthTexture.magFilter=Fe}else k.isPointLight?(H.map=new Nl(s.x),H.map.depthTexture=new Wf(s.x,Xn)):(H.map=new Nn(s.x,s.y),H.map.depthTexture=new _s(s.x,s.y,Xn)),H.map.depthTexture.name=k.name+".shadowMap",H.map.depthTexture.format=ri,this.type===Ys?(H.map.depthTexture.compareFunction=P?Lf:Pf,H.map.depthTexture.minFilter=pn,H.map.depthTexture.magFilter=pn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Fe,H.map.depthTexture.magFilter=Fe);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);const J=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();k.isPointLight!==!0&&H.updateMatrices(k,E);const ht=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:E.layers;for(let _t=0;_t<J;_t++){const mt=H.getCamera(_t);if(k.isPointLight){const nt=H.camera,ft=H.matrix,At=k.distance||nt.far;At!==nt.far&&(nt.far=At,nt.updateProjectionMatrix()),zs.setFromMatrixPosition(k.matrixWorld),nt.position.copy(zs),ia.copy(nt.position),ia.add(Ax[_t]),nt.up.copy(Rx[_t]),nt.lookAt(ia),nt.updateMatrixWorld(),ft.makeTranslation(-zs.x,-zs.y,-zs.z),jc.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),H._frustum.setFromProjectionMatrix(jc,nt.coordinateSystem,nt.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,_t),i.clear();else{_t===0&&(i.setRenderTarget(H.map),i.clear());const nt=H.getViewport(_t);o.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),F.viewport(o)}n=H.getFrustum(_t),M(x,E,mt,k,ht,this.type)}H.isPointLightShadow!==!0&&this.type===Vs&&_(H,E),H.needsUpdate=!1}h=this.type,m.needsUpdate=!1,i.setRenderTarget(I,b,L)};function _(S,x){const E=t.update(v);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Nn(s.x,s.y,{format:Fi,type:qn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),p.uniforms.shadow_pass.value=S.map.depthTexture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,E,p,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,E,d,v,null)}function y(S,x,E,I){let b=null;const L=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)b=L;else if(b=E.isPointLight===!0?c:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const F=b.uuid,C=x.uuid;let B=l[F];B===void 0&&(B={},l[F]=B);let z=B[C];z===void 0&&(z=b.clone(),B[C]=z,x.addEventListener("dispose",w)),b=z}if(b.visible=x.visible,b.wireframe=x.wireframe,I===Vs?b.side=x.shadowSide!==null?x.shadowSide:x.side:b.side=x.shadowSide!==null?x.shadowSide:u[x.side],b.alphaMap=x.alphaMap,b.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,b.map=x.map,b.clipShadows=x.clipShadows,b.clippingPlanes=x.clippingPlanes,b.clipIntersection=x.clipIntersection,b.displacementMap=x.displacementMap,b.displacementScale=x.displacementScale,b.displacementBias=x.displacementBias,b.wireframeLinewidth=x.wireframeLinewidth,b.linewidth=x.linewidth,E.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const F=i.properties.get(b);F.light=E}return b}function M(S,x,E,I,b,L){if(S.visible===!1)return;if(S.layers.test(b)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===Vs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);const B=t.update(S),z=S.material;if(Array.isArray(z)){const k=B.groups;for(let H=0,X=k.length;H<X;H++){const P=k[H],J=z[P.materialIndex];if(J&&J.visible){const ht=y(S,J,I,L);S.onBeforeShadow(i,S,x,E,B,ht,P),i.renderBufferDirect(E,null,B,ht,S,P),S.onAfterShadow(i,S,x,E,B,ht,P)}}}else if(z.visible){const k=y(S,z,I,L);S.onBeforeShadow(i,S,x,E,B,k,null),i.renderBufferDirect(E,null,B,k,S,null),S.onAfterShadow(i,S,x,E,B,k,null)}}const C=S.children;for(let B=0,z=C.length;B<z;B++)M(C[B],x,E,I,b,L)}function w(S){S.target.removeEventListener("dispose",w);for(const E in l){const I=l[E],b=S.target.uuid;b in I&&(I[b].dispose(),delete I[b])}}}function Px(i,t){function e(){let D=!1;const et=new Re;let O=null;const j=new Re(0,0,0,0);return{setMask:function(gt){O!==gt&&!D&&(i.colorMask(gt,gt,gt,gt),O=gt)},setLocked:function(gt){D=gt},setClear:function(gt,wt,Gt,pt,Dt){Dt===!0&&(gt*=pt,wt*=pt,Gt*=pt),et.set(gt,wt,Gt,pt),j.equals(et)===!1&&(i.clearColor(gt,wt,Gt,pt),j.copy(et))},reset:function(){D=!1,O=null,j.set(-1,0,0,0)}}}function n(){let D=!1,et=!1,O=null,j=null,gt=null;return{setReversed:function(wt){if(et!==wt){const Gt=t.get("EXT_clip_control");wt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),et=wt;const pt=gt;gt=null,this.setClear(pt)}},getReversed:function(){return et},setTest:function(wt){wt?ot(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(wt){O!==wt&&!D&&(i.depthMask(wt),O=wt)},setFunc:function(wt){if(et&&(wt=Ah[wt]),j!==wt){switch(wt){case pa:i.depthFunc(i.NEVER);break;case ma:i.depthFunc(i.ALWAYS);break;case ga:i.depthFunc(i.LESS);break;case nr:i.depthFunc(i.LEQUAL);break;case xa:i.depthFunc(i.EQUAL);break;case _a:i.depthFunc(i.GEQUAL);break;case va:i.depthFunc(i.GREATER);break;case Ma:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=wt}},setLocked:function(wt){D=wt},setClear:function(wt){gt!==wt&&(gt=wt,et&&(wt=1-wt),i.clearDepth(wt))},reset:function(){D=!1,O=null,j=null,gt=null,et=!1}}}function s(){let D=!1,et=null,O=null,j=null,gt=null,wt=null,Gt=null,pt=null,Dt=null;return{setTest:function(Ht){D||(Ht?ot(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(Ht){et!==Ht&&!D&&(i.stencilMask(Ht),et=Ht)},setFunc:function(Ht,Pt,Yt){(O!==Ht||j!==Pt||gt!==Yt)&&(i.stencilFunc(Ht,Pt,Yt),O=Ht,j=Pt,gt=Yt)},setOp:function(Ht,Pt,Yt){(wt!==Ht||Gt!==Pt||pt!==Yt)&&(i.stencilOp(Ht,Pt,Yt),wt=Ht,Gt=Pt,pt=Yt)},setLocked:function(Ht){D=Ht},setClear:function(Ht){Dt!==Ht&&(i.clearStencil(Ht),Dt=Ht)},reset:function(){D=!1,et=null,O=null,j=null,gt=null,wt=null,Gt=null,pt=null,Dt=null}}}const r=new e,o=new n,a=new s;let c={};const l=new WeakMap;let f={},u={},p={},d=new WeakMap,g=[],v=null,m=!1,h=null,_=null,y=null,M=null,w=null,S=null,x=null,E=new ie(0,0,0),I=0,b=!1,L=null,F=null,C=null,B=null,z=null;const k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,X=0;const P=i.getParameter(i.VERSION);P.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(P)[1]),H=X>=1):P.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),H=X>=2);let J=null,ht={};const _t=i.getParameter(i.SCISSOR_BOX),mt=i.getParameter(i.VIEWPORT),nt=new Re().fromArray(_t),ft=new Re().fromArray(mt);function At(D,et,O,j){const gt=new Uint8Array(4),wt=i.createTexture();i.bindTexture(D,wt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<O;Gt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(et+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return wt}const Q={};Q[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(i.DEPTH_TEST),o.setFunc(nr),Et(!1),Ft(Hl),ot(i.CULL_FACE),it(cs);function ot(D){f[D]!==!0&&(i.enable(D),f[D]=!0)}function K(D){f[D]!==!1&&(i.disable(D),f[D]=!1)}function xt(D,et){return D===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===et&&p[i.READ_FRAMEBUFFER]===et?!1:(i.bindFramebuffer(i.FRAMEBUFFER,et),p[i.DRAW_FRAMEBUFFER]=et,p[i.READ_FRAMEBUFFER]=et,!0):p[D]===et?!1:(i.bindFramebuffer(D,et),p[D]=et,!0)}function q(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),p[D]||null}function $(D,et){let O=g,j=!1;if(D){O=d.get(et),O===void 0&&(O=[],d.set(et,O));const gt=D.textures;if(O.length!==gt.length||O[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,Gt=gt.length;wt<Gt;wt++)O[wt]=i.COLOR_ATTACHMENT0+wt;O.length=gt.length,j=!0}}else O[0]!==i.BACK&&(O[0]=i.BACK,j=!0);j&&i.drawBuffers(O)}function vt(D){return v!==D?(i.useProgram(D),v=D,!0):!1}const St={[os]:i.FUNC_ADD,[Ju]:i.FUNC_SUBTRACT,[$u]:i.FUNC_REVERSE_SUBTRACT};St[Qu]=i.MIN,St[ju]=i.MAX;const Rt={[th]:i.ZERO,[eh]:i.ONE,[nh]:i.SRC_COLOR,[pf]:i.SRC_ALPHA,[lh]:i.SRC_ALPHA_SATURATE,[oh]:i.DST_COLOR,[sh]:i.DST_ALPHA,[ih]:i.ONE_MINUS_SRC_COLOR,[mf]:i.ONE_MINUS_SRC_ALPHA,[ah]:i.ONE_MINUS_DST_COLOR,[rh]:i.ONE_MINUS_DST_ALPHA,[ch]:i.CONSTANT_COLOR,[fh]:i.ONE_MINUS_CONSTANT_COLOR,[uh]:i.CONSTANT_ALPHA,[hh]:i.ONE_MINUS_CONSTANT_ALPHA};function it(D,et,O,j,gt,wt,Gt,pt,Dt,Ht){if(D===cs){m===!0&&(K(i.BLEND),m=!1);return}if(m===!1&&(ot(i.BLEND),m=!0),D!==Zu){if(D!==h||Ht!==b){if((_!==os||w!==os)&&(i.blendEquation(i.FUNC_ADD),_=os,w=os),Ht)switch(D){case Ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case er:i.blendFunc(i.ONE,i.ONE);break;case Vl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:_e("WebGLState: Invalid blending: ",D);break}else switch(D){case Ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vl:_e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wl:_e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_e("WebGLState: Invalid blending: ",D);break}y=null,M=null,S=null,x=null,E.set(0,0,0),I=0,h=D,b=Ht}return}gt=gt||et,wt=wt||O,Gt=Gt||j,(et!==_||gt!==w)&&(i.blendEquationSeparate(St[et],St[gt]),_=et,w=gt),(O!==y||j!==M||wt!==S||Gt!==x)&&(i.blendFuncSeparate(Rt[O],Rt[j],Rt[wt],Rt[Gt]),y=O,M=j,S=wt,x=Gt),(pt.equals(E)===!1||Dt!==I)&&(i.blendColor(pt.r,pt.g,pt.b,Dt),E.copy(pt),I=Dt),h=D,b=!1}function Bt(D,et){D.side===Ln?K(i.CULL_FACE):ot(i.CULL_FACE);let O=D.side===un;et&&(O=!O),Et(O),D.blending===Ks&&D.transparent===!1?it(cs):it(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);const j=D.stencilWrite;a.setTest(j),j&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),yt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function Et(D){L!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),L=D)}function Ft(D){D!==qu?(ot(i.CULL_FACE),D!==F&&(D===Hl?i.cullFace(i.BACK):D===Yu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),F=D}function Nt(D){D!==C&&(H&&i.lineWidth(D),C=D)}function yt(D,et,O){D?(ot(i.POLYGON_OFFSET_FILL),(B!==et||z!==O)&&(B=et,z=O,o.getReversed()&&(et=-et,O=-O),i.polygonOffset(et,O))):K(i.POLYGON_OFFSET_FILL)}function at(D){D?ot(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function bt(D){D===void 0&&(D=i.TEXTURE0+k-1),J!==D&&(i.activeTexture(D),J=D)}function U(D,et,O){O===void 0&&(J===null?O=i.TEXTURE0+k-1:O=J);let j=ht[O];j===void 0&&(j={type:void 0,texture:void 0},ht[O]=j),(j.type!==D||j.texture!==et)&&(J!==O&&(i.activeTexture(O),J=O),i.bindTexture(D,et||Q[D]),j.type=D,j.texture=et)}function Zt(){const D=ht[J];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Kt(){try{i.compressedTexImage2D(...arguments)}catch(D){_e("WebGLState:",D)}}function Wt(){try{i.compressedTexImage3D(...arguments)}catch(D){_e("WebGLState:",D)}}function Tt(){try{i.texSubImage2D(...arguments)}catch(D){_e("WebGLState:",D)}}function ne(){try{i.texSubImage3D(...arguments)}catch(D){_e("WebGLState:",D)}}function Lt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){_e("WebGLState:",D)}}function $t(){try{i.compressedTexSubImage3D(...arguments)}catch(D){_e("WebGLState:",D)}}function N(){try{i.texStorage2D(...arguments)}catch(D){_e("WebGLState:",D)}}function R(){try{i.texStorage3D(...arguments)}catch(D){_e("WebGLState:",D)}}function lt(){try{i.texImage2D(...arguments)}catch(D){_e("WebGLState:",D)}}function Ct(){try{i.texImage3D(...arguments)}catch(D){_e("WebGLState:",D)}}function tt(D){return u[D]!==void 0?u[D]:i.getParameter(D)}function dt(D,et){u[D]!==et&&(i.pixelStorei(D,et),u[D]=et)}function G(D){nt.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),nt.copy(D))}function V(D){ft.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ft.copy(D))}function W(D,et){let O=l.get(et);O===void 0&&(O=new WeakMap,l.set(et,O));let j=O.get(D);j===void 0&&(j=i.getUniformBlockIndex(et,D.name),i.uniformBlockBinding(et,j,j),O.set(D,j))}function ct(D,et,O){const gt=l.get(et).get(D);c[gt]!==O&&(i.bindBufferBase(i.UNIFORM_BUFFER,gt,O),c[gt]=O)}function Mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},u={},J=null,ht={},p={},c={},d=new WeakMap,g=[],v=null,m=!1,h=null,_=null,y=null,M=null,w=null,S=null,x=null,E=new ie(0,0,0),I=0,b=!1,L=null,F=null,C=null,B=null,z=null,nt.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:K,bindFramebuffer:xt,getBoundFramebuffer:q,drawBuffers:$,useProgram:vt,setBlending:it,setMaterial:Bt,setFlipSided:Et,setCullFace:Ft,setLineWidth:Nt,setPolygonOffset:yt,setScissorTest:at,activeTexture:bt,bindTexture:U,unbindTexture:Zt,compressedTexImage2D:Kt,compressedTexImage3D:Wt,texImage2D:lt,texImage3D:Ct,pixelStorei:dt,getParameter:tt,updateUBOMapping:W,uniformBlockBinding:ct,texStorage2D:N,texStorage3D:R,texSubImage2D:Tt,texSubImage3D:ne,compressedTexSubImage2D:Lt,compressedTexSubImage3D:$t,scissor:G,viewport:V,reset:Mt}}function Lx(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qt,f=new WeakMap,u=new Set;let p;const d=new WeakMap,g=new Set,v=new FinalizationRegistry(N=>g.delete(N));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(N,R){return m?new OffscreenCanvas(N,R):rr("canvas")}function _(N,R,lt){let Ct=1;const tt=$t(N);if((tt.width>lt||tt.height>lt)&&(Ct=lt/Math.max(tt.width,tt.height)),Ct<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const dt=Math.floor(Ct*tt.width),G=Math.floor(Ct*tt.height);p===void 0&&(p=h(dt,G));const V=R?h(dt,G):p;return V.width=dt,V.height=G,V.getContext("2d").drawImage(N,0,0,dt,G),se("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+dt+"x"+G+")."),V}else return"data"in N&&se("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),N;return N}function y(N){return N.type===vn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function M(N){i.generateMipmap(N)}function w(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(N,R,lt,Ct,tt,dt=!1){if(N!==null){if(i[N]!==void 0)return i[N];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let G;Ct&&(G=t.get("EXT_texture_norm16"),G||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let V=R;if(R===i.RED&&(lt===i.FLOAT&&(V=i.R32F),lt===i.HALF_FLOAT&&(V=i.R16F),lt===i.UNSIGNED_BYTE&&(V=i.R8),lt===i.UNSIGNED_SHORT&&G&&(V=G.R16_EXT),lt===i.SHORT&&G&&(V=G.R16_SNORM_EXT)),R===i.RED_INTEGER&&(lt===i.UNSIGNED_BYTE&&(V=i.R8UI),lt===i.UNSIGNED_SHORT&&(V=i.R16UI),lt===i.UNSIGNED_INT&&(V=i.R32UI),lt===i.BYTE&&(V=i.R8I),lt===i.SHORT&&(V=i.R16I),lt===i.INT&&(V=i.R32I)),R===i.RG&&(lt===i.FLOAT&&(V=i.RG32F),lt===i.HALF_FLOAT&&(V=i.RG16F),lt===i.UNSIGNED_BYTE&&(V=i.RG8),lt===i.UNSIGNED_SHORT&&G&&(V=G.RG16_EXT),lt===i.SHORT&&G&&(V=G.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(lt===i.UNSIGNED_BYTE&&(V=i.RG8UI),lt===i.UNSIGNED_SHORT&&(V=i.RG16UI),lt===i.UNSIGNED_INT&&(V=i.RG32UI),lt===i.BYTE&&(V=i.RG8I),lt===i.SHORT&&(V=i.RG16I),lt===i.INT&&(V=i.RG32I)),R===i.RGB_INTEGER&&(lt===i.UNSIGNED_BYTE&&(V=i.RGB8UI),lt===i.UNSIGNED_SHORT&&(V=i.RGB16UI),lt===i.UNSIGNED_INT&&(V=i.RGB32UI),lt===i.BYTE&&(V=i.RGB8I),lt===i.SHORT&&(V=i.RGB16I),lt===i.INT&&(V=i.RGB32I)),R===i.RGBA_INTEGER&&(lt===i.UNSIGNED_BYTE&&(V=i.RGBA8UI),lt===i.UNSIGNED_SHORT&&(V=i.RGBA16UI),lt===i.UNSIGNED_INT&&(V=i.RGBA32UI),lt===i.BYTE&&(V=i.RGBA8I),lt===i.SHORT&&(V=i.RGBA16I),lt===i.INT&&(V=i.RGBA32I)),R===i.RGB&&(lt===i.UNSIGNED_SHORT&&G&&(V=G.RGB16_EXT),lt===i.SHORT&&G&&(V=G.RGB16_SNORM_EXT),lt===i.UNSIGNED_INT_5_9_9_9_REV&&(V=i.RGB9_E5),lt===i.UNSIGNED_INT_10F_11F_11F_REV&&(V=i.R11F_G11F_B10F)),R===i.RGBA){const W=dt?uo:ge.getTransfer(tt);lt===i.FLOAT&&(V=i.RGBA32F),lt===i.HALF_FLOAT&&(V=i.RGBA16F),lt===i.UNSIGNED_BYTE&&(V=W===ye?i.SRGB8_ALPHA8:i.RGBA8),lt===i.UNSIGNED_SHORT&&G&&(V=G.RGBA16_EXT),lt===i.SHORT&&G&&(V=G.RGBA16_SNORM_EXT),lt===i.UNSIGNED_SHORT_4_4_4_4&&(V=i.RGBA4),lt===i.UNSIGNED_SHORT_5_5_5_1&&(V=i.RGB5_A1)}return(V===i.R16F||V===i.R32F||V===i.RG16F||V===i.RG32F||V===i.RGBA16F||V===i.RGBA32F)&&t.get("EXT_color_buffer_float"),V}function x(N,R){let lt;return N?R===null||R===Xn||R===ms?lt=i.DEPTH24_STENCIL8:R===vn?lt=i.DEPTH32F_STENCIL8:R===ir&&(lt=i.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Xn||R===ms?lt=i.DEPTH_COMPONENT24:R===vn?lt=i.DEPTH_COMPONENT32F:R===ir&&(lt=i.DEPTH_COMPONENT16),lt}function E(N,R){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==Fe&&N.minFilter!==pn?Math.log2(Math.max(R.width,R.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?R.mipmaps.length:1}function I(N){const R=new WeakRef(N);n.get(N).__ref=R,g.add(R),v.register(N,R,R)}function b(N){const R=n.get(N).__ref;R!==void 0&&(g.delete(R),v.unregister(R))}function L(N){C(N.target)}function F(N){B(N.target)}function C(N){N.removeEventListener("dispose",L),b(N),k(N),N.isVideoTexture&&f.delete(N),N.isHTMLTexture&&u.delete(N)}function B(N){N.removeEventListener("dispose",F),b(N),X(N)}function z(){for(const N of g){const R=N.deref();R!==void 0&&(R.isRenderTarget===!0?B(R):C(R))}g.clear(),u.clear()}function k(N){const R=n.get(N);if(R.__webglInit===void 0)return;const lt=N.source,Ct=d.get(lt);if(Ct){const tt=Ct[R.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&H(N),Object.keys(Ct).length===0&&d.delete(lt)}n.remove(N)}function H(N){const R=n.get(N);i.deleteTexture(R.__webglTexture);const lt=N.source,Ct=d.get(lt);delete Ct[R.__cacheKey],o.memory.textures--}function X(N){const R=n.get(N);R.__depthDisposeCallback&&R.__depthDisposeCallback();const lt=N.depthTexture;if(lt&&lt.renderTarget===N&&C(lt),N.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(R.__webglFramebuffer[tt]))for(let dt=0;dt<R.__webglFramebuffer[tt].length;dt++)i.deleteFramebuffer(R.__webglFramebuffer[tt][dt]);else i.deleteFramebuffer(R.__webglFramebuffer[tt]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[tt])}else{if(Array.isArray(R.__webglFramebuffer))for(let tt=0;tt<R.__webglFramebuffer.length;tt++)i.deleteFramebuffer(R.__webglFramebuffer[tt]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let tt=0;tt<R.__webglColorRenderbuffer.length;tt++)R.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[tt]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const Ct=N.textures;for(let tt=0,dt=Ct.length;tt<dt;tt++){const G=n.get(Ct[tt]);G.__webglTexture&&(i.deleteTexture(G.__webglTexture),o.memory.textures--),n.remove(Ct[tt])}n.remove(N)}let P=0;function J(){P=0}function ht(){return P}function _t(N){P=N}function mt(){const N=P;return N>=s.maxTextures&&se("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,N}function nt(N){const R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.mipmapsAutoUpdate),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function ft(N,R){const lt=n.get(N);if(N.isVideoTexture&&ne(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&lt.__version!==N.version){const Ct=N.image;if(Ct===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(Ct.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{it(lt,N,R);return}}else N.isExternalTexture&&(lt.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture,i.TEXTURE0+R)}function At(N,R){const lt=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&lt.__version!==N.version){it(lt,N,R);return}else N.isExternalTexture&&(lt.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,lt.__webglTexture,i.TEXTURE0+R)}function Q(N,R){const lt=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&lt.__version!==N.version){it(lt,N,R);return}e.bindTexture(i.TEXTURE_3D,lt.__webglTexture,i.TEXTURE0+R)}function ot(N,R){const lt=n.get(N);if(N.version>0&&lt.__version!==N.version){Bt(lt,N,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture,i.TEXTURE0+R)}const K={[Sa]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[ya]:i.MIRRORED_REPEAT},xt={[Fe]:i.NEAREST,[To]:i.NEAREST_MIPMAP_NEAREST,[Xl]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[mh]:i.LINEAR_MIPMAP_NEAREST,[ps]:i.LINEAR_MIPMAP_LINEAR},q={[vh]:i.NEVER,[Df]:i.ALWAYS,[Mh]:i.LESS,[Pf]:i.LEQUAL,[Sh]:i.EQUAL,[Lf]:i.GEQUAL,[yh]:i.GREATER,[bh]:i.NOTEQUAL};function $(N,R){let lt=R.magFilter,Ct=R.minFilter;if(R.type===vn&&R.format!==ri&&R.format!==jn&&t.has("OES_texture_float_linear")===!1&&((lt!==Fe||Ct!==Fe&&Ct!==To)&&In("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),lt=Fe,Ct=Ct!==Fe&&Ct!==pn&&R.mipmaps.length>0?To:Fe),i.texParameteri(N,i.TEXTURE_WRAP_S,K[R.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,K[R.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,K[R.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,xt[lt]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,xt[Ct]),R.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,q[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Fe||R.minFilter!==Xl&&R.minFilter!==ps||R.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function vt(N,R){let lt=!1;N.__webglInit===void 0&&(N.__webglInit=!0,R.addEventListener("dispose",L),I(R));const Ct=R.source;let tt=d.get(Ct);tt===void 0&&(tt={},d.set(Ct,tt));const dt=nt(R);if(dt!==N.__cacheKey){tt[dt]===void 0&&(tt[dt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,lt=!0),tt[dt].usedTimes++;const G=tt[N.__cacheKey];G!==void 0&&(tt[N.__cacheKey].usedTimes--,G.usedTimes===0&&H(R)),N.__cacheKey=dt,N.__webglTexture=tt[dt].texture}return lt}function St(N,R,lt){return Math.floor(Math.floor(N/lt)/R)}function Rt(N,R,lt,Ct){const dt=N.updateRanges;if(dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,lt,Ct,R.data);else{dt.sort((Mt,D)=>Mt.start-D.start);let G=0;for(let Mt=1;Mt<dt.length;Mt++){const D=dt[G],et=dt[Mt],O=D.start+D.count,j=St(et.start,R.width,4),gt=St(D.start,R.width,4);et.start<=O+1&&j===gt&&St(et.start+et.count-1,R.width,4)===j?D.count=Math.max(D.count,et.start+et.count-D.start):(++G,dt[G]=et)}dt.length=G+1;const V=e.getParameter(i.UNPACK_ROW_LENGTH),W=e.getParameter(i.UNPACK_SKIP_PIXELS),ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let Mt=0,D=dt.length;Mt<D;Mt++){const et=dt[Mt],O=Math.floor(et.start/4),j=Math.ceil(et.count/4),gt=O%R.width,wt=Math.floor(O/R.width),Gt=j,pt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,wt),e.texSubImage2D(i.TEXTURE_2D,0,gt,wt,Gt,pt,lt,Ct,R.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,V),e.pixelStorei(i.UNPACK_SKIP_PIXELS,W),e.pixelStorei(i.UNPACK_SKIP_ROWS,ct)}}function it(N,R,lt){let Ct=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Ct=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Ct=i.TEXTURE_3D);const tt=vt(N,R),dt=R.source;e.bindTexture(Ct,N.__webglTexture,i.TEXTURE0+lt);const G=n.get(dt);if(dt.version!==G.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+lt),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){const pt=ge.getPrimaries(ge.workingColorSpace),Dt=R.colorSpace===gi?null:ge.getPrimaries(R.colorSpace),Ht=R.colorSpace===gi||pt===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let W=_(R.image,!1,s.maxTextureSize);W=Lt(R,W);const ct=r.convert(R.format,R.colorSpace),Mt=r.convert(R.type);let D=S(R.internalFormat,ct,Mt,R.normalized,R.colorSpace,R.isVideoTexture);$(Ct,R);let et;const O=R.mipmaps,j=R.isVideoTexture!==!0,gt=G.__version===void 0||tt===!0,wt=dt.dataReady,Gt=E(R,W);if(R.isDepthTexture)D=x(R.format===jn,R.type),gt&&(j?e.texStorage2D(i.TEXTURE_2D,1,D,W.width,W.height):e.texImage2D(i.TEXTURE_2D,0,D,W.width,W.height,0,ct,Mt,null));else if(R.isDataTexture)if(O.length>0){j&&gt&&e.texStorage2D(i.TEXTURE_2D,Gt,D,O[0].width,O[0].height);for(let pt=0,Dt=O.length;pt<Dt;pt++)et=O[pt],j?wt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,et.width,et.height,ct,Mt,et.data):e.texImage2D(i.TEXTURE_2D,pt,D,et.width,et.height,0,ct,Mt,et.data);R.generateMipmaps=!1}else j?(gt&&e.texStorage2D(i.TEXTURE_2D,Gt,D,W.width,W.height),wt&&Rt(R,W,ct,Mt)):e.texImage2D(i.TEXTURE_2D,0,D,W.width,W.height,0,ct,Mt,W.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){j&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,D,O[0].width,O[0].height,W.depth);for(let pt=0,Dt=O.length;pt<Dt;pt++)if(et=O[pt],R.format!==Wn)if(ct!==null)if(j){if(wt)if(R.layerUpdates.size>0){const Ht=Dc(et.width,et.height,R.format,R.type);for(const Pt of R.layerUpdates){const Yt=et.data.subarray(Pt*Ht/et.data.BYTES_PER_ELEMENT,(Pt+1)*Ht/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,Pt,et.width,et.height,1,ct,Yt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,et.width,et.height,W.depth,ct,et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,D,et.width,et.height,W.depth,0,et.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?wt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,et.width,et.height,W.depth,ct,Mt,et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,D,et.width,et.height,W.depth,0,ct,Mt,et.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{j&&gt&&e.texStorage2D(i.TEXTURE_2D,Gt,D,O[0].width,O[0].height);for(let pt=0,Dt=O.length;pt<Dt;pt++)et=O[pt],R.format!==Wn?ct!==null?j?wt&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,et.width,et.height,ct,et.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,D,et.width,et.height,0,et.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?wt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,et.width,et.height,ct,Mt,et.data):e.texImage2D(i.TEXTURE_2D,pt,D,et.width,et.height,0,ct,Mt,et.data)}else if(R.isDataArrayTexture)if(j){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,D,W.width,W.height,W.depth),wt)if(R.layerUpdates.size>0){const pt=Dc(W.width,W.height,R.format,R.type);for(const Dt of R.layerUpdates){const Ht=W.data.subarray(Dt*pt/W.data.BYTES_PER_ELEMENT,(Dt+1)*pt/W.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Dt,W.width,W.height,1,ct,Mt,Ht)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,ct,Mt,W.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,W.width,W.height,W.depth,0,ct,Mt,W.data);else if(R.isData3DTexture)j?(gt&&e.texStorage3D(i.TEXTURE_3D,Gt,D,W.width,W.height,W.depth),wt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,ct,Mt,W.data)):e.texImage3D(i.TEXTURE_3D,0,D,W.width,W.height,W.depth,0,ct,Mt,W.data);else if(R.isFramebufferTexture){if(gt)if(j)e.texStorage2D(i.TEXTURE_2D,Gt,D,W.width,W.height);else{let pt=W.width,Dt=W.height;for(let Ht=0;Ht<Gt;Ht++)e.texImage2D(i.TEXTURE_2D,Ht,D,pt,Dt,0,ct,Mt,null),pt>>=1,Dt>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const pt=i.canvas;if(pt.getAttribute("content")!=="drawable"&&pt.setAttribute("content","drawable"),W.hasAttribute("drawable")||W.setAttribute("drawable",""),W.parentNode!==pt){pt.appendChild(W),u.add(R),pt.onpaint=Yt=>{const re=Yt.changedElements;for(const Se of u)re.includes(Se.image)&&(Se.needsUpdate=!0)},pt.requestPaint();return}let Dt;try{Dt=pt.getElementImageDefaultSize(W)}catch(Yt){if(Yt.name!=="InvalidStateError")throw Yt;pt.requestPaint();return}const Ht=Math.ceil(Dt.width),Pt=Math.ceil(Dt.height);if(Ht===0||Pt===0)return;(gt||N.__width!==Ht||N.__height!==Pt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ht,Pt,0,i.RGBA,i.UNSIGNED_BYTE,null),N.__width=Ht,N.__height=Pt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,W,{width:Ht,height:Pt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(O.length>0){if(j&&gt){const pt=$t(O[0]);e.texStorage2D(i.TEXTURE_2D,Gt,D,pt.width,pt.height)}for(let pt=0,Dt=O.length;pt<Dt;pt++)et=O[pt],j?wt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,ct,Mt,et):e.texImage2D(i.TEXTURE_2D,pt,D,ct,Mt,et);R.generateMipmaps=!1}else if(j){if(gt){const pt=$t(W);e.texStorage2D(i.TEXTURE_2D,Gt,D,pt.width,pt.height)}wt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,Mt,W)}else e.texImage2D(i.TEXTURE_2D,0,D,ct,Mt,W);y(R)&&R.mipmapsAutoUpdate===!0&&M(Ct),G.__version=dt.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function Bt(N,R,lt){if(R.image.length!==6)return;const Ct=vt(N,R),tt=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+lt);const dt=n.get(tt);if(tt.version!==dt.__version||Ct===!0){e.activeTexture(i.TEXTURE0+lt);const G=ge.getPrimaries(ge.workingColorSpace),V=R.colorSpace===gi?null:ge.getPrimaries(R.colorSpace),W=R.colorSpace===gi||G===V?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);const ct=R.isCompressedTexture||R.image[0].isCompressedTexture,Mt=R.image[0]&&R.image[0].isDataTexture,D=[];for(let Pt=0;Pt<6;Pt++)!ct&&!Mt?D[Pt]=_(R.image[Pt],!0,s.maxCubemapSize):D[Pt]=Mt?R.image[Pt].image:R.image[Pt],D[Pt]=Lt(R,D[Pt]);const et=D[0],O=r.convert(R.format,R.colorSpace),j=r.convert(R.type);let gt=S(R.internalFormat,O,j,R.normalized,R.colorSpace);const wt=R.isVideoTexture!==!0,Gt=dt.__version===void 0||Ct===!0,pt=tt.dataReady;let Dt=E(R,et);$(i.TEXTURE_CUBE_MAP,R);let Ht;if(R.isDepthTexture){if(gt=x(R.format===jn,R.type),Gt)if(wt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,et.width,et.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,gt,et.width,et.height,0,O,j,null)}else if(ct){wt&&Gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,gt,et.width,et.height);for(let Pt=0;Pt<6;Pt++){Ht=D[Pt].mipmaps;for(let Yt=0;Yt<Ht.length;Yt++){const re=Ht[Yt];R.format!==Wn?O!==null?wt?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Yt,0,0,re.width,re.height,O,re.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Yt,gt,re.width,re.height,0,re.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Yt,0,0,re.width,re.height,O,j,re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Yt,gt,re.width,re.height,0,O,j,re.data)}}}else{if(Ht=R.mipmaps,wt&&Gt){Ht.length>0&&Dt++;const Pt=$t(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,gt,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(Mt){wt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,D[Pt].width,D[Pt].height,O,j,D[Pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,gt,D[Pt].width,D[Pt].height,0,O,j,D[Pt].data);for(let Yt=0;Yt<Ht.length;Yt++){const Se=Ht[Yt].image[Pt].image;wt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Yt+1,0,0,Se.width,Se.height,O,j,Se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Yt+1,gt,Se.width,Se.height,0,O,j,Se.data)}}else{wt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,O,j,D[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,gt,O,j,D[Pt]);for(let Yt=0;Yt<Ht.length;Yt++){const re=Ht[Yt];wt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Yt+1,0,0,O,j,re.image[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Yt+1,gt,O,j,re.image[Pt])}}}y(R)&&R.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),dt.__version=tt.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function Et(N,R,lt,Ct,tt,dt){const G=r.convert(lt.format,lt.colorSpace),V=r.convert(lt.type),W=S(lt.internalFormat,G,V,lt.normalized,lt.colorSpace),ct=n.get(R),Mt=n.get(lt);if(Mt.__renderTarget=R,!ct.__hasExternalTextures){const D=Math.max(1,R.width>>dt),et=Math.max(1,R.height>>dt);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,dt,W,D,et,R.depth,0,G,V,null):e.texImage2D(tt,dt,W,D,et,0,G,V,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),Tt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,tt,Mt.__webglTexture,0,Wt(R)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ct,tt,Mt.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(N,R,lt){if(i.bindRenderbuffer(i.RENDERBUFFER,N),R.depthBuffer){const Ct=R.depthTexture,tt=Ct&&Ct.isDepthTexture?Ct.type:null,dt=x(R.stencilBuffer,tt),G=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Tt(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Wt(R),dt,R.width,R.height):lt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt(R),dt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,dt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,N)}else{const Ct=R.textures;for(let tt=0;tt<Ct.length;tt++){const dt=Ct[tt],G=r.convert(dt.format,dt.colorSpace),V=r.convert(dt.type),W=S(dt.internalFormat,G,V,dt.normalized,dt.colorSpace);Tt(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Wt(R),W,R.width,R.height):lt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt(R),W,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,W,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(N,R,lt){const Ct=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const tt=n.get(R.depthTexture);tt.__renderTarget=R;const dt=Ct?R.depthTexture.image[0]:R.depthTexture.image;(!tt.__webglTexture||dt.width!==R.width||dt.height!==R.height)&&(dt.width=R.width,dt.height=R.height,R.depthTexture.needsUpdate=!0),Ct?ot(R.depthTexture,0):ft(R.depthTexture,0);const G=tt.__webglTexture,V=Wt(R),W=Ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+lt:i.TEXTURE_2D,ct=R.depthTexture.format===jn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===ri)Tt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,W,G,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,ct,W,G,0);else if(R.depthTexture.format===jn)Tt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,W,G,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,ct,W,G,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yt(N){const R=n.get(N),lt=N.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==N.depthTexture){const Ct=N.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Ct){const tt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Ct.removeEventListener("dispose",tt)};Ct.addEventListener("dispose",tt),R.__depthDisposeCallback=tt}R.__boundDepthTexture=Ct}if(N.depthTexture&&!R.__autoAllocateDepthBuffer)if(lt)for(let Ct=0;Ct<6;Ct++)Nt(R.__webglFramebuffer[Ct],N,Ct);else N.texture.mipmaps.length>0?Nt(R.__webglFramebuffer[0],N,0):Nt(R.__webglFramebuffer,N,0);else if(lt){R.__webglDepthbuffer=[];for(let Ct=0;Ct<6;Ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[Ct]),R.__webglDepthbuffer[Ct]===void 0)R.__webglDepthbuffer[Ct]=i.createRenderbuffer(),Ft(R.__webglDepthbuffer[Ct],N,!1);else{const tt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=R.__webglDepthbuffer[Ct];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,dt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),Ft(R.__webglDepthbuffer,N,!1);else{const tt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(N,R,lt){const Ct=n.get(N);R!==void 0&&Et(Ct.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),lt!==void 0&&yt(N)}function bt(N){const R=N.texture,lt=n.get(N),Ct=n.get(R);N.addEventListener("dispose",F),I(N);const tt=N.textures,dt=N.isWebGLCubeRenderTarget===!0,G=tt.length>1;if(G||(Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture()),Ct.__version=R.version,o.memory.textures++),dt){lt.__webglFramebuffer=[];for(let V=0;V<6;V++)if(R.mipmaps.length>0){lt.__webglFramebuffer[V]=[];for(let W=0;W<R.mipmaps.length;W++)lt.__webglFramebuffer[V][W]=i.createFramebuffer()}else lt.__webglFramebuffer[V]=i.createFramebuffer()}else{if(R.mipmaps.length>0){lt.__webglFramebuffer=[];for(let V=0;V<R.mipmaps.length;V++)lt.__webglFramebuffer[V]=i.createFramebuffer()}else lt.__webglFramebuffer=i.createFramebuffer();if(G)for(let V=0,W=tt.length;V<W;V++){const ct=n.get(tt[V]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&Tt(N)===!1){lt.__webglMultisampledFramebuffer=i.createFramebuffer(),lt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer);for(let V=0;V<tt.length;V++){const W=tt[V];lt.__webglColorRenderbuffer[V]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,lt.__webglColorRenderbuffer[V]);const ct=r.convert(W.format,W.colorSpace),Mt=r.convert(W.type),D=S(W.internalFormat,ct,Mt,W.normalized,W.colorSpace,N.isXRRenderTarget===!0),et=Wt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,D,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.RENDERBUFFER,lt.__webglColorRenderbuffer[V])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(lt.__webglDepthRenderbuffer=i.createRenderbuffer(),Ft(lt.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,Ct.__webglTexture),$(i.TEXTURE_CUBE_MAP,R);for(let V=0;V<6;V++)if(R.mipmaps.length>0)for(let W=0;W<R.mipmaps.length;W++)Et(lt.__webglFramebuffer[V][W],N,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+V,W);else Et(lt.__webglFramebuffer[V],N,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);y(R)?M(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(G){for(let V=0,W=tt.length;V<W;V++){const ct=tt[V],Mt=n.get(ct);let D=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(D=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,Mt.__webglTexture),$(D,ct),Et(lt.__webglFramebuffer,N,ct,i.COLOR_ATTACHMENT0+V,D,0),y(ct)&&M(D)}e.unbindTexture()}else{let V=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(V=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(V,Ct.__webglTexture),$(V,R),R.mipmaps.length>0)for(let W=0;W<R.mipmaps.length;W++)Et(lt.__webglFramebuffer[W],N,R,i.COLOR_ATTACHMENT0,V,W);else Et(lt.__webglFramebuffer,N,R,i.COLOR_ATTACHMENT0,V,0);y(R)?M(V):R.mipmaps.length>0&&i.texParameteri(V,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&yt(N)}function U(N){const R=N.textures;for(let lt=0,Ct=R.length;lt<Ct;lt++){const tt=R[lt];if(y(tt)&&tt.mipmapsAutoUpdate===!0){const dt=w(N),G=n.get(tt).__webglTexture;e.bindTexture(dt,G),M(dt),e.unbindTexture()}}}const Zt=[];function Kt(N){if(N.samples>0){if(Tt(N)===!1){const R=N.textures,lt=N.width,Ct=N.height;let tt=i.COLOR_BUFFER_BIT;const dt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=n.get(N),V=R.length>1;if(V)for(let ct=0;ct<R.length;ct++)e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,G.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,G.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,G.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,G.__webglFramebuffer);for(let ct=0;ct<R.length;ct++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),V){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,G.__webglColorRenderbuffer[ct]);const Mt=n.get(R[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Mt,0)}i.blitFramebuffer(0,0,lt,Ct,0,0,lt,Ct,tt,i.NEAREST),c===!0&&(Zt.length=0,Zt.push(i.COLOR_ATTACHMENT0+ct),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Zt.push(dt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Zt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),V)for(let ct=0;ct<R.length;ct++){e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,G.__webglColorRenderbuffer[ct]);const Mt=n.get(R[ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,G.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,Mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,G.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&c){const R=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function Wt(N){return Math.min(s.maxSamples,N.samples)}function Tt(N){const R=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ne(N){const R=o.render.frame;f.get(N)!==R&&(f.set(N,R),N.update())}function Lt(N,R){const lt=N.colorSpace,Ct=N.format,tt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||lt!==fo&&lt!==gi&&(ge.getTransfer(lt)===ye?(Ct!==Wn||tt!==_n)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_e("WebGLTextures: Unsupported texture color space:",lt)),R}function $t(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=mt,this.resetTextureUnits=J,this.getTextureUnits=ht,this.setTextureUnits=_t,this.setTexture2D=ft,this.setTexture2DArray=At,this.setTexture3D=Q,this.setTextureCube=ot,this.rebindTextures=at,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=Tt,this.dispose=z}function Dx(i,t){function e(n,s=gi){let r;const o=ge.getTransfer(s);if(n===_n)return i.UNSIGNED_BYTE;if(n===cl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Af)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wf)return i.BYTE;if(n===Ef)return i.SHORT;if(n===ir)return i.UNSIGNED_SHORT;if(n===ll)return i.INT;if(n===Xn)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===qn)return i.HALF_FLOAT;if(n===Rf)return i.ALPHA;if(n===Cf)return i.RGB;if(n===Wn)return i.RGBA;if(n===ri)return i.DEPTH_COMPONENT;if(n===jn)return i.DEPTH_STENCIL;if(n===ul)return i.RED;if(n===hl)return i.RED_INTEGER;if(n===Fi)return i.RG;if(n===dl)return i.RG_INTEGER;if(n===pl)return i.RGBA_INTEGER;if(n===jr||n===to||n===eo||n===no)if(o===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ba||n===wa||n===Ea||n===Ta)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ba)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ea)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ta)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Aa||n===Ra||n===Ca||n===Pa||n===La||n===ao||n===Da)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Aa||n===Ra)return o===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ca)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Pa)return r.COMPRESSED_R11_EAC;if(n===La)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ao)return r.COMPRESSED_RG11_EAC;if(n===Da)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ia||n===Na||n===Ua||n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Ga||n===Ha||n===Va||n===Wa||n===Xa||n===qa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ia)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Na)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ua)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fa)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oa)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ba)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===za)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ka)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ga)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ha)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Va)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wa)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xa)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qa)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ya||n===Ka||n===Za)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ya)return o===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ka)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Za)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ja||n===$a||n===lo||n===Qa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ja)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$a)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===lo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Ix=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nx=`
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

}`;class Ux{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Xf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Fn({vertexShader:Ix,fragmentShader:Nx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new _i(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Fx extends Oi{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,u=null,p=null,d=null,g=null;const v=typeof XRWebGLBinding<"u",m=new Ux,h={},_=e.getContextAttributes();let y=null,M=null;const w=[],S=[],x=new qt;let E=null,I=null;const b=new ln;b.viewport=new Re;const L=new ln;L.viewport=new Re;const F=[b,L],C=new Wd;let B=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let ft=w[nt];return ft===void 0&&(ft=new Uo,w[nt]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(nt){let ft=w[nt];return ft===void 0&&(ft=new Uo,w[nt]=ft),ft.getGripSpace()},this.getHand=function(nt){let ft=w[nt];return ft===void 0&&(ft=new Uo,w[nt]=ft),ft.getHandSpace()};function k(nt){const ft=S.indexOf(nt.inputSource);if(ft===-1)return;const At=w[ft];At!==void 0&&(At.update(nt.inputSource,nt.frame,l||o),At.dispatchEvent({type:nt.type,data:nt.inputSource}))}function H(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",X);for(let nt=0;nt<w.length;nt++){const ft=S[nt];ft!==null&&(S[nt]=null,w[nt].disconnect(ft))}B=null,z=null,m.reset();for(const nt in h)delete h[nt];if(t.setRenderTarget(y),d=null,p=null,u=null,s=null,M=null,mt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(x.width,x.height,!1),I!==null){const nt=I.camera;nt.fov=I.fov,nt.zoom=I.zoom,nt.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,n.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(nt){l=nt},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",H),s.addEventListener("inputsourceschange",X),_.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Q=null,ot=null;_.depth&&(ot=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=_.stencil?jn:ri,Q=_.stencil?ms:Xn);const K={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(K),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new Nn(p.textureWidth,p.textureHeight,{format:Wn,type:_n,depthTexture:new _s(p.textureWidth,p.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{const At={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Nn(d.framebufferWidth,d.framebufferHeight,{format:Wn,type:_n,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),mt.setContext(s),mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(nt){for(let ft=0;ft<nt.removed.length;ft++){const At=nt.removed[ft],Q=S.indexOf(At);Q>=0&&(S[Q]=null,w[Q].disconnect(At))}for(let ft=0;ft<nt.added.length;ft++){const At=nt.added[ft];let Q=S.indexOf(At);if(Q===-1){for(let K=0;K<w.length;K++)if(K>=S.length){S.push(At),Q=K;break}else if(S[K]===null){S[K]=At,Q=K;break}if(Q===-1)break}const ot=w[Q];ot&&ot.connect(At)}}function P(nt,ft){ft===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(ft.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let ft=nt.near,At=nt.far;m.texture!==null&&(m.depthNear>0&&(ft=m.depthNear),m.depthFar>0&&(At=m.depthFar)),C.near=L.near=b.near=ft,C.far=L.far=b.far=At,(B!==C.near||z!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),B=C.near,z=C.far),C.layers.mask=nt.layers.mask|6,b.layers.mask=C.layers.mask&-5,L.layers.mask=C.layers.mask&-3;const Q=nt.parent,ot=C.cameras;P(C,Q);for(let K=0;K<ot.length;K++)P(ot[K],Q);C.projectionMatrix.copy(b.projectionMatrix),C.projectionMatrixInverse.copy(b.projectionMatrixInverse),I===null&&nt.isPerspectiveCamera&&(I={camera:nt,fov:nt.fov,zoom:nt.zoom}),J(nt,C,Q)};function J(nt,ft,At){At===null?nt.matrix.copy(ft.matrixWorld):(nt.matrix.copy(At.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(ft.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(ft.projectionMatrix),nt.projectionMatrixInverse.copy(ft.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=or*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(p===null&&d===null))return c},this.setFoveation=function(nt){c=nt,p!==null&&(p.fixedFoveation=nt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=nt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(nt){return h[nt]};let ht=null;function _t(nt,ft){if(f=ft.getViewerPose(l||o),g=ft,f!==null){const At=f.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Q=!1;At.length!==C.cameras.length&&(C.cameras.length=0,Q=!0);for(let q=0;q<At.length;q++){const $=At[q];let vt=null;if(d!==null)vt=d.getViewport($);else{const Rt=u.getViewSubImage(p,$);vt=Rt.viewport,q===0&&(t.setRenderTargetTextures(M,Rt.colorTexture,Rt.depthStencilTexture),t.setRenderTarget(M))}let St=F[q];St===void 0&&(St=new ln,St.layers.enable(q),St.viewport=new Re,F[q]=St),St.matrix.fromArray($.transform.matrix),St.matrix.decompose(St.position,St.quaternion,St.scale),St.projectionMatrix.fromArray($.projectionMatrix),St.projectionMatrixInverse.copy(St.projectionMatrix).invert(),St.viewport.set(vt.x,vt.y,vt.width,vt.height),q===0&&(C.matrix.copy(St.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Q===!0&&C.cameras.push(St)}const ot=s.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const q=u.getDepthInformation(At[0]);q&&q.isValid&&q.texture&&m.init(q,s.renderState)}if(ot&&ot.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let q=0;q<At.length;q++){const $=At[q].camera;if($){let vt=h[$];vt||(vt=new Xf,h[$]=vt);const St=u.getCameraImage($);vt.sourceTexture=St}}}}for(let At=0;At<w.length;At++){const Q=S[At],ot=w[At];Q!==null&&ot!==void 0&&ot.update(Q,ft,l||o)}ht&&ht(nt,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),g=null}const mt=new jf;mt.setAnimationLoop(_t),this.setAnimationLoop=function(nt){ht=nt},this.dispose=function(){}}}const Ox=new ve,fu=new oe;fu.set(-1,0,0,0,1,0,0,0,1);function Bx(i,t){function e(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,Zf(i)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function s(m,h,_,y,M){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(m,h):h.isMeshLambertMaterial?(r(m,h),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(m,h),u(m,h)):h.isMeshPhongMaterial?(r(m,h),f(m,h),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(m,h),p(m,h),h.isMeshPhysicalMaterial&&d(m,h,M)):h.isMeshMatcapMaterial?(r(m,h),g(m,h)):h.isMeshDepthMaterial?r(m,h):h.isMeshDistanceMaterial?(r(m,h),v(m,h)):h.isMeshNormalMaterial?r(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?c(m,h,_,y):h.isSpriteMaterial?l(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,e(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===un&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,e(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===un&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,e(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,e(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const _=t.get(h),y=_.envMap,M=_.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(Ox.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(fu),m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function c(m,h,_,y){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*_,m.scale.value=y*.5,h.map&&(m.map.value=h.map,e(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function l(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function f(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function u(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function p(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function d(m,h,_){m.ior.value=h.ior,h.diffuseRoughness>0&&(m.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=h.diffuseRoughnessMap,e(h.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===un&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.retroreflectivity>0&&(m.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function v(m,h){const _=t.get(h).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function zx(i,t,e,n){let s={},r={};function o(_,y){const M=y.program;n.uniformBlockBinding(_,M,s[_.id])}function a(_,y){let M=s[_.id];M===void 0&&(g(_),M=c(_),s[_.id]=M,_.addEventListener("dispose",m));const w=y.program;n.updateUBOMapping(_,w);const S=t.render.frame;r[_.id]!==S&&(l(_),r[_.id]=S)}function c(_){const y=i.createBuffer(),M=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function l(_){const y=s[_.id],M=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,x=M.length;S<x;S++){const E=M[S];if(Array.isArray(E))for(let I=0,b=E.length;I<b;I++)f(E[I],S,I,w);else f(E,S,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,y,M,w){if(p(_,y,M,w)===!0){const S=_.__offset,x=_.value;if(Array.isArray(x)){let E=0;for(let I=0;I<x.length;I++){const b=x[I],L=v(b,!0);u(b,_.__data,E),E+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function u(_,y,M){typeof _=="number"||typeof _=="boolean"?y[M]=_:_.isMatrix3?(y[M]=_.elements[0],y[M+1]=_.elements[1],y[M+2]=_.elements[2],y[M+3]=0,y[M+4]=_.elements[3],y[M+5]=_.elements[4],y[M+6]=_.elements[5],y[M+7]=0,y[M+8]=_.elements[6],y[M+9]=_.elements[7],y[M+10]=_.elements[8],y[M+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-M),M):_.toArray(y,M)}function p(_,y,M,w){const S=_.value,x=y+"_"+M;if(Array.isArray(S)){w[x]===void 0&&(w[x]=[]);const E=w[x];let I=!1;for(let b=0;b<S.length;b++)d(S[b],E,b)===!0&&(I=!0);return I}return d(S,w,x)}function d(_,y,M){if(y[M]===void 0)return typeof _=="number"||typeof _=="boolean"?y[M]=_:ArrayBuffer.isView(_)?y[M]=_.slice():y[M]=_.clone(),!0;{const w=y[M];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return y[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function g(_){const y=_.uniforms;let M=0;const w=16;for(let x=0,E=y.length;x<E;x++){const I=Array.isArray(y[x])?y[x]:[y[x]];for(let b=0,L=I.length;b<L;b++){const F=I[b],C=Array.isArray(F.value)?F.value:[F.value],B=Array.isArray(y[x])||Array.isArray(F.value);let z=M;for(let H=0,X=C.length;H<X;H++){const P=C[H],J=v(P,B),ht=M%w,_t=ht%J.boundary,mt=ht+_t;M+=_t,mt!==0&&w-mt<J.storage&&(M+=w-mt),H===0&&(z=M),M+=J.storage}const k=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new k((M-z)/Float32Array.BYTES_PER_ELEMENT),F.__offset=z}}const S=M%w;return S>0&&(M+=w-S),_.__size=M,_.__cache={},this}function v(_,y){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):se("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){const y=_.target;y.removeEventListener("dispose",m),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function h(){for(const _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:h}}const kx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let kn=null;function Gx(){return kn===null&&(kn=new Gf(kx,16,16,Fi,qn),kn.name="DFG_LUT",kn.minFilter=pn,kn.magFilter=pn,kn.wrapS=ni,kn.wrapT=ni,kn.generateMipmaps=!1,kn.needsUpdate=!0),kn}class Hx{constructor(t={}){const{canvas:e=Eh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:d=_n}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;const v=d,m=new Set([pl,dl,hl]),h=new Set([_n,Xn,ir,ms,cl,fl]),_=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]};let w=null,S=null;const x=[],E=[];let I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let L=!1,F=null,C=null,B=null,z=null;this._outputColorSpace=xn;let k=0,H=0,X=null,P=-1,J=null;const ht=new Re,_t=new Re;let mt=null;const nt=new ie(0);let ft=0,At=e.width,Q=e.height,ot=1,K=null,xt=null;const q=new Re(0,0,At,Q),$=new Re(0,0,At,Q);let vt=!1;const St=new ar,Rt=new Sl;let it=!1,Bt=!1;const Et=new ve,Ft=new Z,Nt=new Re,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let at=!1;function bt(){return X===null?ot:1}let U=n;function Zt(T,Y){return e.getContext(T,Y)}let Kt,Wt,Tt,ne,Lt,$t,N,R,lt,Ct,tt,dt,G,V,W,ct,Mt,D,et,O,j,gt,wt;try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ol}`),e.addEventListener("webglcontextlost",Dt,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),U===null){const Y="webgl2";if(U=Zt(Y,T),U===null)throw Zt(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(T){throw e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),_e("WebGLRenderer: "+T.message),T}function Gt(){Kt=new Xm(U),Kt.init(),j=new Dx(U,Kt),Wt=new Nm(U,Kt,t,j),Tt=new Px(U,Kt),Wt.reversedDepthBuffer&&p&&Tt.buffers.depth.setReversed(!0),C=U.createFramebuffer(),B=U.createFramebuffer(),z=U.createFramebuffer(),ne=new Km(U),Lt=new gx,$t=new Lx(U,Kt,Tt,Lt,Wt,j,ne),N=new Wm(b),R=new qd(U),gt=new Dm(U,R),lt=new qm(U,R,ne,gt),Ct=new Jm(U,lt,R,gt,ne),D=new Zm(U,Wt,$t),W=new Um(Lt),tt=new mx(b,N,Kt,Wt,gt,W),dt=new Bx(b,Lt),G=new _x,V=new wx(Kt),Mt=new Lm(b,N,Tt,Ct,g,c),ct=new Cx(b,Ct,Wt),wt=new zx(U,ne,Wt,Tt),et=new Im(U,Kt,ne),O=new Ym(U,Kt,ne),ne.programs=tt.programs,b.capabilities=Wt,b.extensions=Kt,b.properties=Lt,b.renderLists=G,b.shadowMap=ct,b.state=Tt,b.info=ne}v!==_n&&(I=new Qm(v,e.width,e.height,a,s,r));const pt=new Fx(b,U);this.xr=pt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const T=Kt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Kt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(T){T===void 0||T===ot||(ot=T,this.setSize(At,Q,!1))},this.getSize=function(T){return T.set(At,Q)},this.setSize=function(T,Y,st=!0){if(pt.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}At=T,Q=Y,e.width=Math.floor(T*ot),e.height=Math.floor(Y*ot),st===!0&&(e.style.width=T+"px",e.style.height=Y+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,Y)},this.getDrawingBufferSize=function(T){return T.set(At*ot,Q*ot).floor()},this.setDrawingBufferSize=function(T,Y,st){At=T,Q=Y,ot=st,e.width=Math.floor(T*st),e.height=Math.floor(Y*st),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,Y)},this.setEffects=function(T){if(v===_n){_e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let Y=0;Y<T.length;Y++)if(T[Y].isOutputPass===!0){se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ht)},this.getViewport=function(T){return T.copy(q)},this.setViewport=function(T,Y,st,rt){T.isVector4?q.set(T.x,T.y,T.z,T.w):q.set(T,Y,st,rt),Tt.viewport(ht.copy(q).multiplyScalar(bt()).round())},this.getScissor=function(T){return T.copy($)},this.setScissor=function(T,Y,st,rt){T.isVector4?$.set(T.x,T.y,T.z,T.w):$.set(T,Y,st,rt),Tt.scissor(_t.copy($).multiplyScalar(bt()).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(T){Tt.setScissorTest(vt=T)},this.setOpaqueSort=function(T){K=T},this.setTransparentSort=function(T){xt=T},this.getClearColor=function(T){return T.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(T=!0,Y=!0,st=!0){let rt=0;if(T){let ut=!1;if(X!==null){const Vt=X.texture.format;ut=m.has(Vt)}if(ut){const Vt=X.texture.type,It=h.has(Vt),Ut=Mt.getClearColor(),zt=Mt.getClearAlpha(),Xt=Ut.r,jt=Ut.g,le=Ut.b;It?(_[0]=Xt,_[1]=jt,_[2]=le,_[3]=zt,U.clearBufferuiv(U.COLOR,0,_)):(y[0]=Xt,y[1]=jt,y[2]=le,y[3]=zt,U.clearBufferiv(U.COLOR,0,y))}else rt|=U.COLOR_BUFFER_BIT}Y&&(rt|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(rt|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),rt!==0&&U.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),F=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),I!==null&&I.dispose(),Mt.dispose(),G.dispose(),V.dispose(),$t.dispose(),Lt.dispose(),N.dispose(),Ct.dispose(),lt.dispose(),gt.dispose(),wt.dispose(),tt.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",$e),pt.removeEventListener("sessionend",Pe),Ie.stop()};function Dt(T){T.preventDefault(),ho("WebGLRenderer: Context Lost."),L=!0}function Ht(){ho("WebGLRenderer: Context Restored."),L=!1;const T=ne.autoReset,Y=ct.enabled,st=ct.autoUpdate,rt=ct.needsUpdate,ut=ct.type;Gt(),ne.autoReset=T,ct.enabled=Y,ct.autoUpdate=st,ct.needsUpdate=rt,ct.type=ut}function Pt(T){_e("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Yt(T){const Y=T.target;Y.removeEventListener("dispose",Yt),re(Y)}function re(T){Se(T),Lt.remove(T)}function Se(T){const Y=Lt.get(T).programs;Y!==void 0&&(Y.forEach(function(st){tt.releaseProgram(st)}),(T.isShaderMaterial||T.isNodeMaterial)&&tt.releaseShaderCache(T))}this.renderBufferDirect=function(T,Y,st,rt,ut,Vt){Y===null&&(Y=yt);const It=ut.isMesh&&ut.matrixWorld.determinantAffine()<0,Ut=dr(T,Y,st,rt,ut);Tt.setMaterial(rt,It);let zt=st.index,Xt=1;if(rt.wireframe===!0){if(zt=lt.getWireframeAttribute(st),zt===void 0)return;Xt=2}const jt=st.drawRange,le=st.attributes.position;let ee=jt.start*Xt,he=(jt.start+jt.count)*Xt;Vt!==null&&(ee=Math.max(ee,Vt.start*Xt),he=Math.min(he,(Vt.start+Vt.count)*Xt)),zt!==null?(ee=Math.max(ee,0),he=Math.min(he,zt.count)):le!=null&&(ee=Math.max(ee,0),he=Math.min(he,le.count));const Ne=he-ee;if(Ne<0||Ne===1/0)return;gt.setup(ut,rt,Ut,st,zt);let Te,be=et;if(zt!==null&&(Te=R.get(zt),be=O,be.setIndex(Te)),ut.isMesh)rt.wireframe===!0?(Tt.setLineWidth(rt.wireframeLinewidth*bt()),be.setMode(U.LINES)):be.setMode(U.TRIANGLES);else if(ut.isLine){let je=rt.linewidth;je===void 0&&(je=1),Tt.setLineWidth(je*bt()),ut.isLineSegments?be.setMode(U.LINES):ut.isLineLoop?be.setMode(U.LINE_LOOP):be.setMode(U.LINE_STRIP)}else ut.isPoints?be.setMode(U.POINTS):ut.isSprite&&be.setMode(U.TRIANGLES);if(ut.isBatchedMesh)if(Kt.get("WEBGL_multi_draw"))be.renderMultiDraw(ut._multiDrawStarts,ut._multiDrawCounts,ut._multiDrawCount);else{const je=ut._multiDrawStarts,te=ut._multiDrawCounts,rn=ut._multiDrawCount,Me=zt?R.get(zt).bytesPerElement:1,yi=Lt.get(rt).currentProgram.getUniforms();for(let tn=0;tn<rn;tn++)yi.setValue(U,"_gl_DrawID",tn),be.render(je[tn]/Me,te[tn])}else if(ut.isInstancedMesh)be.renderInstances(ee,Ne,ut.count);else if(st.isInstancedBufferGeometry){const je=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,te=Math.min(st.instanceCount,je);be.renderInstances(ee,Ne,te)}else be.render(ee,Ne)};function Qt(T,Y,st,rt){F!==null&&T.isNodeMaterial&&F.setObject(rt,T),it===!0&&W.setState(T,st,!1),T.transparent===!0&&T.side===Ln&&T.forceSinglePass===!1?(T.side=un,T.needsUpdate=!0,fi(T,Y,rt),T.side=Ni,T.needsUpdate=!0,fi(T,Y,rt),T.side=Ln):fi(T,Y,rt)}this.compile=function(T,Y,st=null){st===null&&(st=T),F!==null&&F.renderStart(T,Y,st),S=V.get(st),S.init(Y),E.push(S),st.traverseVisible(function(ut){ut.isLight&&ut.layers.test(Y.layers)&&(S.pushLight(ut),ut.castShadow&&S.pushShadow(ut))}),T!==st&&T.traverseVisible(function(ut){ut.isLight&&ut.layers.test(Y.layers)&&(S.pushLight(ut),ut.castShadow&&S.pushShadow(ut))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),Bt=this.localClippingEnabled,it=W.init(this.clippingPlanes,Bt),it===!0&&W.setGlobalState(this.clippingPlanes,Y),F!==null&&ct.render(S.state.shadowsArray,st,Y);const rt=new Set;return T.traverse(function(ut){if(!(ut.isMesh||ut.isPoints||ut.isLine||ut.isSprite))return;const Vt=ut.material;if(Vt)if(Array.isArray(Vt))for(let It=0;It<Vt.length;It++){const Ut=Vt[It];Qt(Ut,st,Y,ut),rt.add(Ut)}else Qt(Vt,st,Y,ut),rt.add(Vt)}),S=E.pop(),F!==null&&F.renderEnd(),rt},this.compileAsync=function(T,Y,st=null){const rt=this.compile(T,Y,st);return new Promise(ut=>{function Vt(){if(rt.forEach(function(It){const zt=Lt.get(It).currentProgram;(zt===void 0||zt.isReady())&&rt.delete(It)}),rt.size===0){ut(T);return}setTimeout(Vt,10)}Kt.get("KHR_parallel_shader_compile")!==null?Vt():setTimeout(Vt,10)})};let ze=null;function Je(T){ze&&ze(T)}function $e(){Ie.stop()}function Pe(){Ie.start()}const Ie=new jf;Ie.setAnimationLoop(Je),typeof self<"u"&&Ie.setContext(self),this.setAnimationLoop=function(T){ze=T,pt.setAnimationLoop(T),T===null?Ie.stop():Ie.start()},pt.addEventListener("sessionstart",$e),pt.addEventListener("sessionend",Pe),this.render=function(T,Y){if(Y!==void 0&&Y.isCamera!==!0){_e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(T,Y);const st=pt.enabled===!0&&pt.isPresenting===!0,rt=I!==null&&(X===null||st)&&I.begin(b,X);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(Y),Y=pt.getCamera()),T.isScene===!0&&T.onBeforeRender(b,T,Y,X),S=V.get(T,E.length),S.init(Y),S.state.textureUnits=$t.getTextureUnits(),E.push(S),Et.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?Rt.setFromArrayCamera(Y):St.setFromProjectionMatrix(Et,Dn,Y.reversedDepth),Bt=this.localClippingEnabled,it=W.init(this.clippingPlanes,Bt),w=G.get(T,x.length),w.init(),x.push(w),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){const It=b.xr.getDepthSensingMesh();It!==null&&We(It,Y,-1/0,b.sortObjects)}We(T,Y,0,b.sortObjects),w.finish(),F!==null&&F.updateLights(S.state.lightsArray),b.sortObjects===!0&&w.sort(K,xt),at=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,at&&Mt.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),it===!0&&W.beginShadows();const ut=S.state.shadowsArray;if(ct.render(ut,T,Y),it===!0&&W.endShadows(),(rt&&I.hasRenderPass())===!1){const It=w.opaque,Ut=w.transmissive;if(S.setupLights(),Y.isArrayCamera){const zt=Y.cameras;if(Ut.length>0)for(let Xt=0,jt=zt.length;Xt<jt;Xt++){const le=zt[Xt];Sn(It,Ut,T,le)}at&&Mt.render(T);for(let Xt=0,jt=zt.length;Xt<jt;Xt++){const le=zt[Xt];Qe(w,T,le,le.viewport)}}else Ut.length>0&&Sn(It,Ut,T,Y),at&&Mt.render(T),Qe(w,T,Y)}X!==null&&H===0&&($t.updateMultisampleRenderTarget(X),$t.updateRenderTargetMipmap(X)),rt&&I.end(b),T.isScene===!0&&T.onAfterRender(b,T,Y),gt.resetDefaultState(),P=-1,J=null,E.pop(),E.length>0?(S=E[E.length-1],$t.setTextureUnits(S.state.textureUnits),it===!0&&W.setGlobalState(b.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,F!==null&&F.renderEnd()};function We(T,Y,st,rt){if(T.visible===!1)return;if(T.layers.test(Y.layers)){if(T.isGroup)st=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(Y);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){const It=Y.isArrayCamera?Rt:St;if(!T.frustumCulled||T.intersectsFrustum(It)){rt&&Nt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Et);const Ut=Ct.update(T),zt=T.material;zt.visible&&w.push(T,Ut,zt,st,Nt.z,null,Y)}}else if(T.isMesh||T.isLine||T.isPoints){const It=Y.isArrayCamera?Rt:St;if(!T.frustumCulled||T.intersectsFrustum(It)){const Ut=Ct.update(T),zt=T.material;if(rt&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Nt.copy(T.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Nt.copy(Ut.boundingSphere.center)),Nt.applyMatrix4(T.matrixWorld).applyMatrix4(Et)),Array.isArray(zt)){const Xt=Ut.groups;for(let jt=0,le=Xt.length;jt<le;jt++){const ee=Xt[jt],he=zt[ee.materialIndex];he&&he.visible&&w.push(T,Ut,he,st,Nt.z,ee,Y)}}else zt.visible&&w.push(T,Ut,zt,st,Nt.z,null,Y)}}}const Vt=T.children;for(let It=0,Ut=Vt.length;It<Ut;It++)We(Vt[It],Y,st,rt)}function Qe(T,Y,st,rt){const{opaque:ut,transmissive:Vt,transparent:It}=T;S.setupLightsView(st),it===!0&&W.setGlobalState(b.clippingPlanes,st),rt&&Tt.viewport(ht.copy(rt)),ut.length>0&&dn(ut,Y,st),Vt.length>0&&dn(Vt,Y,st),It.length>0&&dn(It,Y,st),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function Sn(T,Y,st,rt){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[rt.id]===void 0){const ee=Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[rt.id]=new Nn(1,1,{generateMipmaps:!0,type:ee?qn:_n,minFilter:ps,samples:Math.max(4,Wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}const Vt=S.state.transmissionRenderTarget[rt.id],It=rt.viewport||ht;Vt.setSize(It.z*b.transmissionResolutionScale,It.w*b.transmissionResolutionScale);const Ut=b.getRenderTarget(),zt=b.getActiveCubeFace(),Xt=b.getActiveMipmapLevel();b.setRenderTarget(Vt),b.getClearColor(nt),ft=b.getClearAlpha(),ft<1&&b.setClearColor(16777215,.5),b.clear(),at&&Mt.render(st);const jt=b.toneMapping;b.toneMapping=ii;const le=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),S.setupLightsView(rt),it===!0&&W.setGlobalState(b.clippingPlanes,rt),dn(T,st,rt),$t.updateMultisampleRenderTarget(Vt),$t.updateRenderTargetMipmap(Vt),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let he=0,Ne=Y.length;he<Ne;he++){const Te=Y[he],{object:be,geometry:je,material:te,group:rn}=Te;if(te.side===Ln&&be.layers.test(rt.layers)){const Me=te.side;te.side=un,te.needsUpdate=!0,ci(be,st,rt,je,te,rn),te.side=Me,te.needsUpdate=!0,ee=!0}}ee===!0&&($t.updateMultisampleRenderTarget(Vt),$t.updateRenderTargetMipmap(Vt))}b.setRenderTarget(Ut,zt,Xt),b.setClearColor(nt,ft),le!==void 0&&(rt.viewport=le),b.toneMapping=jt}function dn(T,Y,st){const rt=Y.isScene===!0?Y.overrideMaterial:null;for(let ut=0,Vt=T.length;ut<Vt;ut++){const It=T[ut],{object:Ut,geometry:zt,group:Xt}=It;let jt=It.material;jt.allowOverride===!0&&rt!==null&&(jt=rt),Ut.layers.test(st.layers)&&ci(Ut,Y,st,zt,jt,Xt)}}function ci(T,Y,st,rt,ut,Vt){F!==null&&ut.isNodeMaterial&&F.setObject(T,ut),T.onBeforeRender(b,Y,st,rt,ut,Vt),T.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),ut.onBeforeRender(b,Y,st,rt,T,Vt),ut.transparent===!0&&ut.side===Ln&&ut.forceSinglePass===!1?(ut.side=un,ut.needsUpdate=!0,b.renderBufferDirect(st,Y,rt,ut,T,Vt),ut.side=Ni,ut.needsUpdate=!0,b.renderBufferDirect(st,Y,rt,ut,T,Vt),ut.side=Ln):b.renderBufferDirect(st,Y,rt,ut,T,Vt),T.onAfterRender(b,Y,st,rt,ut,Vt)}function ue(T){let Y=0;for(const st of T)st.texture!==null&&Y++;return Y}function fi(T,Y,st){Y.isScene!==!0&&(Y=yt);const rt=Lt.get(T),ut=S.state.lights,Vt=S.state.shadowsArray,It=ut.state.version,Ut=tt.getParameters(T,ut.state,Vt,Y,st,S.state.lightProbeGridArray),zt=tt.getProgramCacheKey(Ut);let Xt=rt.programs;rt.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?Y.environment:null,rt.fog=Y.fog;const jt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;rt.envMap=N.get(T.envMap||rt.environment,jt),rt.envMapRotation=rt.environment!==null&&T.envMap===null?Y.environmentRotation:T.envMapRotation,Xt===void 0&&(T.addEventListener("dispose",Yt),Xt=new Map,rt.programs=Xt,rt.programVariants=new Map);let le=Xt.get(zt);if(le!==void 0){if(rt.currentProgram===le&&rt.lightsStateVersion===It)return Cs(T,Ut),le}else Ut.uniforms=tt.getUniforms(T),F!==null&&T.isNodeMaterial&&F.build(T,st,Ut),T.onBeforeCompile(Ut,b),le=tt.acquireProgram(Ut,zt),Xt.set(zt,le),rt.uniforms=Ut.uniforms;const ee=rt.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ee.clippingPlanes=W.uniform),Cs(T,Ut),rt.needsLights=Ot(T),rt.lightsStateVersion=It,rt.needsLights&&(ee.ambientLightColor.value=ut.state.ambient,ee.sunLights.value=ut.state.sun,ee.sunLightShadows.value=ut.state.sunShadow,ee.directionalLights.value=ut.state.directional,ee.directionalLightShadows.value=ut.state.directionalShadow,ee.spotLights.value=ut.state.spot,ee.spotLightShadows.value=ut.state.spotShadow,ee.rectAreaLights.value=ut.state.rectArea,ee.ltc_1.value=ut.state.rectAreaLTC1,ee.ltc_2.value=ut.state.rectAreaLTC2,ee.pointLights.value=ut.state.point,ee.pointLightShadows.value=ut.state.pointShadow,ee.hemisphereLights.value=ut.state.hemi,ee.sunShadowMatrix.value=ut.state.sunShadowMatrix,ee.sunShadowCascade.value=ut.state.sunShadowCascade,ee.directionalShadowMatrix.value=ut.state.directionalShadowMatrix,ee.spotLightMatrix.value=ut.state.spotLightMatrix,ee.spotLightMap.value=ut.state.spotLightMap,ee.pointShadowMatrix.value=ut.state.pointShadowMatrix),rt.numLightProbeGrids=ue(S.state.lightProbeGridArray),rt.currentProgram=le,rt.uniformsList=null,le}function Si(T,Y,st,rt,ut){const Vt=Lt.get(T),It=Vt.currentProgram.id+","+rt+","+ut;let Ut=Vt.programVariants.get(It);return Ut===void 0?(Ut=fi(T,Y,st),Vt.programVariants.set(It,Ut)):(Vt.currentProgram=Ut,Vt.uniformsList=null,Vt.outputColorSpace=rt,Vt.toneMapping=ut),Ut}function Rs(T){if(T.uniformsList===null){const Y=T.currentProgram.getUniforms();T.uniformsList=io.seqWithValue(Y.seq,T.uniforms)}return T.uniformsList}function Cs(T,Y){const st=Lt.get(T);st.outputColorSpace=Y.outputColorSpace,st.batching=Y.batching,st.batchingColor=Y.batchingColor,st.instancing=Y.instancing,st.instancingColor=Y.instancingColor,st.instancingMorph=Y.instancingMorph,st.skinning=Y.skinning,st.morphTargets=Y.morphTargets,st.morphNormals=Y.morphNormals,st.morphColors=Y.morphColors,st.morphTargetsCount=Y.morphTargetsCount,st.numClippingPlanes=Y.numClippingPlanes,st.numIntersection=Y.numClipIntersection,st.vertexAlphas=Y.vertexAlphas,st.vertexTangents=Y.vertexTangents,st.toneMapping=Y.toneMapping}function dr(T,Y,st,rt,ut){Y.isScene!==!0&&(Y=yt),$t.resetTextureUnits();const Vt=Y.fog,It=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial?Y.environment:null,Ut=X===null?b.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:ge.workingColorSpace,zt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial&&!rt.envMap||rt.isMeshPhongMaterial&&!rt.envMap,Xt=N.get(rt.envMap||It,zt),jt=rt.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,le=!!st.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),ee=!!st.morphAttributes.position,he=!!st.morphAttributes.normal,Ne=!!st.morphAttributes.color;let Te=ii;rt.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Te=b.toneMapping);const be=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,je=be!==void 0?be.length:0,te=Lt.get(rt),rn=S.state.lights;if(it===!0&&(Bt===!0||T!==J)){const Ae=T===J&&rt.id===P;W.setState(rt,T,Ae)}let Me=!1,yi=!1;rt.version===te.__version?te.needsLights&&te.lightsStateVersion!==rn.state.version||ut.isBatchedMesh&&te.batching===!1||!ut.isBatchedMesh&&te.batching===!0||ut.isBatchedMesh&&te.batchingColor===!0&&ut._colorsTexture===null||ut.isBatchedMesh&&te.batchingColor===!1&&ut._colorsTexture!==null||ut.isInstancedMesh&&te.instancing===!1||!ut.isInstancedMesh&&te.instancing===!0||ut.isSkinnedMesh&&te.skinning===!1||!ut.isSkinnedMesh&&te.skinning===!0||ut.isInstancedMesh&&te.instancingColor===!0&&ut.instanceColor===null||ut.isInstancedMesh&&te.instancingColor===!1&&ut.instanceColor!==null||ut.isInstancedMesh&&te.instancingMorph===!0&&ut.morphTexture===null||ut.isInstancedMesh&&te.instancingMorph===!1&&ut.morphTexture!==null||te.envMap!==Xt||rt.fog===!0&&te.fog!==Vt||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==W.numPlanes||te.numIntersection!==W.numIntersection)||te.vertexAlphas!==jt||te.vertexTangents!==le||te.morphTargets!==ee||te.morphNormals!==he||te.morphColors!==Ne||te.morphTargetsCount!==je||te.numLightProbeGrids!==ue(S.state.lightProbeGridArray)?Me=!0:(te.outputColorSpace!==Ut||te.toneMapping!==Te)&&(yi=!0):(Me=!0,te.__version=rt.version);let tn=te.currentProgram;(Me===!0||yi===!0)&&(tn=yi===!0?Si(rt,Y,ut,Ut,Te):fi(rt,Y,ut),F&&rt.isNodeMaterial&&F.onUpdateProgram(rt,tn,te));let mr=!1,ui=!1,bi=!1;const xe=tn.getUniforms(),Xe=te.uniforms;if(Tt.useProgram(tn.program)&&(mr=!0,ui=!0,bi=!0),rt.id!==P&&(P=rt.id,ui=!0),mr||J!==T){Tt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),xe.setValue(U,"projectionMatrix",T.projectionMatrix),xe.setValue(U,"viewMatrix",T.matrixWorldInverse);const ke=xe.map.cameraPosition;ke!==void 0&&ke.setValue(U,Ft.setFromMatrixPosition(T.matrixWorld)),Wt.logarithmicDepthBuffer&&xe.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&xe.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),J!==T&&(J=T,ui=!0,bi=!0)}if(te.needsLights&&(rn.state.sunShadowMap.length>0&&xe.setValue(U,"sunShadowMap",rn.state.sunShadowMap,$t),rn.state.directionalShadowMap.length>0&&xe.setValue(U,"directionalShadowMap",rn.state.directionalShadowMap,$t),rn.state.spotShadowMap.length>0&&xe.setValue(U,"spotShadowMap",rn.state.spotShadowMap,$t),rn.state.pointShadowMap.length>0&&xe.setValue(U,"pointShadowMap",rn.state.pointShadowMap,$t)),ut.isSkinnedMesh){xe.setOptional(U,ut,"bindMatrix"),xe.setOptional(U,ut,"bindMatrixInverse");const Ae=ut.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),xe.setValue(U,"boneTexture",Ae.boneTexture,$t))}ut.isBatchedMesh&&(xe.setOptional(U,ut,"batchingTexture"),xe.setValue(U,"batchingTexture",ut._matricesTexture,$t),xe.setOptional(U,ut,"batchingIdTexture"),xe.setValue(U,"batchingIdTexture",ut._indirectTexture,$t),xe.setOptional(U,ut,"batchingColorTexture"),ut._colorsTexture!==null&&xe.setValue(U,"batchingColorTexture",ut._colorsTexture,$t));const En=st.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&D.update(ut,st,tn),(ui||te.receiveShadow!==ut.receiveShadow)&&(te.receiveShadow=ut.receiveShadow,xe.setValue(U,"receiveShadow",ut.receiveShadow)),(rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial)&&rt.envMap===null&&Y.environment!==null&&(Xe.envMapIntensity.value=Y.environmentIntensity),Xe.dfgLUT!==void 0&&(Xe.dfgLUT.value=Gx()),ui){if(xe.setValue(U,"toneMappingExposure",b.toneMappingExposure),te.needsLights&&pr(Xe,bi),Vt&&rt.fog===!0&&dt.refreshFogUniforms(Xe,Vt),dt.refreshMaterialUniforms(Xe,rt,ot,Q,S.state.transmissionRenderTarget[T.id]),te.needsLights&&te.numLightProbeGrids>0){const Ae=M;let ke=0;for(const On of S.state.lightProbeGridArray)On.texture!==null&&(Ae.textures[ke]=On.texture,Ae.min[ke]=On.boundingBox.min,Ae.max[ke]=On.boundingBox.max,Ae.resolution[ke]=On.resolution,Ae.intensity[ke]=On.intensity,ke++);for(const On in Ae)Ae[On].length=ke;Xe.probesSH.value=Ae.textures,Xe.probesMin.value=Ae.min,Xe.probesMax.value=Ae.max,Xe.probesResolution.value=Ae.resolution,Xe.probesIntensity.value=Ae.intensity}io.upload(U,Rs(te),Xe,$t)}if(rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(io.upload(U,Rs(te),Xe,$t),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&xe.setValue(U,"center",ut.center),xe.setValue(U,"modelViewMatrix",ut.modelViewMatrix),xe.setValue(U,"normalMatrix",ut.normalMatrix),xe.setValue(U,"modelMatrix",ut.matrixWorld),rt.uniformsGroups!==void 0){const Ae=rt.uniformsGroups;for(let ke=0,On=Ae.length;ke<On;ke++){const zl=Ae[ke];wt.update(zl,tn),wt.bind(zl,tn)}}return tn}function pr(T,Y){T.ambientLightColor.needsUpdate=Y,T.sunLights.needsUpdate=Y,T.sunLightShadows.needsUpdate=Y,T.directionalLights.needsUpdate=Y,T.directionalLightShadows.needsUpdate=Y,T.pointLights.needsUpdate=Y,T.pointLightShadows.needsUpdate=Y,T.spotLights.needsUpdate=Y,T.spotLightShadows.needsUpdate=Y,T.rectAreaLights.needsUpdate=Y,T.hemisphereLights.needsUpdate=Y}function Ot(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(T,Y,st){const rt=Lt.get(T);rt.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),Lt.get(T.texture).__webglTexture=Y,Lt.get(T.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:st,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,Y){const st=Lt.get(T);st.__webglFramebuffer=Y,st.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(T,Y=0,st=0){X=T,k=Y,H=st;let rt=null,ut=!1,Vt=!1;if(T){const Ut=Lt.get(T);if(Ut.__useDefaultFramebuffer!==void 0){Tt.bindFramebuffer(U.FRAMEBUFFER,Ut.__webglFramebuffer),ht.copy(T.viewport),_t.copy(T.scissor),mt=T.scissorTest,Tt.viewport(ht),Tt.scissor(_t),Tt.setScissorTest(mt),P=-1;return}else if(Ut.__webglFramebuffer===void 0)$t.setupRenderTarget(T);else if(Ut.__hasExternalTextures)$t.rebindTextures(T,Lt.get(T.texture).__webglTexture,Lt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const jt=T.depthTexture;if(Ut.__boundDepthTexture!==jt){if(jt!==null&&Lt.has(jt)&&(T.width!==jt.image.width||T.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(T)}}const zt=T.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Vt=!0);const Xt=Lt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Xt[Y])?rt=Xt[Y][st]:rt=Xt[Y],ut=!0):T.samples>0&&$t.useMultisampledRTT(T)===!1?rt=Lt.get(T).__webglMultisampledFramebuffer:Array.isArray(Xt)?rt=Xt[st]:rt=Xt,ht.copy(T.viewport),_t.copy(T.scissor),mt=T.scissorTest}else ht.copy(q).multiplyScalar(ot).round(),_t.copy($).multiplyScalar(ot).round(),mt=vt;if(st!==0&&(rt=C),Tt.bindFramebuffer(U.FRAMEBUFFER,rt)&&Tt.drawBuffers(T,rt),Tt.viewport(ht),Tt.scissor(_t),Tt.setScissorTest(mt),ut){const Ut=Lt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ut.__webglTexture,st)}else if(Vt){const Ut=Y;for(let zt=0;zt<T.textures.length;zt++){const Xt=Lt.get(T.textures[zt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+zt,Xt.__webglTexture,st,Ut)}}else if(T!==null&&st!==0){const Ut=Lt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ut.__webglTexture,st)}P=-1};function kt(T){const Y=Lt.get(T);return(Y.__readFormat!==T.format||Y.__readType!==T.type)&&(Y.__readFormat=T.format,Y.__readType=T.type,Y.__formatReadable=Wt.textureFormatReadable(T.format),Y.__typeReadable=Wt.textureTypeReadable(T.type)),Y}this.readRenderTargetPixels=function(T,Y,st,rt,ut,Vt,It,Ut=0){if(!(T&&T.isWebGLRenderTarget)){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=Lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&It!==void 0&&(zt=zt[It]),Array.isArray(zt)&&(zt=zt[0]),zt){const Xt=Tt.getBoundFramebuffer(U.READ_FRAMEBUFFER);Tt.bindFramebuffer(U.READ_FRAMEBUFFER,zt);try{const jt=T.textures[Ut],le=jt.format,ee=jt.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ut);const he=kt(jt);if(he.__formatReadable===!1){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(he.__typeReadable===!1){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=T.width-rt&&st>=0&&st<=T.height-ut&&U.readPixels(Y,st,rt,ut,j.convert(le),j.convert(ee),Vt)}finally{Tt.bindFramebuffer(U.READ_FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(T,Y,st,rt,ut,Vt,It,Ut=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=Lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&It!==void 0&&(zt=zt[It]),Array.isArray(zt)&&(zt=zt[0]),zt)if(Y>=0&&Y<=T.width-rt&&st>=0&&st<=T.height-ut){const Xt=Tt.getBoundFramebuffer(U.READ_FRAMEBUFFER);Tt.bindFramebuffer(U.READ_FRAMEBUFFER,zt);const jt=T.textures[Ut],le=jt.format,ee=jt.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ut);const he=kt(jt);if(he.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(he.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ne=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ne),U.bufferData(U.PIXEL_PACK_BUFFER,Vt.byteLength,U.STREAM_READ),U.readPixels(Y,st,rt,ut,j.convert(le),j.convert(ee),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),Tt.bindFramebuffer(U.READ_FRAMEBUFFER,Xt);const Te=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Th(U,Te,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ne),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Vt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ne),U.deleteSync(Te),Vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,Y=null,st=0){const rt=Math.pow(2,-st),ut=Math.floor(T.image.width*rt),Vt=Math.floor(T.image.height*rt),It=Y!==null?Y.x:0,Ut=Y!==null?Y.y:0;$t.setTexture2D(T,0),Tt.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,st,0,0,It,Ut,ut,Vt),Tt.unbindTexture()},this.copyTextureToTexture=function(T,Y,st=null,rt=null,ut=0,Vt=0){let It,Ut,zt,Xt,jt,le,ee,he,Ne;const Te=T.isCompressedTexture?T.mipmaps[Vt]:T.image;if(st!==null)It=st.max.x-st.min.x,Ut=st.max.y-st.min.y,zt=st.isBox3?st.max.z-st.min.z:1,Xt=st.min.x,jt=st.min.y,le=st.isBox3?st.min.z:0;else{const xe=Math.pow(2,-ut);It=Math.floor(T.width*xe),Ut=Math.floor(T.height*xe),T.isDataArrayTexture?zt=Te.depth:T.isData3DTexture?zt=Math.floor(Te.depth*xe):zt=1,Xt=0,jt=0,le=0}rt!==null?(ee=rt.x,he=rt.y,Ne=rt.z):(ee=0,he=0,Ne=0);const be=j.convert(Y.format),je=j.convert(Y.type);let te;Y.isData3DTexture?($t.setTexture3D(Y,0),te=U.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?($t.setTexture2DArray(Y,0),te=U.TEXTURE_2D_ARRAY):($t.setTexture2D(Y,0),te=U.TEXTURE_2D),Tt.activeTexture(U.TEXTURE0),Tt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,Y.flipY),Tt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),Tt.pixelStorei(U.UNPACK_ALIGNMENT,Y.unpackAlignment);const rn=Tt.getParameter(U.UNPACK_ROW_LENGTH),Me=Tt.getParameter(U.UNPACK_IMAGE_HEIGHT),yi=Tt.getParameter(U.UNPACK_SKIP_PIXELS),tn=Tt.getParameter(U.UNPACK_SKIP_ROWS),mr=Tt.getParameter(U.UNPACK_SKIP_IMAGES);Tt.pixelStorei(U.UNPACK_ROW_LENGTH,Te.width),Tt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Te.height),Tt.pixelStorei(U.UNPACK_SKIP_PIXELS,Xt),Tt.pixelStorei(U.UNPACK_SKIP_ROWS,jt),Tt.pixelStorei(U.UNPACK_SKIP_IMAGES,le);const ui=T.isDataArrayTexture||T.isData3DTexture,bi=Y.isDataArrayTexture||Y.isData3DTexture;if(T.isDepthTexture){const xe=Lt.get(T),Xe=Lt.get(Y),En=Lt.get(xe.__renderTarget),Ae=Lt.get(Xe.__renderTarget);Tt.bindFramebuffer(U.READ_FRAMEBUFFER,En.__webglFramebuffer),Tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let ke=0;ke<zt;ke++)ui&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lt.get(T).__webglTexture,ut,le+ke),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lt.get(Y).__webglTexture,Vt,Ne+ke)),U.blitFramebuffer(Xt,jt,Xt+It,jt+Ut,ee,he,ee+It,he+Ut,U.DEPTH_BUFFER_BIT,U.NEAREST);Tt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(ut!==0||T.isRenderTargetTexture||Lt.has(T)){const xe=Lt.get(T),Xe=Lt.get(Y);Tt.bindFramebuffer(U.READ_FRAMEBUFFER,B),Tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,z);for(let En=0;En<zt;En++)ui?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,xe.__webglTexture,ut,le+En):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,xe.__webglTexture,ut),bi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xe.__webglTexture,Vt,Ne+En):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Xe.__webglTexture,Vt),ut!==0?U.blitFramebuffer(Xt,jt,Xt+It,jt+Ut,ee,he,ee+It,he+Ut,U.COLOR_BUFFER_BIT,U.NEAREST):bi?U.copyTexSubImage3D(te,Vt,ee,he,Ne+En,Xt,jt,It,Ut):U.copyTexSubImage2D(te,Vt,ee,he,Xt,jt,It,Ut);Tt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else bi?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(te,Vt,ee,he,Ne,It,Ut,zt,be,je,Te.data):Y.isCompressedArrayTexture?U.compressedTexSubImage3D(te,Vt,ee,he,Ne,Te.width,Te.height,zt,be,Te.data):U.texSubImage3D(te,Vt,ee,he,Ne,It,Ut,zt,be,je,Te):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Vt,ee,he,It,Ut,be,je,Te.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Vt,ee,he,Te.width,Te.height,be,Te.data):U.texSubImage2D(U.TEXTURE_2D,Vt,ee,he,It,Ut,be,je,Te);Tt.pixelStorei(U.UNPACK_ROW_LENGTH,rn),Tt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Me),Tt.pixelStorei(U.UNPACK_SKIP_PIXELS,yi),Tt.pixelStorei(U.UNPACK_SKIP_ROWS,tn),Tt.pixelStorei(U.UNPACK_SKIP_IMAGES,mr),Vt===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&U.generateMipmap(te),Tt.unbindTexture()},this.initRenderTarget=function(T){Lt.get(T).__webglFramebuffer===void 0&&$t.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?$t.setTextureCube(T,0):T.isData3DTexture?$t.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?$t.setTexture2DArray(T,0):$t.setTexture2D(T,0),Tt.unbindTexture()},this.resetState=function(){k=0,H=0,X=null,Tt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}}const us=[{name:["天空之城","Sky City"],boss:["风翼狮鹫","Wind griffin"],story:["狮鹫把城里最后一阵风藏在钥匙中。钟声响起，沉睡百年的浮岛终于再次起航。","The griffin hid the last wind inside the key. As the bells ring, the city sails again after a century asleep."],colors:[9549805,8551332,14600089,16768393,15723519],signs:["☀","☾","✦"]},{name:["海底遗迹","Sunken Ruins"],boss:["潮汐水母","Tide medusa"],story:["钥匙是一枚鲸歌音叉。水母点亮珊瑚，失散的鲸群循着歌声找到了回家的路。","The key hums like a whale. The medusa lights the coral, and a lost pod follows the song home."],colors:[342360,1267047,3115401,7208946,16748214],signs:["≈","◇","☾"]},{name:["魔法森林","Enchanted Grove"],boss:["古树鹿灵","Elder stag"],story:["鹿灵用钥匙打开树洞，里面藏着每个离家孩子的笑声。风吹过时，整片森林都笑了。","The stag unlocks a hollow full of laughter left by children who grew up. A breeze sets the whole forest laughing."],colors:[1262142,2380359,5804118,14286733,16753883],signs:["♧","✿","☀"]},{name:["冰雪城堡","Ice Castle"],boss:["霜晶王后","Frost queen"],story:["王后把最后一场春雨冻成了钥匙。你们把它捧暖，城堡的每一扇窗都开出了花。","The queen froze the last spring rain into a key. Warmed in your hands, it makes flowers bloom in every castle window."],colors:[3491457,5732268,10081789,12255231,13347839],signs:["❄","♢","✦"]},{name:["永夜星环","Midnight Halo"],boss:["终焉守护者 · 织夜","Nightweaver"],story:["星匣里是织夜守护的第一场梦：四座小岛第一次点灯。","Inside lies the first dream Nightweaver kept. Four islands light their lamps for the first time."],colors:[2298947,4732014,16760689,7733215,15052287],signs:["☀","☾","✦"]}];function Vx(i,t){if(i===4){const n=Array.from({length:4},(o,a)=>(t+a*(t%2?1:3))%4),s=["羽","珠","种","钥"].map((o,a)=>A(o,["Wind","Tide","Seed","Key"][a]));let r=0;return{view:()=>[A("逆流星轨","Rewind")+" "+r+"/4",A("从右向左触碰信物 ","Tap right to left ")+n.map(o=>s[o]).join(" · "),s],press(o){return r=o===n[3-r]?r+1:0,r===4}}}if(i===1){let n=0,s=0;const r=t%2?4:2;return{view:()=>[A("潮汐池","Tide pools")+" "+n+"/3 · "+s+"/5",A("让右池恰好有 "+r+" 格水。倒水直到满或空。","Leave "+r+" units on the right. Pour until full or empty."),[A("满左","Fill L"),A("满右","Fill R"),"→","←",A("清左","Drain L"),A("清右","Drain R")]],press(o){if(o===0&&(n=3),o===1&&(s=5),o===2){const a=Math.min(n,5-s);n-=a,s+=a}if(o===3){const a=Math.min(s,3-n);s-=a,n+=a}return o===4&&(n=0),o===5&&(s=0),s===r}}}if(i===2){const n=[0,1,2,3],s=["✿","♧","❀","✾"];for(let o=3;o>0;o--){const a=t%(o+1);[n[a],n[o]]=[n[o],n[a]],t=Math.floor(t/2)}let r=0;return{view:()=>[A("花径 ","Bloom ")+r+"/4",A("按花瓣数从少到多授粉，点错重来。","Pollinate from fewest petals to most. Mistakes reset."),n.map((o,a)=>s[a]+" "+(o+3))],press(o){return r=n[o]===r?r+1:0,r===4}}}const e=[1+t%3,t%4,(t+1)%4];return{view:()=>[A("冰轮 ","Ice dials ")+e.map(n=>"↑→↓←"[n]).join("　"),A("全部转向上。转一格，右邻也会转。","Point all arrows up. Each dial turns its right neighbor too."),["1 ↻","2 ↻","3 ↻"]],press(n){for(let s=n;s<Math.min(3,n+2);s++)e[s]=(e[s]+1)%4;return e.every(s=>s===0)}}}function Wx(i,t,e){return(t+[2,0,1,e%2?2:0,[2,0,1][e%3]][i])%3}function Xx(i,t,e,n,s){const[r,o,a,c,l]=us[i].colors,f=new li(1,0),u=new wn(1,1,8),p=new De(1,1,1,8),d=new Ee(1,.07,5,24),g=new Map;function v(h,_,y,M,w,S,x,E=s,I=!1,b=0){const L=e(t,h,_,y,M,w,S,x,E,I);L.rotation.z=b;const F=E.uuid+L.material.uuid;g.has(F)||g.set(F,[]),g.get(F).push(L)}function m(h,_,y,M){v(h,y/2,_,M,y,M,o,p);for(const w of[.5,y-.42,y])v(h,w,_,M*1.16,.18,M*1.16,a,p);v(h,y+M,_,M*1.15,M*2,M*1.15,i===3?c:l,u),v(h,y+M*2+.25,_,.14,.42,.14,c,n,!0);for(let w=0;w<6;w++)v(h+Math.sin(w*1.047)*M*.95,y*.65,_+Math.cos(w*1.047)*M*.95,.14,.75,.14,c,s,!0)}for(let h=0;h<32;h++){const _=h*Math.PI/16,y=19+3*(h%3),M=y*Math.sin(_),w=y*Math.cos(_),S=3+h%6;if(i===4)v(M,S,w,2,2,2,a,d,!0),v(M,S,w,.8,1.65,.8,h%2?c:l,n,!0),v(M,S-4,w,1.15,2,1.15,o,n);else if(i===0)m(M,w,S,1.35),v(M,-1,w,3.6,1.1,2.3,16512767,f),v(M-1.8,-.65,w,1.8,1.5,1.6,16512767,f);else if(i===1){v(M,S/2,w,.72,S,.72,a,p),v(M,S,w,2,.42,2,o);for(let x=-2;x<=2;x++)v(M+x*.46,1.1,w+1.4,.14,2.8-Math.abs(x)*.5,.14,l,p,!1,-x*.32);for(let x=0;x<3;x++)v(M+.44*x,S+x*.8,w,.17,.17,.17,c,f,!0)}else if(i===2){v(M,2,w,.74,5,.74,5452871,p);for(let x=-1;x<=1;x++)v(M+x*1.3,S*.7+1-Math.abs(x),w,2.6,2,2.6,x===0?a:o,f);v(M,2.3,w+1,.32,.52,.32,l,n,!0)}else m(M,w,S+2,1.9),v(M,0,w,3.7,2,3.7,15268607,f)}for(let h=0;h<36;h++){const _=h%6*4-12,y=Math.floor(h/6)*4-12;if(i===0)v(_,2.1,y,.48,.08,.48,c,p),h%3===0&&v(_,2.47,y,.56,.56,.56,c,d,!0);else if(i===1){for(let M=-1;M<=1;M++)v(_+M*.2,1.96,y,.065,.86-Math.abs(M)*.18,.065,l,p,!1,-M*.58);v(_,2.52,y,.085,.085,.085,c,f,!0)}else if(i===2){v(_,1.78,y,.68,.37,.68,a,f),v(_,2.08,y,.26,.26,.26,l,f,!0);for(let M=0;M<3;M++)v(_+.3+M*.34,.17,y+.46,.16,.22,.16,M%2?c:l,f)}else for(let M=-1;M<=1;M++)v(_+.24*M,1.94,y,.24,1.65-Math.abs(M)*.7,.24,M?l:c,u,!1,-M*.36)}for(let h=-10;h<=10;h+=4)for(let _=-10;_<=10;_+=4){const y=(_+h)%8===0?1:-1,M=_+y*1.4,w=h-1.38;if(i===0){for(let S=0;S<3;S++)v(M+S*.22,.3+S*.16,w,.34,.17,.32,16773091,f);v(M,.83,w,.29,.29,.29,c,d,!0)}else if(i===1){for(let S=0;S<4;S++)v(M+.18*Math.cos(S*3),.33+S*.34,w,.1,.1,.1,c,d,!0);for(let S=-1;S<=1;S++)v(M+S*.17,.25,w+.22,.08,.54,.08,l,p,!1,-S*.44)}else if(i===2){v(M,.38,w,.13,.83,.13,16766622,p),v(M,.79,w,.45,.28,.45,l,f);for(let S=-1;S<=1;S++)v(M+S*.19,.99-Math.abs(S)*.055,w,.056,.056,.056,c,f,!0)}else for(let S=-1;S<=1;S++)v(M+S*.2,.52,w,.16,.78-Math.abs(S)*.25,.16,S?l:c,n,!1,-S*.43)}for(const h of g.values()){const _=new xs(h[0].geometry,h[0].material,h.length);h.forEach((y,M)=>{y.updateMatrix(),_.setMatrixAt(M,y.matrix),t.remove(y)}),t.add(_)}}function qx(i,t,e,n){const[,s,r,o,a]=us[i].colors,c=new li(1,1),l=(f,u,p,d,g,v,m,h=c,_=0)=>{const y=e(t,f,u,p,d,g,v,m,h,m===o);y.rotation.z=_};l(0,1.62,0,.79,i===1?.55:.97,.74,i===1?a:s);for(const f of[-1,1])if(l(.32*f,1.72,.68,.105,.17,.085,o,n),i===4){l(f*.95,1.85,-.2,1,1.7,1,r,new Ee(1,.05,5,28),-f*.48);for(let u=0;u<4;u++)l(f*(1+u*.34),2.7-u*.44,-.2,.24,.55,.24,u%2?o:a,n,-f*.8)}else if(i===0){l(0,1.42,.85,.23,.26,.36,r,n);for(let u=0;u<5;u++)l(f*(.85+u*.21),1.7+u*.12,0,.24,.95-u*.08,.14,u%2?o:a,n,-f*.6)}else if(i===1)for(let u=0;u<4;u++)l(f*(.11+u*.18),.88,0,.055,.63+u*.025,.055,u%2?o:r,c,f*.16);else if(i===2){l(f*.65,2.65,0,.085,.84,.095,r,c,-f*.44);for(let u=0;u<3;u++)l(f*(.76+u*.23),2.54+u*.3,0,.065,.36,.065,o,n,-f*.72)}else{l(f*.6,1.12,0,.47,.98,.47,r,n,f*.55);for(let u=0;u<3;u++)l(f*u*.22,2.55,0,.16,.64-u*.1,.16,o,n,-f*u*.25)}}function ys(i,t,e,n,s){let r=7;for(const _ of i)r=r*31+_.charCodeAt(0)>>>0;const o=new Le;t.add(o);const a=new ie().setHSL(r%360/360,.83,.73),c=s.form;c&&a.lerp(new ie(c.color),.72);const l=s.skin;l&&a.setHex({eclipse:12747263,aegis:16760180,plume0:10481663,plume1:16755928,plume2:5832676,plume3:16759396,rose:16749254,aqua:6220543,star:11901439}[l]);const f=new hn({color:a,emissive:a,emissiveIntensity:.47,roughness:.18}),u=new we({color:16770471}),p=new we({color:1188675}),d=new Ge(1,14,10);function g(_,y,M,w,S,x,E,I=d){const b=new ae(I,_);return b.position.set(y,M,w),b.scale.set(S,x,E),o.add(b),b}if(s.ascended||l==="eclipse"){const _=new pe;for(let y=0;y<7;y++){const M=(y-3)*.38;g(y%2?u:f,.29*Math.sin(M),.32*Math.cos(M),-.08,.026,.069,.026,_).rotation.z=-M}if(s.ascended)for(const y of[-1,1])g(f,y*.27,.08,-.08,.054,.21,.06,_).rotation.z=-y*.83}if(i==="织夜"){const _=new Ee(.19,.009,5,24);for(const y of[-1,1])g(u,0,.06,-.085,1,1.45,1,_).rotation.z=.65*y;g(f,0,.31,0,.034,.062,.034,new pe)}g(f,0,0,0,.155,.142,.14);const v=[];for(const _ of[-1,1])g(p,_*.054,0,.13,.013,.023,.012),v.push(g(u,_*.182,.035,-.022,.111,.035,.046)),/狐|猫|兔|狗|鹿/.test(i)&&(g(f,_*.095,.128,0,.062,/兔/.test(i)?.225:.124,.055,new wn(1,1,6)).rotation.z=-_*.24);g(u,0,.238,0,1,1,1,new Ee(.12,.009,6,26)).rotation.x=1.3;const m=new Le;if(o.add(m),c){const _=new pe(1);for(let y=0;y<6;y++){const M=y*Math.PI/3;if(c.id==="wind"){const w=y%2?1:-1,S=Math.floor(y/2);g(f,w*(.26-S*.025),.1-S*.06,-.04,.165-S*.02,.028,.03,_).rotation.z=w*(.65-S*.32)}else{const w=c.id==="bloom",S=g(y%2?u:f,Math.cos(M)*.19,w?.22:Math.sin(M)*.24,w?Math.sin(M)*.19:-.08,.04,w?.074:.038,.035,_);m.add(S)}}c.id==="moon"&&m.add(g(u,0,0,-.08,1,1,1,new Ee(.24,.007,5,32))),s.master&&g(u,0,.36,0,.05,.085,.05,_)}if(l!=null&&l.startsWith("plume")||/霜铃兔|樱羽雀|潮汐鲸|枫灯狐/.test(i))for(const _ of[-1,1])for(let y=0;y<4;y++){const M=g(y===3?u:f,_*(.16+y*.034),.13-y*.042,-.09,.034,.15-y*.014,.035,new pe(1));M.rotation.z=-_*(.55+y*.24)}if(l==="aqua")for(const _ of[-1,1])for(let y=0;y<3;y++){const M=g(f,_*(.21+y*.017),.105-y*.065,-.06,.165,.036,.02);M.rotation.z=_*(.6-y*.33)}if(l==="rose")for(let _=0;_<8;_++){const y=_*Math.PI/4;g(_%2?u:f,Math.cos(y)*.15,.155,Math.sin(y)*.15,.048,.06,.038,new pe(1))}if(l==="star"){const _=g(f,0,-.09,0,1,1,1,new Ee(.235,.012,6,32));_.rotation.x=1.2;for(let y=-2;y<=2;y++)g(u,.075*y,-.18-.03*(2-Math.abs(y)),-.07,.025,.06,.025,new pe(1))}if(l==="aegis"){for(let _=-2;_<=2;_++)g(u,_*.067,.22+.024*(2-Math.abs(_)),.09,.044,.085,.035,new pe(1));g(f,0,.31,.11,.035,.07,.035,new pe(1))}if(n(o,a,1.24,0,.67),!e)return o;const h=e.register(o,i);return h.spirit=!0,(_,y,M,w,S,x=1)=>{const E=x*(innerWidth<620?.48:1.28);o.position.set(_.x+E*Math.cos(y)-2.15*Math.sin(y),_.y+.36+.09*Math.sin(M*2),_.z-E*Math.sin(y)-2.15*Math.cos(y)),w&&o.position.lerp(S,.22),f.emissiveIntensity=w?1.2+.4*Math.sin(M*7):.47,m.rotation[(c==null?void 0:c.id)==="moon"?"z":"y"]=M*.7,o.rotation.y=y-x*.22,v.forEach((I,b)=>I.rotation.z=(b?1:-1)*(.45+.53*Math.sin(M*6)))}}function Yx({room:i,renderer:t,glow:e,sparks:n,keys:s,joy:r,reset:o,exit:a,chart:c,id:l,swap:f,hard:u,still:p,ping:d}){var dr,pr;const g=u==="endless",v=g?da(Mn().run):null;g&&(u=!1,l=v.theme);const m=ds(),h=us[l],[_,y,M,w]=h.colors,S=g?v.map:u?Gu(Mn().saga.night.seed,l):oo(m.week+l*7919),x=hs();!g&&!u&&l===4&&S.strikes.push((S.strikes[1]+1)%3,(S.strikes[0]+2)%3);let E=cn(Ot=>{const kt=Uu(Ot);return ff(Ot)||kt})||Mn(),I=tr(E),b=g?E.run:u?E.saga.night.rooms[l]:ha(E,m.week,l);const L=[...new Set([...u?["织夜"]:[],...cr(x),...Object.keys(x.friends).filter(Ot=>fn(Ot,x).unlocked)])];(dr=E.saga)!=null&&dr.reward&&!L.includes("织夜")&&L.push("织夜");const F=g&&b.party.some(Ot=>rs(Ot)==="swift"),C=(((pr=E.run)==null?void 0:pr.party)||L).slice(0,2),B=new fr,z=new ln(68,innerWidth/innerHeight,.04,125);B.background=new ie(_),B.fog=new ws(_,.035),B.add(new hr(16772351,9924257,1.8));const k=new Ss(16770732,2.3);k.position.set(-8,14,6),B.add(k);const H=n(B,innerWidth<900?g?320:480:980,44,20,w,.18),X=Ot=>new Z((Ot%qe-2.5)*4,0,(Math.floor(Ot/qe)-2.5)*4),P=Ot=>Math.floor((Ot.z+12)/4)*qe+Math.floor((Ot.x+12)/4),J=new sn(1,1,1),ht=new pe(1),_t=new Map;function mt(Ot,kt,T,Y,st,rt,ut,Vt,It=J,Ut=!1){const zt=Vt+":"+Ut;_t.has(zt)||_t.set(zt,Ut?new we({color:Vt}):new hn({color:Vt,flatShading:!0}));const Xt=new ae(It,_t.get(zt));return Ot.add(Xt),Xt.position.set(kt,T,Y),Xt.scale.set(st,rt,ut),Xt}mt(B,0,-1,0,19,1.9,19,3289173,new De(1,.77,1,18)),mt(B,0,-.23,0,18,.3,18,y,new De(1,1,1,18)),mt(B,0,-2.5,0,120,.1,120,1656427);const nt=mt(B,-10,11,-27,3,3,3,16770988,new Ge(1,24,16),!0);e(nt,16767634,4,0,.6),Xx(l,B,mt,ht,J);const ft=mt(B,0,-2.42,0,22,22,22,w,new Ee(1,.001,4,64),!0);ft.rotation.x=Math.PI/2;const At=[],Q=[];function ot(Ot,kt,T){const Y=T?4.22:.28,st=T?.28:4.22;At.push([Ot,kt,Y/2+.235,st/2+.235]),Q.push(mt(B,Ot,.61,kt,Y,1.22,st,y),mt(B,Ot,1.25,kt,Y+.04,.09,st+.04,M),mt(B,Ot,.96,kt,Y+.02,.038,st+.02,w,J,!0))}for(let Ot=0;Ot<qe*qe;Ot++){const{x:kt,z:T}=X(Ot);Q.push(mt(B,kt,-.09,T,3.98,.18,3.98,Ot%2?y:_));for(const Y of S.links[Ot]){const st=X(Y).sub(X(Ot)).normalize();for(let rt=0;rt<3;rt++){const ut=.7+rt*.48;Q.push(mt(B,kt+st.x*ut,.012,T+st.z*ut,.13,.018,.13,9156794))}}if(Ot%3===1){const Y=mt(B,kt-1.6,.45,T-1.6,.08,.36,.08,16768902,ht,!0);e(Y,16756050,7,0,.52)}S.links[Ot].includes(Ot+1)||ot(kt+2,T,!1),S.links[Ot].includes(Ot+qe)||ot(kt,T+2,!0),Ot%qe===0&&ot(kt-2,T,!1),Ot<qe&&ot(kt,T-2,!0),Q.push(mt(B,kt-2,.8,T-2,.48,1.65,.48,3748703),mt(B,kt-2,1.84,T-2,.16,.29,.16,w,ht,!0))}for(const Ot of _t.values()){const kt=Q.filter(Y=>Y.material===Ot);if(!kt.length)continue;const T=new xs(kt[0].geometry,Ot,kt.length);kt.forEach((Y,st)=>{Y.updateMatrix(),T.setMatrixAt(st,Y.matrix),B.remove(Y)}),B.add(T)}const K=Ot=>{const kt=new Le;return kt.position.copy(X(Ot)),B.add(kt),kt},xt=S.locks.map(Ot=>{const kt=K(Ot);mt(kt,0,.22,0,.72,.44,.72,4338519,new De(1,1,1,8));const T=mt(kt,0,1.1,0,.44,.65,.44,16759410,ht,!0);return e(kt,16760420,3,1,.85),T}),q=K(S.secret);mt(q,0,.36,0,1.36,.72,.87,11687235);for(const Ot of[-.48,.48])mt(q,Ot,.4,0,.12,.86,.99,16762717);mt(q,0,.85,0,1.45,.18,.96,16702322),e(q,16761960,3,1,.8);const $=K(S.guardian);qx((v==null?void 0:v.boss)??l,$,mt,ht);const vt=g?S.locks.map((Ot,kt)=>{const T=K(Ot),Y=v.enemies[kt],st=[16741724,9565075,8966143,12418303][Y];mt(T,0,1.35,0,.83,1,.68,st,ht);for(const rt of[-1,1]){mt(T,.24*rt,1.45,.4,.09,.16,.09,16774314,ht,!0);for(let ut=0;ut<=Y;ut++)mt(T,rt*(.67+.11*ut),1.45-.22*ut,0,.25+.1*Y,.61,.19,st,ht,ut===0).rotation.z=-rt*(Y+1)*.32}return T}):[];let St=2;function Rt(Ot){Lt=Ot,o(),Wt=[],ue()}e($,w,5,1.5,.6);const it=X(ls),Bt=new Le;B.add(Bt),mt(Bt,0,.45,0,.24,.39,.24,16772004,ht,!0),e(Bt,16762209,1.15,.47,.76);const Et=new Qf(16763522,5,6);Et.position.y=1.55,Bt.add(Et);const Ft=n(B,400,17,3,16768392,.14),Nt=new Map;let yt,at,bt,U=0,Zt=.4,Kt=performance.now(),Wt=[],Tt=-1,ne=-1,Lt="",$t=0,N=!1,R=!1,lt=!1,Ct=0;const tt=[...S.lamps],dt=tt.map((Ot,kt)=>Vx((v==null?void 0:v.locks[kt])??l,Ot+kt));let G,V,W=0;const ct=[],Mt=n(B,100,1.6,2,w,.28);Mt.visible=!1;const D=document.createElement("div");D.id="ruins",i.append(D),i.classList.add("islandWalk","inRuins");const et=(Ot,kt,T,Y)=>{const st=document.createElement(kt);return st.textContent=T,Y&&(st.onclick=Y),Ot.append(st),st},O=et(D,"div","");O.className="rBar",et(O,"button",A("回馆","Exit"),a),g||et(O,"button",A("海图","Chart"),c);const j=et(O,"button",A("换岛","Islands"),()=>f((l+1)%(u?Math.min(5,Li(E)+1):I.every(Boolean)?5:4)));function gt(){Lt=g?"stats":"saga",o(),Wt=[],ue()}const wt=et(O,"button","",gt);wt.id="sagaOpen",j.id="swapIsland",j.hidden=g;const Gt=et(O,"button","",()=>g||u?gt():ze((L.indexOf(yt)+1)%L.length)),pt=et(D,"canvas","");pt.width=pt.height=264,pt.id="rMap";const Dt=pt.getContext("2d"),Ht=et(D,"div","");Ht.className="rPanel";const Pt=et(Ht,"strong",""),Yt=et(Ht,"div",""),re=et(Ht,"div","");Yt.setAttribute("aria-live","polite");const Se=et(D,"output","");Se.hidden=!0;function Qt(Ot,kt,T){const Y=et(re,"button",kt,T);return Y.dataset.ruin=Ot,Y}function ze(Ot){if(yt=g?b.party[0]:L[Ot],V&&(V.visible=!1),G=g?b.party[1]:u?L[1]:L.length>1?L[(Ot+1)%L.length]:null,G&&!Nt.has(G)){const kt=ys(G,B,null,e,fn(G,x));kt.scale.setScalar(2),Nt.set(G,kt)}if(V=Nt.get(G),V&&(V.visible=!0),bt=rs(yt||""),at&&at!==V&&(at.visible=!1),!Nt.has(yt)){const kt=yt?ys(yt,B,null,e,fn(yt,x)):new Le;yt||(B.add(kt),e(kt,w,1,0,1)),kt.scale.setScalar(2),Nt.set(yt,kt)}at=Nt.get(yt),at.visible=!0,Gt.textContent=(yt?me(yt):A("萤火","Firefly"))+" · "+{ward:A("守护","Shield"),track:A("寻宝","Scout"),insight:A("解锁","Insight"),swift:A("疾行","Dash")}[bt]+(L.length>1?" ↻":""),G&&(Gt.textContent=me(yt)+" × "+me(G)+" ↻"),Gt.disabled=!u&&L.length<2,u&&(Gt.textContent=me("织夜")+" ✦ "+Li(E)+"/5"),(bt==="track"||dn()||g&&b.party.some(kt=>rs(kt)==="track"))&&(R=!0),Lt==="boss"&&bt!=="ward"&&(N=!1),Je(),ue()}function Je(){Dt.fillStyle="#071533e6",Dt.fillRect(0,0,264,264),Dt.strokeStyle="#a1bde2",Dt.lineWidth=4;for(const[kt,T,Y,st]of At)Dt.beginPath(),Dt.moveTo(132+10*(kt-(Y>st?2:0)),132+10*(T-(Y<st?2:0))),Dt.lineTo(132+10*(kt+(Y>st?2:0)),132+10*(T+(Y<st?2:0))),Dt.stroke();Dt.lineWidth=3,Dt.strokeStyle="#91ffe7",Dt.beginPath(),Dt.moveTo(132+it.x*10,132+it.z*10);for(const kt of Wt)Dt.lineTo(132+kt.x*10,132+kt.z*10);Dt.stroke();function Ot(kt,T,Y){const st=X(kt);Dt.fillStyle=Y,Dt.font="bold 28px system-ui",Dt.textAlign="center",Dt.fillText(T,132+st.x*10,142+st.z*10)}S.locks.forEach((kt,T)=>Ot(kt,b.lit.includes(T)?"✓":String(T+1),"#ffdd87")),Ot(S.guardian,"♛","#ff97ca"),(R||b.chest)&&Ot(S.secret,"◆","#9bfdea"),Dt.save(),Dt.translate(132+it.x*10,132+it.z*10),Dt.rotate(-U),Dt.fillStyle="white",Dt.beginPath(),Dt.moveTo(0,-12),Dt.lineTo(-9,10),Dt.lineTo(9,10),Dt.fill(),Dt.restore()}const $e=Ot=>{Lt||lt||(Wt=[X(P(it)),...S.path(P(it),Ot).map(X)],ue(),Je())};pt.onclick=Ot=>{const kt=pt.getBoundingClientRect(),T=Y=>Math.max(0,Math.min(5,Math.floor((Y*26.4-1.2)/4)));$e(T((Ot.clientX-kt.left)/kt.width)+6*T((Ot.clientY-kt.top)/kt.height))};function Pe(Ot){const kt=cn(T=>g?Bu(T,b,Ot):u?Vu(T,l,Ot):Nu(T,m.week,Ot,Date.now(),l));return kt?(g&&!b.picked&&(v.battles=da(kt.run).battles),E=kt,I=tr(kt),b=g?kt.run:u?kt.saga.night.rooms[l]:ha(kt,m.week,l),d(880),Je(),!0):(ue(A("请重新进岛，检查存档或活动时间。","Re-enter and check storage or the week.")),!1)}const Ie=h.signs;function We(Ot){return performance.now()<W&&ct.includes(Ot)}let Qe=0,Sn=!1;function dn(){return yt==="织夜"||G==="织夜"}function ci(){var Ot;Lt="boss",$t=0,Qe=Number(dn())*((Li(E)>=4?2:1)+ +!!((Ot=E.saga)!=null&&Ot.ascended))+(g?b.skills[2]+Number(b.party.some(kt=>rs(kt)==="insight")):0),g&&(S.strikes=v.battles[St].map(kt=>kt[0])),N=g?b.shield:u?+(Li(E)>=2)+ +(b.choice==="guard"):bt==="ward"||performance.now()<W||dn()&&Li(E)>=2,o(),Wt=[],ue()}function ue(Ot=""){var Vt;if(re.replaceChildren(),Ht.scrollTop=0,q.visible=!b.chest&&(R||ne===S.secret),$.visible=!b.won,xt.forEach((It,Ut)=>{g&&(vt[Ut].visible=!b.defeated.includes(Ut)),It.visible=!b.lit.includes(Ut)&&(!g||!vt[Ut].visible)}),Gt.disabled=!g&&!u&&L.length<2||Lt==="boss",Ht.classList.toggle("expanded",!!Lt),lt){Pt.textContent=A("新一周已开启","A new week begins"),Yt.textContent=A("回馆后重新登岛。","Exit and re-enter.");return}const kt=I.filter(Boolean).length;wt.disabled=Lt==="boss",wt.textContent=A("主线 ","Saga ")+kt+"/4";const T=E.saga||{};function Y(){Sn=!1,Lt="choice",ue()}const st=Li(E),rt=u?Xu[b.event]:null;u&&(Gt.textContent=me("织夜")+" ✦ "+st+"/5"),u&&(wt.textContent=A("夜巡 ","NG+ ")+st+"/5"),g&&(wt.textContent="∞ "+b.floor+" · ♥"+b.hp+" ♢"+b.shield,Gt.textContent=b.party.map(It=>me(It)).join(" × "),Lt!=="party"&&(Lt=b.hp?b.won?"cleared":b.picked?Lt:"draft":"lost"),Ht.classList.toggle("expanded",!!Lt));function ut(){T.reward&&Qt("tower",A("∞ 无尽梦境","∞ Endless"),()=>Rt("tower")),df(T)&&Qt("dawn",A("✦ 真结局","✦ True ending"),()=>{if(!T.dawn){const It=cn(Wu);if(!It)return ue(A("请重新进岛","Please re-enter"));E=It}Lt="dawn",ue()}),T.reward&&Qt("night",A("二周目 · 织夜","NG+ · Nightweaver")+" "+st+"/5",()=>{if(!T.night){const It=cn(ku);if(!It)return ue(A("请重新进岛","Please re-enter"));E=It}f(Math.min(st,4),!0)})}if(["tower","stats","draft","party","lost","cleared"].includes(Lt))zu({title:Pt,hint:Yt,button:Qt,mode:Lt,archive:E,roster:L,selected:C,go:Rt,swap:f,save:Pe,r:b,plan:v});else if(Lt==="dawn")Pt.textContent=A("真结局 · 天亮以后","True ending · After sunrise"),Yt.textContent=A("四条时间线在海边相遇。你认出一直替自己守夜的，是每一个不肯忘记伙伴的你。织夜吹熄星灯，第一次陪你看见了日出。获得传说家具「晨曦之心」。","Four timelines meet on the shore. The keeper in each was you, refusing to forget a friend. Nightweaver blows out the lamp. For the first time you share a sunrise. Legendary dawn heart unlocked.");else if(u&&Lt==="saga")Pt.textContent=A("织夜 · 夜巡","Nightweaver · Night watch")+" "+st+"/5",Yt.textContent=A("依次攻克五岛，手动解开机关。织夜能追踪暗箱，每战可预知一次。胜两岛增加护盾，四岛可预知两次，五岛获得传说织星仪。","Clear five islands in order. Solve seals by hand. Nightweaver tracks caches and reveals one move per duel. Win twice for a shield, four times for two reveals and five for the legendary star loom."),Qt("normal",A("返回一周目","Normal mode"),()=>f(0,!1)),Qt("resume",A("继续夜巡","Continue NG+"),()=>f(Math.min(st,4),!0));else if(Lt==="event"){Pt.textContent=A(rt[0],rt[1]),Yt.textContent=A(rt[2],rt[3]);for(const[It,Ut]of[["listen",A("倾听 · 秘闻","Listen · Lore")],["guard",A("封印 · 护盾","Seal · Shield")]])Qt(It,Ut,()=>{Pe(It)&&(Lt="echo",ue())})}else if(Lt==="echo")Pt.textContent=A(rt[0],rt[1]),Yt.textContent=b.choice==="listen"?A(rt[4],rt[5]):A("织夜将回声织成一层护盾。","Nightweaver turns the echo into a shield."),Qt("fight",A("开始挑战","Begin duel"),ci);else if(Lt==="saga")ut(),Pt.textContent=A("消失的第五岛","The lost fifth island")+" · "+kt+"/4",Yt.textContent=kt===4?A("四枚信物拼成星门。去永夜星环唤醒织夜。","Four seals form a gate. Wake Nightweaver in Midnight Halo."):A("四岛曾共守一场梦。战胜各岛守护者，找回四枚永久信物。","Four islands shared one dream. Defeat their guardians to recover four permanent seals."),ua.forEach(([It,Ut,zt,Xt],jt)=>{Qt("chapter"+jt,(I[jt]?"✦ ":"◇ ")+A(...us[jt].name)+" · "+A(It,Ut),()=>{I[jt]?Yt.textContent=A(zt,Xt):l!==jt?f(jt):(Lt="",ue())})}),kt===4&&l!==4&&Qt("portal",A("进入永夜星环","Enter Midnight Halo"),()=>f(4)),T.victory&&Qt("replay",A("重选结局","Revisit ending")+" "+(((Vt=T.endings)==null?void 0:Vt.length)||0)+"/4",Y);else if(Lt==="choice"){const It=Sn?0:[yt,G].filter(Boolean).reduce((Ut,zt)=>{var Xt,jt;return Ut+fn(zt,x).score+(((jt=(Xt=E.life)==null?void 0:Xt.thanks)==null?void 0:jt[zt])||0)},0);Pt.textContent=A("织夜 · 谁来守梦？","Nightweaver · Who will watch?"),Yt.textContent=Ot||A("队伍羁绊 "+It+" · 一起经历梦境或完成心愿，满 5 点伙伴就会参与抉择。","Party bond "+It+" · Share dreams or grant wishes. At 5 points your friends join the decision."),!Sn&&It>=5&&Qt("solo",A("独自决定","Decide alone"),()=>{Sn=!0,ue()}),[A("接过星灯","Take the lamp"),A("放归旧梦","Free the dreams")].forEach((Ut,zt)=>Qt("path"+zt,Ut,()=>{const Xt=cn(jt=>Lu(jt,zt,It));if(!Xt)return ue(A("存档失败，请重试","Could not save. Retry."));E=Xt,Lt="ending",d(1175),ue()}))}else if(Lt==="ending"){const[It,Ut,zt,Xt]=Pu[T.last];Pt.textContent=A(It,Ut)+" · "+T.endings.length+"/4",Yt.textContent=A(zt,Xt)+A(" 首通：传说伙伴织夜、300 月币。每个新结局赠 10 星砂。"," First clear: legendary Nightweaver and 300 coins. Each new ending grants 10 dust."),ut(),Qt("replay",A("重选结局","Revisit ending"),Y)}else if(Lt==="lock"&&((v==null?void 0:v.locks[Tt])??l)){const It=dt[Tt],[Ut,zt,Xt]=It.view();Pt.textContent=Ut,Yt.textContent=zt,Xt.forEach((jt,le)=>Qt("lamp"+le,jt,()=>{d(380+le*50),It.press(le)&&Pe(Tt)&&(Lt=""),ue()})),!g&&!u&&(bt==="insight"||We("insight"))&&Qt("solve",A("星灵解锁","Unlock"),()=>{Pe(Tt)&&(Lt="",ue())})}else if(Lt==="lock")Pt.textContent=A("共鸣机关 · ","Resonance · ")+tt[Tt].toString(2).padStart(4,"0").split("").reverse().map(It=>It==="1"?"●":"○").join(" "),Yt.textContent=A("点击会翻转自身和相邻灯。让四盏灯全亮。","Flip a lamp and its neighbors. Light all four."),Iu.forEach((It,Ut)=>Qt("lamp"+Ut,String(Ut+1),()=>{tt[Tt]^=It,d(430+Ut*85),tt[Tt]===15&&Pe(Tt)?(Lt="",ue(A("机关解开了！","Seal released!"))):ue()})),!g&&!u&&(bt==="insight"||We("insight"))&&Qt("solve",A("星灵解锁","Unlock"),()=>{Pe(Tt)&&(Lt="",ue())});else if(Lt==="boss"){Pt.textContent=(g?A(...St===2?us[v.boss].boss:Fu[v.enemies[St]]):A(...h.boss))+" · "+($t+1)+"/"+S.strikes.length+"　"+Ie[S.strikes[$t]]+(N?" ♡":"");const It=[A("☀ 克 ☾，☾ 克 ✦，✦ 克 ☀","☀ beats ☾, ☾ beats ✦, ✦ beats ☀"),A("模仿水母的潮汐符号。","Match the medusa’s sign."),A("跟随下一季：♧ → ✿ → ☀ → ♧","Next season: ♧ → ✿ → ☀ → ♧"),$t%2?A("退一格：❄ ← ♢ ← ✦ ← ❄","Step back in ❄ → ♢ → ✦ → ❄"):A("镜像：选择相同符号。","Mirror the same sign.")];Yt.textContent=(Ot||"")+" "+(l===4?[It[0],A("选择相同符号","Match the sign"),A("下一符号：☀ → ☾ → ✦ → ☀","Next: ☀ → ☾ → ✦ → ☀")][$t%3]:It[l]);const Ut=g?v.battles[St][$t][1]:Hu(b,$t),zt=u||g?(S.strikes[$t]+Ut)%3:Wx(l,S.strikes[$t],$t);if(u||g){const Xt=[A("同符号","Match"),A("向右一格","Next"),A("向左一格","Previous")];Yt.textContent=(Ot||"")+" "+Xt[Ut]+" · "+Ie.join(" → ")+" → "+Ie[0]}Ie.forEach((Xt,jt)=>Qt("counter"+jt,Xt,()=>{if(jt===zt){if($t===S.strikes.length-1){if(g&&St!==2){Pe("mob"+St)&&Rt("lock");return}Pe("won")&&(Lt="story",ue());return}$t++,d(650),ue()}else if(g){const le=b.shield;Pe("hit")&&(N=b.shield,ue(le?A("护盾抵挡","Blocked"):A("失去一心","Lost a heart")))}else N?(N=Number(N)-1,ue(A("伙伴替你挡住了反击！","Your friend blocked the strike!"))):($t=0,ue(A("重新挑战。","Retry.")))})),(dn()||g)&&Qe&&Qt("reveal",A("预知","Foresight")+" ×"+Qe,()=>{Qe--,ue(A("选 ","Pick ")+Ie[zt]+" · ")})}else if(Lt==="story"&&u)Pt.textContent=A("夜巡胜利","Night watch")+" · "+st+"/5",Yt.textContent=A("获得 100 月币。","100 coins earned. ")+(b.choice==="listen"||b.chest?A(rt[4],rt[5]):A("开启暗箱可找回秘闻。","Open the cache for lost lore."))+(l===4?A(" 传说织星仪已送到家园。"," Legendary star loom delivered."):st===2?A(" 织夜领悟星盾。"," Star shield unlocked."):st===4?A(" 预知次数升至两次。"," Two reveals unlocked."):""),l<4?Qt("advance",A("下一岛","Next island"),()=>f(l+1)):Qt("normal",A("返回一周目","Normal mode"),()=>f(0,!1));else if(Lt==="story")if(Pt.textContent=A("守护者的誓言","The keeper’s oath"),Yt.textContent=(b.chest?A(...h.story)+" ✦ "+A(...Vn["totem"+l]):A("「我在等一把钥匙。」去迷宫尽头的岔路找隐藏宝箱。","“I await a key.” Search a dead end for a hidden chest."))+A(" 已获守望星冠和 60 月币。"," Keeper crown and 60 coins earned."),l===4)Qt("decide",A("决定织夜的命运","Decide their fate"),Y);else{const[It,Ut,zt,Xt]=ua[l];Pt.textContent="✦ "+A(It,Ut)+" · "+kt+"/4",Yt.textContent=A(zt,Xt)+" "+Yt.textContent,Qt("next",kt===4?A("进入永夜星环","Enter Midnight Halo"):A("下一枚信物","Next seal"),()=>f(kt===4?4:I.indexOf(!1)))}else{const It=S.locks.indexOf(ne),Ut=S.locks.find((zt,Xt)=>!b.lit.includes(Xt))??S.guardian;Pt.textContent=A(...h.name)+" · "+A("机关 ","Seals ")+b.lit.length+"/2",Yt.textContent=Ot||(Wt.length?A("正在寻路，移动可中断","Following trail. Move to stop."):A("拖动环顾，点地图行走。","Drag to look. Tap map to walk.")),ne===S.secret&&!b.chest?Qt("cache",A("开启暗箱","Open cache"),()=>{Pe("chest")&&(Lt=b.won?"story":"",ue(g?A("生命 +1 · 星砂 +5","Heart +1 · Dust +5"):u?A("星砂 ×15","15 dust"):A("古钥匙、星砂 ×5 和秘钥座！","Key, 5 dust and a key shrine!")))}):It>=0&&!b.lit.includes(It)?Qt("lock",g&&!b.defeated.includes(It)?A("击退梦魇","Battle"):A("解机关","Puzzle"),()=>{if(Tt=It,g&&!b.defeated.includes(It)){St=It,ci();return}Lt="lock",o(),Wt=[],ue()}):ne===S.guardian&&b.lit.length===2&&!b.won?Qt("duel",A("挑战守护者","Challenge"),()=>{St=2,u&&!b.choice?(Lt="event",o(),Wt=[],ue()):ci()}):b.won?Qt("story",A("重读誓言","Story"),()=>{Lt="story",ue()}):Qt("guide",Ut===S.guardian?A("去守护者","Guardian"):A("去机关","Find seal"),()=>$e(Ut)),!b.chest&&ne!==S.secret&&Qt("seek",A("寻宝","Treasure"),()=>{if(R||dn()||bt==="track"||We("track"))$e(S.secret);else{const zt=X(S.secret),Xt=(zt.z<0?A("北","north"):A("南","south"))+(zt.x<0?A("西","west"):A("东","east"));Yt.textContent=A("暗箱藏在"+(zt.x<0?"西":"东")+(zt.z<0?"北":"南")+"方的岔路尽头。","Search the "+Xt+" dead ends.")}})}if(g&&Lt==="lock"&&b.skills[4]&&Qt("key",A("星钥","Key")+" ×"+b.skills[4],()=>{Pe("skip"+Tt)&&Rt("")}),!g&&!u&&G&&!b.won&&!Lt&&!lt){const It=[bt,rs(G)],Ut=It.includes("track")?A("双星寻宝","Twin trail"):It.includes("insight")?A("共鸣解锁","Twin key"):A("星盾疾行","Star rush"),zt=Qt("combo",Ut,()=>{ct.splice(0,2,...It),W=performance.now()+15e3,It.includes("track")&&(R=!0),d(1046),Je(),ue(A("合击 15 秒，疾行和护盾","15s dash + shield")+(It.includes("insight")?A("、解锁"," + unlock"):""))});zt.disabled=performance.now()<W}Lt&&!["draft","lost","cleared"].includes(Lt)&&Qt("close","×",()=>{Lt="",ue()})}ne=ls,ze(0);const fi=(Ot,kt)=>!At.some(([T,Y,st,rt])=>Math.abs(Ot-T)<st&&Math.abs(kt-Y)<rt),Si=new Z;let Rs=0,Cs=0;return{start(){},finish(){},tap(){},move(Ot,kt,T){Lt||(U-=kt*.006,Zt=gs.clamp(Zt+T*.005,.25,1.18))},frame(Ot){const kt=Math.max(0,Math.min(.075,(Ot-Kt)/1e3));if(Kt=Ot,Ot>Ct&&(Ct=Ot+1500,!g&&!u&&!lt&&ds().week!==m.week&&(lt=!0,Lt="",Wt=[],ue())),Lt&&innerWidth<900&&Ot-Cs<50)return;if(Cs=Ot,!Lt&&!lt){const st=r.x+Number(s.has("KeyD"))-Number(s.has("KeyA")),rt=r.y+Number(s.has("KeyS"))-Number(s.has("KeyW"));U+=kt*2*(Number(s.has("ArrowLeft"))-Number(s.has("ArrowRight")));const ut=Ot<W?10:bt==="swift"||F?7:4.6;if(st||rt)Wt=[],Si.set(st*Math.cos(U)+rt*Math.sin(U),0,rt*Math.cos(U)-st*Math.sin(U)).clampLength(0,1).multiplyScalar(kt*ut),fi(it.x+Si.x,it.z)&&(it.x+=Si.x),fi(it.x,it.z+Si.z)&&(it.z+=Si.z);else if(Wt.length){const Vt=Wt[0],It=it.distanceTo(Vt);it.lerp(Vt,p||It<.04?1:Math.min(1,kt*ut/It)),it.distanceTo(Vt)<.03&&(Wt.shift(),Wt.length||ue())}P(it)!==ne&&(ne=P(it),ue())}if(Bt.position.copy(it),at.position.set(it.x+.52*Math.cos(U),.94+(p?0:.13*Math.sin(Ot*.003)),it.z-.52*Math.sin(U)),at.rotation.y=U,V&&(V.position.set(it.x-.56*Math.cos(U),.88+(p?0:.1*Math.cos(Ot*.004)),it.z+.56*Math.sin(U)),V.rotation.y=U),Mt.visible=Ot<W,p||(Mt.rotation.y=Ot*.004),Se.hidden=!Mt.visible,Mt.visible){const st="✦ "+Math.ceil((W-Ot)/1e3)+"s";Se.textContent!==st&&(Se.textContent=st)}Mt.position.copy(it),W&&Ot>=W&&(W=0,ue()),$.rotation.y=Math.atan2(it.x-$.position.x,it.z-$.position.z);const T=innerHeight>innerWidth?8.2:7.5,Y=Math.cos(Zt)*T;if(z.aspect!==innerWidth/innerHeight&&(z.aspect=innerWidth/innerHeight,z.updateProjectionMatrix()),z.position.set(it.x+Y*Math.sin(U),1.15+Math.sin(Zt)*T,it.z+Y*Math.cos(U)),["boss","event","echo"].includes(Lt)){const st=g&&St!==2?vt[St]:$,{x:rt,z:ut}=st.position,Vt=Math.atan2(-rt,-ut);st.rotation.y=Vt;const It=z.aspect<1?6.8:4.6;z.position.set(rt+Math.sin(Vt)*It,4.5,ut+Math.cos(Vt)*It),z.lookAt(rt,z.aspect<1?1.35:.55,ut)}else z.lookAt(it.x,.62,it.z);p||(Ft.rotation.y=Ot*7e-5),p||(H.rotation.y=Ot*25e-6,$.position.y=.2*Math.sin(Ot*.002),xt.forEach(st=>st.rotation.y=Ot*.001)),!Lt&&Ot-Rs>(innerWidth<900?110:75)&&(Je(),Rs=Ot),t.render(B,z)},dispose(){i.classList.remove("islandWalk","inRuins"),D.remove(),B.traverse(Ot=>{var kt,T;Ot.isInstancedMesh&&Ot.dispose(),(kt=Ot.geometry)==null||kt.dispose(),(T=Ot.material)==null||T.dispose()})}}}function Kx({room:i,chart:t,renderer:e,glow:n,sparks:s,keys:r,exit:o,still:a,ping:c}){const l=ds(),f=rl[l.season],u=f[6],p=["☾","✦","◇","☀"];let d=Mo(Mn(),l.week);const g=hs(),v=cr(g)[0]||Object.keys(g.friends).find(yt=>fn(yt,g).unlocked),m=v?me(v):A("引路萤火","Firefly"),h=new fr,_=new Ll(-7,7,7,-7,.1,80);_.position.set(0,15,13),_.lookAt(0,0,0);const y=new Le;h.add(y,new hr(16772863,5461126,2.1));const M=new Ss(16772305,2.2);M.position.set(-6,10,4),h.add(M);const w=s(h,360,10,6,u,.18),S=[A("从左往右 ","Left to right "),A("从右往左 ","Right to left "),A("先两端后中间 ","Outer pair first "),A("先中间后两端 ","Inner pair first ")],x=[[0,1,2,3],[3,2,1,0],[0,3,1,2],[1,2,0,3]][l.pattern],E=[];x.forEach((yt,at)=>E[yt]=l.order[at]);function I(yt,at,bt,U,Zt,Kt=!1){const Wt=new ae(yt,Kt?new we({color:at}):new hn({color:at,flatShading:!0}));return y.add(Wt),Wt.position.set(bt,U,Zt),Wt}const b=(yt,at,bt,U,Zt,Kt)=>I(new De(yt,yt*.91,at,12),Kt,bt,U,Zt);b(5.35,1.4,0,-.96,0,3421273);const L=b(5.2,.36,0,-.33,0,f[7]);b(5.12,.04,0,-.54,0,u);for(let yt=0;yt<3;yt++){const at=I(new Ee(5.6+yt*.55,.016,4,72),yt===0?u:5462158,0,-1.15,0,!0);at.rotation.x=Math.PI/2}for(let yt=0;yt<26;yt++){const at=yt*2.4+l.angle,bt=4.7+yt%4*.12,U=bt*Math.sin(at),Zt=bt*Math.cos(at);yt%4===0?(b(.08,.7,U,.18,Zt,5519705),I(l.season===0?new wn(.5,1.35,6):new li(.49,0),u,U,.83,Zt)):I(new pe(.16+yt%3*.06),yt%3?f[7]:u,U,.04,Zt).scale.y=1+yt%4*.5}const F=v?ys(v,h,null,n,fn(v,g)):new Le;v||(h.add(F),n(F,16768902,1,0,1)),F.scale.setScalar(2.3),F.position.set(0,.8,1.35);const C=new Le;h.add(C);const B=new ae(new Ge(.19,14,10),new we({color:16772546}));C.add(B),n(C,16760156,1.4,0,.94),C.position.set(0,.34,1.5);const z=document.createElement("div");z.id="voyage",i.append(z);const k=(yt,at,bt,U)=>{const Zt=document.createElement(at);return Zt.textContent=bt,U&&(Zt.onclick=U),yt.append(Zt),Zt},H=k(z,"div","");H.className="vTop",k(H,"strong",A(f[0],f[1])+" · "+A("至 ","Until ")+l.end),k(H,"button",A("迷宫","Maze"),t),k(H,"button",A("回馆","Exit"),o);const X=k(z,"div","");X.className="vInfo";const P=k(X,"strong",""),J=k(X,"div","");J.setAttribute("aria-live","polite");const ht=k(X,"div",""),_t=k(ht,"button",m+" · "+A("引路","Guide"),Rt),mt=k(ht,"button","",()=>{const yt=[4,5,6].find(at=>!d.petals.includes(at));yt&&St(yt)}),nt=new Map;I(new sn(1.25,.67,.85),12086321,0,.2,0);const ft=I(new sn(1.32,.18,.93),16767618,0,.61,0,!0);for(const yt of[-.46,.46])I(new sn(.11,.86,.98),16761187,yt,.28,0);I(new sn(.28,.31,.15),16765569,0,.35,.44,!0),I(new pe(.113),u,0,.35,.55,!0);for(let yt=0;yt<2;yt++){const at=I(new Ee(1.16+yt*.22,.022,4,48),u,0,-.11,0,!0);at.rotation.x=Math.PI/2}const At=[];let Q=null,ot=null,K=0,xt=performance.now(),q=0,$=!1;function vt(yt,at,bt,U){const Zt=new Z(at,.34,bt),Kt=k(z,"button",U,()=>St(yt));Kt.className="vMark",Kt.dataset.rune=yt;const Wt=I(new pe(yt<4?.43:.24),yt<4?16768420:u,at,.52,bt,!0);n(Wt,u,1.5,0,.65),nt.set(yt,{pos:Zt,b:Kt,stone:Wt})}for(let yt=0;yt<4;yt++){const at=yt*Math.PI/2+l.angle,bt=3.4*Math.cos(at),U=3.4*Math.sin(at);b(.76,.4,bt,.02,U,4340325),b(.64,.07,bt,.25,U,u),vt(l.layout[yt],bt,U,p[l.layout[yt]]);const Zt=I(new sn(1.65,.04,.085),u,bt*.58,-.085,U*.58,!0);Zt.rotation.y=-at,At[l.layout[yt]]=Zt;for(const Kt of[-.32,.32]){const Wt=I(new sn(.32,.055,.28),9999799,bt*.58+Kt*Math.cos(at),-.09,U*.58+Kt*Math.sin(at));Wt.rotation.y=-at}}for(let yt=0;yt<3;yt++){const at=(yt+l.week%4+.5)*Math.PI/2+l.angle;vt(yt+4,3.35*Math.cos(at),3.35*Math.sin(at),f[8])}vt("chest",0,0,"✧");function St(yt){$||(d.chest&&yt<4&&K&&(K=0,it()),ot=yt,Q=nt.get(yt).pos.clone())}function Rt(){if(!$){if(d.chest&&d.echo<5){K=performance.now()+4e3,it();return}d.chest||St(d.lit===4?"chest":l.order[d.lit])}}function it(yt=""){const at=d.chest&&d.echo<5;L.material.color.setHex(at?5320819:f[7]),w.material.color.setHex(at?16761087:u),h.background=new ie(at?2298946:664647);for(const[U,{b:Zt,stone:Kt}]of nt){Zt.hidden=U==="chest"?d.lit!==4||d.chest:U>=4?d.petals.includes(U):d.echo===5,Kt.visible=!Zt.hidden&&U!=="chest";const Wt=typeof U=="number"&&U<4&&!d.chest&&l.order.slice(0,d.lit).includes(U);U<4&&At[U].material.color.setHex((at?l.echo.slice(0,d.echo).includes(U):Wt||d.chest)?16771729:3222614),Zt.classList.toggle("lit",Wt),Zt.disabled=Wt||$}ft.rotation.x=d.chest?-1:0,ft.position.y=d.chest?.93:.61,_t.hidden=d.echo===5,_t.textContent=at?A("重看星序","Reveal code"):m+" · "+A("引路","Guide"),mt.textContent=f[8]+" "+d.petals.length+"/3 · "+me(f[2]),mt.disabled=d.petals.length===3;const bt=at?l.echo:E;P.textContent=d.echo===5?A("秘境通过 · ","Vault cleared · ")+A(f[4],f[5]):at?A("回声秘境 ","Echo vault ")+d.echo+"/5　"+bt.map((U,Zt)=>K>performance.now()||Zt<d.echo?p[U]:"·").join(" "):d.lit===4?A("✧ 打开中央宝箱","✧ Open the chest"):S[l.pattern]+bt.map(U=>p[U]).join(" "),J.textContent=yt||(at?A("记住星序后依次点亮，解锁限定外观。","Repeat the code to unlock a look."):d.echo===5?A("在伙伴收藏册换装。","Equip in Collections → Friends."):A("按线索点石碑，收集三枚季节印记。","Tap runes in order. Gather 3 seasonal seals."))}function Bt(yt){const at=cn(U=>Du(U,l.week,yt));if(!at){it(A("进度已变化，请返回重进或检查存储。","Reopen the island or check storage."));return}d=at.voyage;let bt="";yt==="chest"?(K=performance.now()+4800,bt="✦ "+A(...Vn["beacon"+l.season])+A(" +20 月币 · 记住星序！"," +20 coins · Memorize!")):yt>=4?bt=d.petals.length===3?me(f[2])+A(" 已入住！ +3 星砂"," joined! +3 dust"):A("季节印记 +1","Seasonal seal +1"):d.echo===5?bt=A("外观已解锁 · 35 月币","Look unlocked · 35 coins"):(d.chest?d.echo:d.lit)===0&&(bt=A("顺序不对，重新开始。","Wrong rune. Start again.")),c(bt?520:760),it(bt)}function Et(){const yt=innerWidth>innerHeight*1.4,at=Math.min(innerWidth*(yt?.6:.96),innerHeight-(yt?40:212)),bt=Math.max(7,at/10.7),U=yt?innerWidth*.32:innerWidth*.5,Zt=yt?innerHeight*.52:(innerHeight-60)*.5;_.left=-U/bt,_.right=(innerWidth-U)/bt,_.top=Zt/bt,_.bottom=-(innerHeight-Zt)/bt,_.updateProjectionMatrix(),_.updateMatrixWorld();for(const{pos:Kt,b:Wt}of nt.values()){const Tt=Kt.clone().project(_);Wt.style.left=(Tt.x+1)*50+"%",Wt.style.top=(1-Tt.y)*50+"%"}}Et(),d.chest&&d.echo<5&&(K=performance.now()+4e3),it(),window.addEventListener("resize",Et);const Ft=new Il,Nt=new Pn(new Z(0,1,0),-.34);return{start(){},move(){},finish(){},tap(yt){Ft.setFromCamera(new qt(yt.clientX/innerWidth*2-1,1-yt.clientY/innerHeight*2),_);const at=Ft.ray.intersectPlane(Nt,new Z);at&&Math.hypot(at.x,at.z)<5&&(ot=null,Q=at)},frame(yt){const at=Math.max(0,Math.min(.08,(yt-xt)/1e3));xt=yt,yt>q&&(q=yt+1500,!$&&ds().week!==l.week&&($=!0,K=0,Q=null,it(A("新岛已开放，请回馆重新出发。","A new island awaits. Exit and re-enter.")),_t.disabled=mt.disabled=!0)),K&&yt>=K&&(K=0,d.echo<5&&it());const bt=Number(r.has("KeyD"))-Number(r.has("KeyA")),U=Number(r.has("KeyS"))-Number(r.has("KeyW"));if((bt||U)&&(Q=null,C.position.x+=bt*at*4,C.position.z+=U*at*4,C.position.clampLength(0,5),C.position.y=.34),Q){const Zt=C.position.distanceTo(Q);C.position.lerp(Q,a||Zt<.04?1:Math.min(1,at*7/Zt)),C.position.distanceTo(Q)<.04&&(Q=null,ot!==null&&Bt(ot),ot=null)}if(F.position.lerp(C.position.clone().add(new Z(.58,.53+Math.sin(a?0:yt*.003)*.11,.3)),a?1:.13),!a){w.rotation.y+=at*.03;for(const{stone:Zt}of nt.values())Zt.rotation.y+=at}e.render(h,_)},dispose(){window.removeEventListener("resize",Et),z.remove(),h.traverse(yt=>{var at,bt;(at=yt.geometry)==null||at.dispose(),(bt=yt.material)==null||bt.dispose()})}}}const uu=[["#48dbff","潮汐来信","海浪","Waves"],["#63f6bc","林间秘语","森林","Forest"],["#c4a1ff","失重漫游","飞翔","Flight"],["#909cff","午夜迷宫","迷路","Getting lost"],["#ff9dbb","旧日放映厅","家人","Family"],["#ffcc72","奇遇手记","沙漠","Desert"],["#ffa7d0","樱雨回廊","樱花","Cherry blossoms"],["#a3eaff","雪灯夜话","雪村","Snow village"],["#64dcff","守灯人的海","灯塔","Lighthouse"],["#ff995f","风的信笺","风车","Windmill"]],_o=["tank","clock","spring","summer","fall","winter"],ks={eclipse:["蚀月羽冠","Eclipse crest"],aegis:["守望星冠","Keeper crown"],plume0:["霜羽","Frost plume"],plume1:["花羽","Bloom plume"],plume2:["海羽","Tide plume"],plume3:["枫羽","Maple plume"],aqua:["潮光羽","Tide wings"],rose:["绯樱冠","Petal crown"],star:["星环斗篷","Orbit mantle"]};function Zx(i){!i.id||i.id==="SKY"||cn(t=>{const e=t.album??(t.album={}),n=e.seen??(e.seen=[]);return n.includes(i.id)?!1:(n.push(i.id),!0)})}function nl(i,t,e){var d,g;const n=i.album||{},s=Object.keys(e.friends).map(v=>fn(v,e)),r=new Set([...n.seen||[],...Object.keys(i.claims||{}).map(v=>v.split(".")[0]),...s.flatMap(v=>v.memories.map(m=>m.id)),...t.filter(v=>v.adventure).map(v=>v.id)]),o=i.plots[0].flatMap(v=>(v==null?void 0:v.room)||[]).filter(Boolean),a=_o.filter(v=>{var m,h,_,y,M;return((m=i.life)==null?void 0:m.stock[v])>0||o.some(w=>w.id===v)||((h=i.keepsakes)==null?void 0:h.includes(v))||((y=(_=i.life)==null?void 0:_.festivals)==null?void 0:y.some(w=>w.startsWith(v)))||v==="clock"&&((M=i.week)==null?void 0:M.paid.includes(6))}),c=t.filter(v=>r.has(v.id)),l=new Set(c.map(v=>v.hue)),f=uu.filter(([v])=>l.has(v)).length,u=s.reduce((v,m)=>v+m.score,0),p=[["first","点灯人","Lamplighter","探索梦境","Explore dreams",c.length,1],["sea","逐浪者","Wave rider","探索不同主题","Explore themes",f,3,"aqua"],["week","月湾居民","Bay resident","领取七日成长奖励","Claim journey rewards",((d=i.week)==null?void 0:d.paid.length)||0,7,"orrery"],["friends","知心旅伴","Kindred soul","累计伙伴好感","Earn hearts",u,15,"rose"],["tales","藏星人","Star keeper","解锁小岛奇遇","Discover island tales",i.events.length,3,"tree"],["rare","寻宝家","Treasure hunter","集齐不同珍藏","Collect rare items",a.length,3,"star"],["worlds","梦境绘图师","Dream cartographer","探索不同主题","Explore themes",f,10],["evolve","星契导师","Spirit mentor","进化伙伴","Evolve spirits",s.filter(v=>v.form).length,3],["library","百梦馆长","Grand archivist","探索不同梦瓶","Explore bottles",c.length,100],["master","星灵守护者","Spirit guardian","培养大师伙伴","Master spirits",s.filter(v=>v.master).length,3],["seasons","四季拾光者","Season collector","集齐四季灯","Collect seasonal lamps",a.filter(v=>_o.indexOf(v)>1).length,4],["month","守夜人","Night watch","累计签到","Check in",((g=i.week)==null?void 0:g.count)||0,30]];return{a:n,friends:s,visited:r,found:a,tasks:p,n:f}}function Jx(i,t,e,n){const s=nl(i,t,e).tasks.find(a=>a[0]===n);if(!s||s[5]<s[6])return!1;const r=i.album??(i.album={}),o=r.paid??(r.paid=[]);return o.includes(n)?!1:(o.push(n),r.title=n,Vn[s[7]]&&(Ye(i,Date.now()),Ce(i,s[7],1)),!0)}function $x(i,t,e){const n=(a,c,l,f)=>{const u=document.createElement(c);return u.textContent=l,f&&(u.onclick=f),a.append(u),u},s=n(i,"button","",o);s.id="albumOpen";function r(){try{const{a,tasks:c}=nl(Mn(),t,hs()),l=c.find(u=>u[0]===a.title),f=c.filter(u=>{var p;return u[5]>=u[6]&&!((p=a.paid)!=null&&p.includes(u[0]))}).length;s.textContent=(l?"✧ "+A(l[1],l[2])+" · ":"")+A("成就与图鉴","Collections")+(f?"  ✦ "+f:"")}catch{s.hidden=!0}}r();function o(){const a=n(document.body,"dialog","");a.id="album",a.ariaLabel=A("成就与图鉴","Collections");const c=n(a,"div","");c.className="albumTop";const l=n(c,"strong","");n(c,"button","×",()=>a.close()).ariaLabel=A("关闭","Close");const f=n(a,"div","");f.className="albumTabs";const u=n(a,"small","");u.setAttribute("role","status");const p=n(a,"div","");p.className="albumGrid";let d=0;const g=[A("成就","Awards"),A("梦境","Dreams"),A("伙伴","Friends"),A("珍藏","Rare")].map((m,h)=>n(f,"button",m,()=>{d=h,v(),p.scrollTop=0}));function v(m=""){var C,B,z,k,H;const h=p.scrollTop,_=hs(),y=Mn(),{tasks:M,visited:w,found:S,friends:x,a:E,n:I}=nl(y,t,_),b=E.paid||[],L=(X,P)=>{const J=n(p,"div","");return n(J,"strong",X),n(J,"small",P),J};function F(X,P){const J=cn(X);r(),v(J?P:A("未保存，请重试","Could not save. Try again."))}if(g.forEach((X,P)=>X.setAttribute("aria-pressed",String(d===P))),p.replaceChildren(),l.textContent=[A("终身成就","Lifetime awards")+" · "+b.length+"/"+M.length,A("梦境图鉴","Dream atlas")+" · "+I+"/10",A("伙伴收藏册","Companions")+" · "+x.length,A("珍藏","Rare finds")+" · "+(S.length+(((C=y.beacons)==null?void 0:C.length)||0)+(((B=E.plumes)==null?void 0:B.length)||0)+(((z=y.visitors)==null?void 0:z.filter(X=>X!=="织夜").length)||0))+"/18"][d],u.textContent=m||[A("领奖后自动佩戴称号，可随时更换。","Claim a title to wear it. Switch anytime."),A("进入梦瓶点亮主题，试飞不计入。","Visit a personal dream to light its theme."),A("在梦里交谈结识伙伴。外观会随伙伴登岛、入梦。","Meet friends in dreams. Looks travel with them."),A("已获得的物品放置或出售后仍会留在图鉴。","Placed or sold items stay in your collection.")][d],d===0){const X=P=>b.includes(P[0])?2:P[5]>=P[6]?0:1;for(const[P,J,ht,_t,mt,nt,ft,At]of M.sort((Q,ot)=>X(Q)-X(ot))){const Q=ks[At]?A("外观 · ","Look · ")+A(...ks[At]):At?A("家具 · ","Decor · ")+A(...Vn[At]):"",ot=L("✧ "+A(J,ht),A(_t,mt)+"  "+Math.min(nt,ft)+"/"+ft),K=n(ot,"progress","");K.max=ft,K.value=nt,Q&&n(ot,"small",Q);const xt=b.includes(P);if(xt||nt>=ft){const q=n(ot,"button",E.title===P?A("佩戴中","Wearing"):xt?A("佩戴","Wear"):A("领取","Claim"),()=>F($=>{var vt;return xt?(vt=$.album)!=null&&vt.paid.includes(P)?($.album.title=P,!0):!1:Jx($,t,_,P)},A("已佩戴 · ","Wearing · ")+A(J,ht)+(At&&!xt?ks[At]?A(" · 在伙伴页换装"," · Dress up in Friends"):A(" · 进屋摆放家具"," · Place inside a house"):"")));q.disabled=E.title===P,q.dataset.award=P}}}else if(d===1){const X=new Map;t.forEach((P,J)=>{X.has(P.hue)||X.set(P.hue,[]),X.get(P.hue).push(J)});for(const[P,J,ht,_t]of uu){const mt=X.get(P)||[],nt=mt.filter(At=>w.has(t[At].id)).length,ft=L((nt?"✦ ":"◇ ")+me(J),mt.length?A("已探索 ","Visited ")+nt+"/"+mt.length:A("线索 · ","Hint · ")+A(ht,_t));if(ft.style.borderLeftColor=P,mt.length){let At=mt.find(K=>!w.has(t[K].id))??mt[0];const Q=()=>w.has(t[At].id)?A("重温","Replay"):A("探索","Explore");if(mt.length>1){const K=n(ft,"select","");K.ariaLabel=me(J);for(const xt of mt){const q=t[xt];n(K,"option",(w.has(q.id)?"✦ ":"◇ ")+q.date+" · "+q.symbols).value=xt}K.value=At,K.onchange=()=>{At=Number(K.value),ot.textContent=Q()}}else n(ft,"small",t[At].date+" · "+t[At].symbols);const ot=n(ft,"button",Q(),()=>{a.close(),e(At)})}}}else if(d===2){const X=M.filter(P=>b.includes(P[0])&&ks[P[7]]).map(P=>P[7]);E.aegis&&X.push("aegis"),E.eclipse&&X.push("eclipse"),X.push(...(E.plumes||[]).map(P=>"plume"+P));for(const P of x){const J=L(me(P.id)+(cr(_).includes(P.id)?A(" · 在队"," · Team"):""),"♥ "+P.score+" · "+P.memories.length+A(" 场梦"," dreams")+" · "+me(P.nature));if(n(J,"small",P.form?me(P.form.name):P.unlocked?A("已结契","Bonded"):A("2 场梦和 5 ♥ 后可组队","Team up at 2 dreams and 5 ♥")),X.length)for(const ht of["",...X]){const _t=n(J,"button",ht?A(...ks[ht]):A("原貌","Original"),()=>F(mt=>{var ft;const nt=(ft=mt.album).skins??(ft.skins={});return nt[P.id]=ht,!0},A("换装成功，下次见面生效","Equipped for your next meeting")));_t.disabled=(((k=E.skins)==null?void 0:k[P.id])||"")===ht,_t.dataset.skin=ht}}for(const P of["白狐狸","白鹿","猫头鹰","鲸鱼","兔子"])_.friends[P]||L("◇ "+me(P),A("试着梦见它，再和它说说话。","Dream of this friend and say hello."))}else{us.forEach((X,P)=>{var ht;const J=(ht=E.chapters)==null?void 0:ht.includes(P);L((J?"✦ ":"◇ ")+A(...X.name)+" · "+A(...Vn["totem"+P]),J?A(...X.story):A("同一周打开暗箱并击败守护者。","Open the cache and defeat the keeper in one week."))}),E.lore&&!((H=E.chapters)!=null&&H.length)&&L(A("✦ 守护者的誓言","✦ The keeper’s oath"),A("第一只迷路的伙伴把钥匙藏在岔路尽头，自己留下来为后来者点灯。","The first lost companion hid the key in a dead end and stayed to light the way.")),rl.forEach((X,P)=>{var mt,nt,ft;const J=[(mt=y.visitors)==null?void 0:mt.includes(X[2]),(nt=y.beacons)==null?void 0:nt.includes(P),(ft=E.plumes)==null?void 0:ft.includes(P)],ht=[me(X[2]),A(...Vn["beacon"+P]),A(X[4],X[5])],_t=L(X[8]+" "+A(X[0],X[1])+" · "+J.filter(Boolean).length+"/3",A("每周探险 · 印记 / 宝箱 / 秘境","Weekly · Seals / Chest / Vault"));ht.forEach((At,Q)=>n(_t,"small",(J[Q]?"✦ ":"◇ ")+At))});for(const X of _o)L((S.includes(X)?"✦ ":"◇ ")+bn(X),S.includes(X)?A("已收藏","Collected"):_o.indexOf(X)<2?A("在小岛「生活」制作","Craft in Island Life"):A("在对应季节的活动中兑换","Redeem at the seasonal festival"))}p.scrollTop=h}v(),a.onclose=()=>a.remove(),a.showModal()}return r}const il=[{wood:2},{dew:2},{dust:2},{wood:3,dew:2},{fish:2},{ore:3},{coin:30}],hu=[{coin:8},{wood:3},{dust:3},{dew:4},{coin:15},{wood:4,dust:2},{clock:1,coin:50}],Gn=[["窗边的信","Window Letter","用建房礼包建一间小屋，再邀我入住吧。","Build a lodge with your kit and invite me in.","home"],["瓶中寻星","Starlight","点梦瓶进入自己的梦，跟着光收集一枚碎片。没有梦瓶就先记梦吧。","Enter your own bottle and follow the light to a fragment. Write a dream first if needed.","dream"],["月湾采集","Gather","在「生活」钓鱼或采矿，成功两次就好。","Catch fish or mine twice in Life.","gather"],["新岸线","New shores","攒齐 4 星木、2 月露、2 星砂，和我扩建小岛。","Gather 4 wood, 2 dew and 2 dust to grow our island.","expand"],["花间访客","Garden Visitor","种花浇水，花开后别急着收，留在岛上等我带来萤火虫。","Water a flower. Leave it in bloom and stay on the island until I visit.","plant"],["小小心愿","Make a wish","去「生活」看看伙伴的心愿，送出一份礼物。","Visit Wishes in Life and give a friend a gift.","wish"],["月湾合奏","Moon Bay Duet","在两场梦中与另一位伙伴攒够 5 ♥。放一件装饰，留在岛上等两位居民相聚。","Earn 5 ♥ with another friend across two dreams. Place decor and stay for two residents to meet.","decor"]];function js(i,t=Date.now()){var c;const e=i.week||{count:0,paid:[]},n=[0,1,2].map(l=>i.events.some(f=>f.which===l)),s=i.gathers||0,r=[n[0],Object.keys(i.claims||{}).some(l=>l.includes(".piece")),s>=2,!!i.level,n[1],Object.values(((c=i.life)==null?void 0:c.thanks)||{}).some(Boolean),n[2]],o=r.map((l,f)=>f<e.count&&l&&!e.paid.includes(f)),a=Ii(t).serial;return{w:e,today:a,can:e.last==null||a>e.last,done:r,ready:o,n:s}}function Qx(i,t,e=Date.now()){const{w:n,today:s,can:r,ready:o}=js(i,e);let a;if(t===-1){if(!r)return;a=il[n.count%7],n.count++,n.last=s}else{if(!Number.isInteger(t)||!o[t])return;n.paid.push(t),a=hu[t]}i.week=n,Ye(i,e);for(const[c,l]of Object.entries(a))Ce(i,c,l);return a}const Yr=i=>Object.entries(i).map(([t,e])=>bn(t)+" ×"+e).join(" · ");function du(i,t){return!i.starter&&[0,4,5,6].includes(t)?A("先领一位伙伴，带它登岛吧。","Adopt a companion and visit the island together."):A(Gn[t][2],Gn[t][3])}function jx(i){var a;if(!((a=i.starter)!=null&&a.paid))return"";const{w:t,ready:e,can:n,done:s}=js(i),r=Gn.findIndex((c,l)=>l<t.count&&!s[l]),o=e.some(Boolean)?A("礼物准备好啦，点领奖吧！","Your gift is ready. Tap Claim!"):r>=0?du(i,r):n?A("今天的签到礼物还在等你！","Your check-in gift is waiting!"):"";return o?me(i.starter.name)+" · "+o:""}function pu(i,t,e=()=>{}){const n=document.createElement("button");n.className="weekBtn",i.prepend(n);function s(r){var a;const o=js(r);if(n.textContent=o.can?A("✦ 签到","✦ Check in"):o.ready.some(Boolean)?A("✦ 领奖","✦ Claim"):A("七日成长","Journey"),i.tagName==="SECTION"&&((a=r.starter)!=null&&a.name)){const c=Gn.findIndex((l,f)=>f<o.w.count&&!o.done[f]);n.textContent=me(r.starter.name)+" · "+(!o.can&&!o.ready.some(Boolean)&&c>=0?A(Gn[c][0],Gn[c][1])+" ›":n.textContent)}}try{s(Mn())}catch{n.hidden=!0}return n.onclick=()=>{const r=document.createElement("dialog");r.id="weekBook",r.setAttribute("aria-label",A("七日成长","Seven-day journey")),document.body.append(r);const o=setInterval(()=>{var l;r.open&&js(Mn()).can&&((l=r.querySelector("#dailyCheck"))!=null&&l.disabled)&&c()},3e4);r.onclose=()=>{clearInterval(o),r.remove()};const a=(l,f,u,p)=>{const d=document.createElement(f);return d.textContent=u,l.append(d),p&&(d.onclick=p),d};function c(l=""){var x,E;const f=Mn(),{w:u,can:p,done:d,ready:g,n:v}=js(f);s(f),r.replaceChildren(),r.scrollTop=0;const m=a(r,"header","");a(m,"strong",A("七日成长","Seven-day journey")+" · "+Math.min(7,u.count)+"/7"),a(m,"button","×",()=>r.close()).ariaLabel=A("关闭","Close"),a(r,"small",l||A("每天签到解锁一项，漏签不重置。每签到七次循环发奖。","Check in to unlock a step. Missed days won’t reset progress. Gifts repeat every 7 visits.")).setAttribute("role","status");function _(I){let b;const L=cn(F=>!!(b=Qx(F,I)));L&&e(L),c(L?"✦ +"+Yr(b):L===!1?A("存储空间不足","Check storage"):A("进度已更新","Progress updated"))}const y=a(r,"button",p?A("今日签到 · ","Check in · ")+Yr(il[u.count%7]):A("✓ 已签到 · 明日 ","✓ Checked in · Next ")+Yr(il[u.count%7]),()=>_(-1));y.disabled=!p,y.id="dailyCheck";const M=g.indexOf(!0)>=0?g.indexOf(!0):Gn.findIndex((I,b)=>!u.paid.includes(b)&&!d[b]&&b<u.count),w=((x=f.starter)==null?void 0:x.name)||Object.keys(((E=f.life)==null?void 0:E.jobs)||{})[0],S=a(r,"p",(w?me(w):A("守梦人","Dream keeper"))+" · "+(M<0?u.paid.length===7?A("七段旅程都完成了！明天再一起看海吧。","All seven complete! Meet me by the sea tomorrow."):A("明天再来找我吧。","See you tomorrow."):g[M]?A("做到了！快收下礼物吧。","You did it! Claim your gift."):du(f,M)));p&&M<0&&u.count<7&&(S.textContent=(w?me(w):A("守梦人","Dream keeper"))+" · "+A("签到后和我一起出发吧！","Check in and join me!")),Gn.forEach(([I,b,,,L],F)=>{const C=a(r,"div",""),B=a(C,"div",F+1+" · "+A(I,b)+(F===2?" "+Math.min(v,2)+"/2":""));a(B,"small",Yr(hu[F]));const z=u.paid.includes(F),k=F>=u.count,H=a(C,"button",z?"✓":k?A("未解锁","Locked"):g[F]?A("领取","Claim"):A("前往","Go"),()=>{if(g[F])return _(F);r.close(),t(L,A(Gn[F][2],Gn[F][3]))});H.disabled=z||k,H.dataset.day=F+1,F===M&&(C.className="current")})}c(),r.showModal()},s}const mu=["白狐狸","白鹿","猫头鹰"];function tf(){var i;try{return(i=Mn().starter)==null?void 0:i.name}catch{return null}}function t_(i,t){return i.starter||!mu.includes(t)?!1:(i.starter={name:t},i.bag[1]+=2,!0)}function so(i){return!i.starter||i.starter.paid?-1:i.events.some(t=>t.which===0)?2:i.plots[0].some(Boolean)?1:0}function e_(i,t){return so(i)!==t?!1:t===0?(i.starter.kitUsed||(Hs.cottage[3].forEach((e,n)=>i.bag[n]+=e),i.starter.kitUsed=!0),oa(i,0,0,"cottage")):t===1?af(i,0,[i.starter.name]):t!==2?!1:(i.starter.paid=!0,Ye(i,Date.now()).stock.coin+=20,i.bag[2]+=3,!0)}function n_(i,t){var e;return[(e=t.starter)!=null&&e.kitUsed?A("重新放置松果屋","Restore lodge"):A("✦ 1/3  用礼包建松果屋","✦ 1/3  Build free lodge"),A("✦ 2/3  邀伙伴入住，找彩蛋","✦ 2/3  Welcome your friend"),A("✦ 3/3  拆信领 20 月币和 3 星砂","✦ 3/3  Read letter · +20 coins +3 dust")][i]}const ef="bublaxy:museum-tour:v1";function i_(i,t,e){const n=document.createElement("div");n.id="tourBar";const s=document.createElement("button");s.id="tourOpen",s.textContent=A("✧ 导览","✧ Guide");const r=document.createElement("div");r.id="tourCard",r.hidden=!0,r.innerHTML='<strong></strong><p aria-live="polite"></p><div><button id="tourSkip"></button><button id="tourGo"></button><button id="tourNext"></button></div>',n.append(t,s,r),i.append(n);const o=[[A("瓶中的梦","Dreams in bottles"),e?A("拖动环顾，轻点发光的梦瓶走近它，再点一次重温梦境。","Drag to look around. Tap a glowing bottle to approach, then tap again to enter."):A("记下一场梦，它就会变成发光的梦瓶。点梦瓶可以回到梦里。","Write a dream to light your first bottle. Tap it to return to that world."),e?A("找梦瓶","Find bottle"):A("记梦","Write"),()=>i.querySelector("#focusDream").click()],[A("伙伴家园 · 梦境小岛","Companion island"),A("从「伙伴家园」登岛，在「生活」里钓鱼、做饭。在两场梦里结识同一位伙伴，攒够 5 ♥ 就能邀它入住。","Open Spirit haven to visit your island. Tap Life to fish or cook. Meet a friend in two dreams and earn 5 ♥ to have them move in."),A("去小岛","Visit"),()=>t.click()],[A("隐藏彩蛋 · 窗边的信","Secret · Window Letter"),A("在岛上建一间小屋，等伙伴回来休息。打开「奇遇」还能找到另外两条线索。","Build a cottage and wait for a resident to rest. Open Tales for two more clues."),A("看奇遇","Tales"),()=>{var M;t.click(),(M=i.querySelector('[data-action="tab3"]'))==null||M.click()}]],a=hs(),c=mu.filter(M=>!fn(M,a).unlocked),l=document.createElement("div");l.id="starterChoices",r.querySelector("p").after(l);let f=c[0];function u(M){f=M,Array.from(l.children).forEach((w,S)=>w.setAttribute("aria-pressed",String(c[S]===M)))}for(const M of c){const w=document.createElement("button");w.textContent=me(M),w.onclick=()=>u(M),l.append(w)}u(f);const p=()=>f&&!tf();function d(){s.textContent=p()&&r.hidden?A("✦ 领伙伴","✦ Adopt"):A("✧ 导览","✧ Guide")}d();let g=0;const v=r.querySelector("#tourSkip"),m=r.querySelector("#tourNext"),h=r.querySelector("#tourGo");function _(){if(!r.hidden){r.hidden=!0,d(),s.setAttribute("aria-expanded","false");try{localStorage.setItem(ef,"1")}catch{}}}function y(M){g=M;const[w,S,x]=o[M];r.hidden=!1,d(),s.setAttribute("aria-expanded","true"),r.querySelector("strong").textContent="✦ "+(M+1)+" / 3　"+w,r.querySelector("p").textContent=S,v.textContent=M?A("上一步","Back"):A("跳过","Skip"),h.textContent=x,m.textContent=M===2?A("完成","Done"):A("下一步","Next"),l.hidden=!!M||!p(),l.hidden||(r.querySelector("strong").textContent=A("✦ 选择你的第一位伙伴","✦ Choose a companion"),r.querySelector("p").textContent=A("限选一只，陪你登岛。赠松果屋礼包和 2 月露。","Pick one for your island. Includes a free lodge kit and 2 dew."),h.textContent=A("领取并登岛","Adopt & visit")),r.scrollTop=0}return s.onclick=()=>r.hidden?y(0):_(),v.onclick=()=>g?y(g-1):_(),m.onclick=()=>g===2?_():y(g+1),h.onclick=()=>{if(!l.hidden){if(!cn(S=>t_(S,f))&&!tf()){r.querySelector("p").textContent=A("无法保存，请检查浏览器存储空间。","Check storage and try again.");return}_(),t.click();return}const M=o[g][3];_(),M()},{close:_,invite(){return p()?(y(0),!0):!1},start(){try{if(localStorage.getItem(ef))return}catch{}y(0)}}}const Kr=i=>Object.entries(i).map(([t,e])=>bn(t)+" ×"+e).join(" · "),nf=i=>i==="fish"?A("渔夫","Fisher"):i==="ore"?A("矿工","Miner"):A("伐木工","Woodcutter"),s_=[["采集","Gather"],["厨房","Cook"],["制作","Craft"],["商店","Shop"],["心愿","Wishes"],["日历","Events"]],r_={fish:["钓到鱼","Catch a fish"],ore:["开采星矿","Mine ore"],cook:["烹饪一次","Cook a meal"],craft:["制作家具","Craft furniture"],sell:["卖出物品","Sell an item"]};function o_({ui:i,garden:t,world:e,names:n,ping:s,reset:r,still:o,note:a}){const c=document.createElement("dialog");c.id="islandLife",document.body.append(c);function l(Q,ot,K,xt){const q=document.createElement(ot);return xt&&(q.className=xt),q.textContent=K,Q.append(q),q}function f(Q,ot,K,xt,q=!1){const $=l(Q,"button",K);return $.dataset.life=ot,$.disabled=q,$.onclick=xt,$}const u=f(i.querySelector("#islandTools"),"open",A("生活","Life"),()=>B(0)),p=l(c,"div","","lifeHead");l(p,"strong",A("月湾 · 岛上生活","Moon Bay · Island Life")),f(p,"close","×",()=>c.close()).ariaLabel=A("关闭","Close");const d=l(c,"div","","wallet"),g=l(c,"nav",""),v=s_.map((Q,ot)=>f(g,"tab"+ot,A(...Q),()=>B(ot))),m=l(c,"div","","lifeContent"),h=l(c,"div","","lifeStatus");h.setAttribute("role","status");let _,y=0,M,w,S="",x=0,E,I=0;const b=performance.now(),L=A("保存失败，请检查浏览器存储空间","Check browser storage to save"),F=Q=>Di(_,Q);function C(Q){let ot=[];const K=cn(xt=>(ot=Ru(xt,n,Q),!0));if(!K){u.disabled=!0,a.textContent=L;return}_=K,E=_.life.day,w=E.serial,x=Math.min(...n.map(xt=>_.life.jobs[xt].since+9e4)),ot.length&&(S=ot.map(xt=>me(xt.who)+" +"+Kr({[xt.id]:xt.n})).join(" · "),c.open||(a.textContent=S))}C(Date.now());function B(Q){_&&(r(),clearTimeout(M),y=Q,c.open||(C(Date.now()),c.showModal()),J(),h.textContent=S||A("所有物品自动保存在此浏览器","Items are saved in this browser."),S="",m.scrollTop=0)}c.onclose=()=>{var Q;clearTimeout(M),_&&((Q=t.refresh)==null||Q.call(t,Mn())),r()};function z(Q,ot){clearTimeout(M);let K;const xt=cn($=>(K=Cu($,Q,ot,n),!!K));if(!xt){h.textContent=xt===!1?L:A("材料不足或奖励已领取","Missing supplies or already claimed");return}_=xt,E=_.life.day,w=E.serial,s(830);const q=m.scrollTop;J(),m.scrollTop=q,h.textContent=Q==="eat"?A("下一轮采集加成 ×","Extra yield for ")+_.life.boost+A(" 次"," gathers"):(Q==="wish"?me(ot)+A("很开心！ "," is delighted! "):"")+"✦ +"+Kr(K)}const k=Q=>l(m,"p",Q);function H(Q,ot){const K=l(m,"div","","lifeRow"),xt=l(K,"div","");return l(xt,"strong",Q),l(xt,"small",ot),K}function X(){const Q=l(m,"div","","activityScene");Q.innerHTML='<svg viewBox="0 0 340 124" aria-hidden="true"><circle cx="84" cy="38" r="21" fill="#ffe6b5"/><path d="M0 75L54 42L104 72L193 19L248 59L309 25L340 57V124H0Z" fill="#475982"/><path d="M0 71Q93 59 195 71T340 74V124H0Z" fill="#206888"/><path d="M0 101L39 68L71 65L130 87L76 89L66 124H0Z" fill="#3e928e"/><path d="M204 124L260 46L280 72L310 48L340 91V124Z" fill="#332d5a"/><path d="M258 95L247 67L254 56L269 83L281 61L287 81L273 98Z" fill="#8fe7fa"/><path d="M88 83H159M114 84V100M146 84V98" stroke="#e5a76d" stroke-width="6"/><path d="M35 110H55M126 117H185M175 90H213M66 78H98" stroke="#9ee9eb" stroke-width="2"/><g class="bobber"><path d="M128 78L171 44L189 96" fill="none" stroke="#ffdaa1" stroke-width="2"/><circle cx="189" cy="96" r="5" fill="#ff9868"/></g></svg>';const ot=l(m,"div","","lifeActions"),K=f(ot,"fish",A("抛竿","Cast line"),()=>{xt.disabled=!0,K.disabled=!0,Q.classList.add("cast"),h.textContent=A("等待浮漂下沉…","Wait for the float to dip…"),M=setTimeout(()=>{s(670),K.disabled=!1,Q.classList.add("bite"),K.textContent=A("收竿！","Reel in!"),h.textContent=A("上钩了，快收竿！","A bite! Reel it in."),K.onclick=()=>z("catch","fish"),M=setTimeout(()=>{J(),h.textContent=A("鱼游走了，再试一次吧","It got away. Try again.")},o?12e3:4600)},900+Math.random()*1500)}),xt=f(ot,"mine",A("采矿","Mine"),()=>{ot.replaceChildren(),Q.remove();const q=l(m,"div","","oreGrid");m.prepend(q);let $=0,vt=-1;function St(){let Rt=(vt+1+Math.floor(Math.random()*8))%9;vt<0&&(Rt=Math.floor(Math.random()*9)),vt=Rt,q.replaceChildren(),h.textContent=A("点击发光的晶簇","Tap the glowing crystal")+" · "+$+"/3";for(let it=0;it<9;it++){const Bt=f(q,it===Rt?"vein":"rock",it===Rt?"✦":"◆",()=>{if(it!==Rt){h.textContent=A("这是岩石，找亮起的星星","Look for the bright star.");return}s(430+$*118),++$===3?z("catch","ore"):St()});Bt.ariaLabel=it===Rt?A("晶簇","Crystal"):A("岩石","Rock")}}St()});k(A("钓鱼等浮漂下沉再收竿。采矿连续点亮三颗星。","Reel in when the float dips. Strike three glowing crystals to mine.")),n.length&&k(n.map(q=>me(q)+" · "+nf(qs(q,w))).join(" / ")),_.life.boost&&k(A("料理加成剩余 ","Meal bonus left: ")+_.life.boost)}function P(){d.replaceChildren();for(const Q of["coin","fish","ore","wood","dew","dust"])l(d,"span",bn(Q)+" "+F(Q))}function J(){if(clearTimeout(M),m.replaceChildren(),P(),v.forEach((Q,ot)=>Q.setAttribute("aria-pressed",String(ot===y))),y===0)return X();if(y===1||y===2){k(y===1?A("吃下料理可让每次采集多得一份，效果不能叠加。","Eat for +1 per gather. Finish one meal bonus before the next."):A("进屋选择空位摆放。收起时家具会退回背包。","Choose an empty spot inside a home. Removed pieces return to your bag."));for(const[Q,ot]of Object.entries(ca)){if(y===1!==["stew","grill"].includes(Q))continue;const K=H(bn(Q)+" ×"+F(Q),Kr(ot));f(K,Q,A("制作","Make"),()=>z("make",Q),!fa(_,ot)),y===1&&f(K,"eat"+Q,A("吃","Eat")+" ×"+(Q==="stew"?3:5),()=>z("eat",Q),!F(Q)||!!_.life.boost)}if(y===1&&_.life.boost&&k(A("加成剩余 ","Boost left: ")+_.life.boost),y===2)for(const[Q]of Object.entries(ei))!ei[Q][2]&&!ei[Q][3]&&Q!=="coin"&&F(Q)&&k(bn(Q)+" ×"+F(Q))}else if(y===3){k(A("价格单位为月币，每次交易一件。","Prices in coins. Trade one item at a time."));for(const[Q,[,,ot,K]]of Object.entries(ei)){if(!K)continue;const xt=H(bn(Q)+" ×"+F(Q),"");ot&&f(xt,"buy"+Q,A("买 ","Buy ")+ot,()=>z("buy",Q),F("coin")<ot),f(xt,"sell"+Q,A("卖 ","Sell ")+K,()=>z("sell",Q),!F(Q))}}else if(y===4){n.length?k(A("每 90 秒工作一次，离线最多积累 6 轮。渔夫和矿工帮你额外采集一份。每实现 3 个心愿，产量 +1，最高 3。","Residents work every 90 s, up to 6 rounds away. Fishers and miners add one to matching gathers. Each 3 wishes raise work yield by one, up to 3.")):k(A("与同一伙伴相遇两场梦并达到 5 ♥，即可入住。","Reach 5 ♥ with a friend in two dreams to welcome them home."));for(const Q of n){const ot=cf(Q,w),K=E.wishes.includes(Q),xt=H(me(Q)+" · "+nf(qs(Q,w))+"　♡ "+(_.life.thanks[Q]||0),K?A("谢谢你的礼物！","Thanks for the gift!"):A("今天我想要","Today I’d love ")+bn(ot)+" ×1");f(xt,"wish-"+Q,K?"✓":A("赠送","Give"),()=>z("wish",Q),K||!F(ot))}}else{const{tasks:Q,season:ot,festival:K}=Ii(Date.now()),[xt,q,$,vt]=ot,St=_.life.festivals.includes(K),Rt=H("✧ "+A(q,$),Kr(vt)+" → "+bn(xt)+" +15 "+bn("coin"));f(Rt,"festival",St?"✓":A("兑换","Redeem"),()=>z("season",K),St||!fa(_,vt)),k(A("每年 3、6、9、12 月换季，限定灯可在室内摆放。每日任务于本地午夜刷新。","Seasons change in March, June, September and December. Place the special lamp indoors. Daily tasks reset at local midnight."));for(const it of Q){const Bt=E.claimed.includes(it),Et=H(A(...r_[it]),"+6 "+bn("coin")+" · +1 "+bn("wood"));f(Et,"claim"+it,Bt?"✓":A("领取","Claim"),()=>z("daily",it),Bt||!E.progress[it])}}}const ht=new Le;e.add(ht);const _t=new Le,mt=new Le;ht.add(_t,mt);function nt(Q,ot,K,xt,q,$,vt=!1){const St=new ae(ot,vt?new we({color:K}):new hn({color:K}));return St.position.set(xt,q,$),Q.add(St),St}for(let Q=0;Q<6;Q++)nt(_t,new sn(1,.12,.3),Q%2?12028526:8477012,0,.04,Q*.32-.4);for(const Q of[-.41,.41])nt(_t,new De(.06,.07,1.4,8),8409159,Q,.06,.92),nt(_t,new Ge(.105,9,7),16768904,Q,.78,.92,!0);for(let Q=0;Q<7;Q++){const ot=Q*2.39,K=nt(mt,new pe(.22+Q*.024),Q%2?7859967:6576263,.41*Math.cos(ot),.31,.4*Math.sin(ot),Q%2);K.scale.y=1.7,K.rotation.z=Math.cos(ot)*.34}function ft(){var K,xt;const Q=Date.now();if(_&&!u.disabled&&Q>=I&&(I=Q+1e3,Q>=x||Ii(Q).serial!==w)&&!((K=t.drag)!=null&&K.active)){const q=w;C(Q),c.open&&q!==w?B(y):c.open?(P(),y!==0&&J(),h.textContent=S):_&&((xt=t.refresh)==null||xt.call(t,_))}ht.visible=t.inside<0;const ot=t.radius;_t.position.set(-ot*.69,0,ot*.67),_t.rotation.y=-.78,mt.position.set(ot*.78,0,ot*.56)}function At(Q,ot){if(!_||t.inside>=0||Math.floor((ot-b)/1e3)%18<13)return;const K=qs(Q,w),xt=K==="fish"?_t.position:mt.position;return K==="wood"?[0,1,-t.radius*.84]:[xt.x*.9,1.18,xt.z*.9]}return{tap(Q){if(!ht.visible||u.disabled)return!1;const ot=Q.intersectObjects(ht.children,!0)[0];return ot?(B(0),c.querySelector(ot.object.parent===_t?"[data-life=fish]":"[data-life=mine]").click(),!0):!1},get active(){return c.open},show:B,update:ft,target:At,dispose(){clearTimeout(M),c.onclose=null,c.remove()}}}function a_({world:i,cam:t,ui:e,room:n,keys:s,joy:r,reset:o,garden:a,sun:c,stars:l,still:f,terrain:u,rim:p,woods:d,moon:g,make:v,note:m}){const h=document.createElement("div");h.id="islandTools",e.querySelector("output").after(h);const _=["walk","sky","weather"].map($=>{const vt=document.createElement("button");return vt.dataset.action=$,h.append(vt),vt}),[y,M,w]=_;M.title=A("切换时段，↻ 表示自动","Change time · ↻ means automatic"),w.title=A("切换天气，↻ 表示自动","Change weather · ↻ means automatic"),y.disabled=!a.walk;const S=new Z(0,1.37,3.55),x=new Z,E=new Z(0,1,0);let I=0,b=-.15,L=performance.now(),F=-1,C=-1,B="",z=0,k=0;const H=()=>Math.floor(Date.now()/6e4)%4,X=[A("晨曦","Dawn"),A("白昼","Day"),A("黄昏","Dusk"),A("夜晚","Night")],P=[15645074,8441582,10971810,1381440].map($=>new ie($)),J=[A("晴","Clear"),A("雨","Rain"),A("雪","Snow")],ht=v(new vs(36,64),2251143,0,-.56,0);ht.rotation.x=-Math.PI/2;const _t=[];for(let $=0;$<4;$++){const vt=v(new Al(1,1.008,96),8781814,0,-.535,0,!0);vt.rotation.x=-Math.PI/2,vt.material.transparent=!0,_t.push(vt)}const mt=new Float32Array(540);for(let $=0;$<mt.length;$++)mt[$]=Math.random()*18-9;const nt=new Oe;nt.setAttribute("position",new Un(mt,3));const ft=new Hf(nt,new yl({color:15137279,size:.056,transparent:!0,opacity:.78}));i.add(ft);const At=new xs(new Ge(1,10,7),new we({color:16772572,transparent:!0,opacity:.52,depthWrite:!1}),48),Q=new ve;for(let $=0;$<48;$++){const vt=Math.floor($/4),St=vt*2.4,Rt=15+vt%3*2,it=$%4;At.setMatrixAt($,Q.makeScale(1.9,.36+it%3*.32,1.1).setPosition(Math.sin(St)*Rt+it*.97,2+vt%5*.82,Math.cos(St)*Rt))}const ot=new xs(new _i(1,1),new we({color:11335167,transparent:!0,opacity:.49}),380);for(let $=0;$<380;$++){const vt=4.55+$*17%83/5;ot.setMatrixAt($,Q.makeRotationX(-Math.PI/2).scale(new Z(.08+$%8*.08,.028,1)).setPosition(Math.sin($*2.4)*vt,-.51,Math.cos($*2.4)*vt))}i.add(At,ot);const K=[ht,..._t,ft,At,ot],xt=i.children.find($=>$.isHemisphereLight);y.onclick=()=>{o(),a.walk(),a.walking&&(I=0,b=-.12,S.set(0,1.35,a.radius-.41),a.blocked(S.x,S.z)&&S.set(0,1.35,0)),m.textContent=a.walking?A("摇杆或 WASD 移动 · 拖动环顾 · 点房屋进入","Stick or WASD to move · Drag to look · Tap a home"):A("直接拖动物件 · 点选旋转","Drag items to move · Tap to rotate")},M.onclick=()=>{F=F===-1?(z+1)%4:F===H()?-1:(F+1)%4},w.onclick=()=>{C=C===-1?(k+1)%3:C===Math.floor(Date.now()/9e4)%3?-1:(C+1)%3};function q($){const vt=Math.min(.08,($-L)/1e3);L=$;const St=a.inside>=0,Rt=a.walking;z=F<0?H():F,k=C<0?Math.floor(Date.now()/9e4)%3:C;const it=[St,Rt,z,k,F,C,a.radius].join("/");if(it!==B){B=it,n.classList.toggle("islandWalk",Rt),e.classList.toggle("roaming",Rt),y.textContent=Rt?A("俯视","Overview"):A("漫游","Walk"),M.textContent=(F<0?"↻ ":"")+X[z],w.textContent=(C<0?"↻ ":"")+J[k],h.hidden=St,e.querySelector("h2").textContent="✧ "+(St?a.cabin.id==="cottage"?A("松果屋","Pine Lodge"):A("观星塔","Star Tower"):A("月湾小岛","Moon Bay Island"))+" ✧",ht.material.color.set([5020602,3515050,5925023,1520745][z]),At.material.color.set([16769206,16775152,16162230,5722765][z]);for(const Ft of[...u,...K])Ft.visible=!St;ft.visible=!St&&k>0,ft.material.size=k===1?.042:.091,l.visible=!St&&z!==1;const Et=a.radius/4.3;p.forEach(Ft=>Ft.scale.set(Et,Ft.geometry.type==="TorusGeometry"?Et:1,Et)),d.forEach(Ft=>{var Nt;(Nt=Ft.userData).original??(Nt.original=Ft.position.clone()),Ft.position.x=Ft.userData.original.x*Et*1.09,Ft.position.z=Ft.userData.original.z*Et*1.09}),c.intensity=St?2.6:[1.9,2.45,1.7,1.32][z],c.color.set(St?16770748:[16766362,16775135,16755846,10466815][z]),xt.intensity=St?2:k?1.48:1.9,g.material.color.set(z===1?16772511:16770762),i.fog.density=St?.007:(k===1?.033:.016)*(Rt?1:1/Et);for(const Ft of u)(Ft===g||Ft.userData.celestial)&&(Ft.position.z=-a.radius-2.2)}i.background.lerp(St?P[3]:P[z],f?1:1-Math.exp(-vt*2.5)),i.fog.color.copy(i.background);const Bt=f?0:$/1e3;if(!Rt&&!St&&!a.editing){const Et=f?0:Math.sin($/9500)*.085;g.rotation.y=Et}if(At.rotation.y=Bt*.009,ot.rotation.y=Bt*.012,ot.material.opacity=.33+.15*Math.sin(Bt*1.93),_t.forEach((Et,Ft)=>{const Nt=(Bt*.17+Ft*.25)%1;Et.scale.setScalar(a.radius+.2+Nt*3),Et.material.opacity=.5*(1-Nt)}),ft.visible&&!f){for(let Et=1;Et<mt.length;Et+=3)mt[Et]-=vt*(k===1?7:1.2),mt[Et]<-.5&&(mt[Et]+=9);nt.attributes.position.needsUpdate=!0,ft.rotation.y=Bt*(k===1?.04:.12)}if(t.aspect=innerWidth/innerHeight,t.clearViewOffset(),t.fov=Rt?71:42,Rt){const Et=Ft=>Number(s.has(Ft));I+=vt*1.85*(Et("ArrowLeft")-Et("ArrowRight")),x.set(r.x+Et("KeyD")-Et("KeyA"),0,r.y+Et("KeyS")-Et("KeyW")+Et("ArrowDown")-Et("ArrowUp")).clampLength(0,1).applyAxisAngle(E,I).multiplyScalar(vt*2.7);for(const Ft of["x","z"])S[Ft]+=x[Ft],(Math.hypot(S.x,S.z)>a.radius-.16||a.blocked(S.x,S.z))&&(S[Ft]-=x[Ft]);t.position.copy(S),t.rotation.set(b,I,0,"YXZ")}else{const Et=St||a.editing,Ft=St?3.6:a.radius+.23,Nt=Et?Math.max(2*Ft/(.66*t.aspect),Ft*5.5):Math.max(10,8.65/t.aspect)*a.radius/4.3,yt=Et?1.045:.39;t.position.set(0,(Et?.55:1)+Nt*Math.sin(yt),Nt*Math.cos(yt)),t.lookAt(0,Et?.55:1,0),innerHeight<=550&&t.aspect>1?t.setViewOffset(innerWidth,innerHeight,innerWidth*.21,0,innerWidth,innerHeight):Et&&t.setViewOffset(innerWidth,innerHeight,0,innerHeight*.055,innerWidth,innerHeight)}t.updateProjectionMatrix(),t.updateMatrixWorld()}return{frame:q,look($,vt){I-=$*.005,b=gs.clamp(b-vt*.005,-1.1,1.15)},activity($,vt){var St;return a.inside>=0?((St=a.cabin.room)==null?void 0:St.find(it=>(it==null?void 0:it.id)===(z===3?"bed":z===1?"desk":"seat")))?z===3?A("在云朵床上打盹","is napping on the cloud bed"):z===1?A("正在绘制星图","is charting the stars"):A("在贝壳椅上休息","is resting in the shell chair"):A("正在房间里探险","is exploring the room"):k===1?A("在听雨声","is listening to the rain"):k===2?A("在追逐小雪花","is chasing snowflakes"):z===3?A("在数星星","is counting stars"):$%2?A("正在海边散步","is strolling by the sea"):A("在寻找今天的第一束花","is looking for flowers")},routine($,vt){var St;if(a.inside>=0){const Rt=((St=a.cabin.room)==null?void 0:St.filter(Boolean))||[],it=Rt.find(Bt=>Bt.id===(z===3?"bed":z===1?"desk":"seat"))||Rt[$%Rt.length];return it?[it.pos[0]+($%2?.34:-.34)+Math.sin((it.angle||0)*Math.PI/4)*.43,z===3?.82:1.14,it.pos[1]+Math.cos((it.angle||0)*Math.PI/4)*.43+$%3*.39]:[Math.sin($*2.4)*1.67,.92,Math.cos($*2.4)*1.5]}if(k===2&&Math.floor(vt/6e3)%4===3){const Rt=$*2.4+(f?0:vt/1800);return[Math.sin(Rt)*a.radius*.65,1.3+.24*Math.sin(Rt*3),Math.cos(Rt)*a.radius*.65]}if(a.plots&&(z===3||k===1)&&Math.floor((vt+$*750)/6e3)%4!==1){const Rt=a.plots[0].flatMap((it,Bt)=>it?[Bt]:[]);if(Rt.length){const[it,Bt]=Zr({plots:a.plots},0,Rt[$%Rt.length]),Ft=(a.plots[0][Rt[$%Rt.length]].angle||0)*Math.PI/4;return[it+Math.sin(Ft)*.96+($%2?.42:-.42),.54,Bt+Math.cos(Ft)*.96]}}},dispose(){n.classList.remove("islandWalk"),o()}}}function sf(i,t){const e=(o,a,c,l,f,u,p,d=!1)=>{const g=new ae(new sn(l,f,u),d?new we({color:p}):new hn({color:p,roughness:.6}));return i.add(g),g.position.set(o,a,c),g};if(t==="room"||t==="tower"){for(let a=0;a<12;a++)e(0,-.09,a*.5-2.75,6,.18,.49,a%2?9791323:8937812);const o=t==="tower"?3557748:7030879;for(const a of[-2,2])e(a,1.42,-3,2,2.84,.12,o);for(const a of[.4,2.62])e(0,a,-3,2,a<1?.8:.42,.1,o);e(0,1.6,-3.08,2,1.64,.05,t==="tower"?7912959:16760455,!0);for(const a of[-1,1]){const c=t==="tower"?4343428:12341871;for(let l=0;l<3;l++)e(a*(1.01+l*.112),1.54,-2.85,.145,1.95-l*.08,.11,c).rotation.z=a*.065;e(a*1.13,1.22,-2.75,.41,.08,.09,16435324),e(a*2,1.72,-2.85,.24,.47,.19,16766064,!0);for(const l of[1.47,1.98])e(a*2,l,-2.85,.33,.08,.28,16435324);e(a*2,2.36,-2.84,.032,.72,.035,16435324);for(let l=0;l<5;l++)e(1.4*a,.038,-.45+l*.43,.18,.03,.055,15052704)}e(0,.81,-2.87,2.65,.11,.35,8867659);for(const a of[-1,0,1])e(a,1.62,-2.99,.07,1.7,.12,16435324);e(0,1.6,-3,2,.06,.13,16435324);for(const a of[-3,3])e(a,.32,0,.1,.64,6,o),e(a,.68,0,.16,.07,6,16435324),e(a,1.42,-3,.17,2.86,.19,8867659);e(0,2.87,-3,6.2,.13,.2,16435324),e(0,.012,.4,2.75,.022,2.3,4279684);for(const a of[-1,1])e(a*1.28,.03,.4,.035,.01,2.2,16435324)}else if(t.startsWith("totem")){const o=Number(t.at(-1)),a=[16764265,7929343,16745419,8764927,13800191,6946788,16750974][o];if(e(0,.15,0,.78,.3,.72,4337745),e(0,.33,0,.84,.08,.78,16435324),o>=5){for(const l of[-1,1]){const f=new ae(new Ee(.4,.025,6,28),new we({color:16435324}));f.position.y=.92,f.rotation.y=l*.7,f.rotation.x=l*.55,i.add(f)}const c=new ae(o===5?new pe(.27):new li(.25,1),new we({color:a}));c.position.y=.92,i.add(c)}else if(o===3){e(0,.89,-.31,.78,1.1,.14,a);for(let c=-2;c<=2;c++)e(c*.16,1.4-Math.abs(c)*.08,-.31,.11,.6,.11,a,!0);for(const c of[-.34,.34])e(c,.55,0,.12,.36,.72,16435324)}else{const c=new ae(new Ge(.28,16,12),new we({color:a}));c.position.y=1,i.add(c);for(let l=0;l<8;l++){const f=l*Math.PI/4;o===0?e(.32*Math.sin(f),.7,.32*Math.cos(f),.05,.5+l*.04,.05,16435324):e(.3*Math.sin(f),.66,.3*Math.cos(f),.15,.63,.15,o===4?16435324:o===1?8379370:9630871).rotation.z=-.65*Math.sin(f)}}}else if(t==="relic"){e(0,.12,0,.7,.24,.7,4337745),e(0,.29,0,.55,.1,.55,16435324),e(0,.84,0,.09,.95,.09,16435324,!0);for(const a of[.51,.7])e(.1,a,0,.25,.09,.09,16435324,!0);const o=new ae(new Ee(.24,.055,8,22),new we({color:16768895}));o.position.y=1.49,i.add(o),e(0,1.49,0,.14,.14,.14,8387327,!0).rotation.z=.785}else if(t==="orrery"||t==="tree"){e(0,.08,0,.55,.16,.55,4337745),e(0,.19,0,.45,.08,.45,16435324),e(0,.57,0,.09,.76,.09,16435324);const o=(a,c,l,f,u)=>{const p=new ae(a,new we({color:c}));return p.position.set(l,f,u),i.add(p),p};if(t==="orrery"){o(new Ge(.15,16,10),16771764,0,.95,0);for(let a=0;a<3;a++){const c=.26+a*.09,l=o(new Ee(c,.014,6,36),16435324,0,.95,0);l.rotation.set(.45+a*.52,a*.84,a*.3);const f=o(new Ge(.052,10,8),[16751055,8253183,10983935][a],0,0,0);l.add(f),f.position.set(c*Math.cos(a*2),c*Math.sin(a*2),0)}}else for(let a=0;a<14;a++){const c=a*2.4,l=.4-a*.023,f=.68+a*.061,u=e(0,f-.1,0,.034,.034,.034,16435324),p=new Z(Math.cos(c)*l,f-.65,Math.sin(c)*l);u.position.copy(p).multiplyScalar(.5),u.position.y+=.65,u.scale.y=p.length()/.034,u.quaternion.setFromUnitVectors(new Z(0,1,0),p.clone().normalize()),o(new pe(.12),[8388590,13020415,16763114][a%3],p.x,f,p.z).scale.y=1.65}}else if(t.startsWith("beacon")){const o=[10481663,16755928,5832676,16759396][Number(t.slice(-1))];for(let c=0;c<5;c++){const l=.66-c*.07;e(0,.13+.23*c,0,l,.23,l,c%2?4337745:15325103)}e(0,1.17,0,.68,.1,.68,16435324),e(0,1.42,0,.38,.4,.38,o,!0);for(const c of[-.23,.23])for(const l of[-.23,.23])e(c,1.42,l,.055,.4,.055,16435324);const a=new ae(new wn(.49,.42,6),new hn({color:4337745}));a.position.y=1.82,i.add(a),e(0,2.08,0,.1,.15,.1,o,!0)}else if(t==="tank"){e(0,.27,0,1.12,.54,.59,4337745),e(0,.84,0,1.08,.61,.52,1674665,!0);for(const o of[.54,1.16])e(0,o,0,1.14,.06,.61,16435324);for(const o of[-.52,.52])e(o,.84,.27,.045,.61,.045,16435324);for(let o=0;o<3;o++){const a=o*.29-.26,c=.78+.13*Math.sin(o*3.8);e(a,c,.278,.18,.09,.025,16767879,!0),e(a-.11,c,.28,.062,.062,.026,16748169,!0).rotation.z=.78}}else if(t==="clock"){e(0,.7,0,.61,1.4,.47,8867659),e(0,.4,.24,.26,.52,.04,4337745),e(0,.46,.28,.022,.43,.02,16435324),e(0,.29,.28,.13,.13,.03,16435324).rotation.z=.78,e(0,1.43,0,.71,.11,.52,16435324);const o=new ae(new vs(.246,24),new we({color:16770493}));o.position.set(0,1.04,.25),i.add(o),e(0,1.11,.27,.033,.16,.02,4337745),e(.06,1.04,.27,.145,.033,.02,4337745)}else if(t==="bed")e(0,.22,0,1.04,.4,1.35,8867659),e(0,.49,0,1.08,.2,1.36,16773338),e(0,.64,.19,1.1,.15,.9,8094669),e(0,.65,-.46,.77,.18,.32,16767715),e(0,.52,-.68,1.12,.92,.09,16435324);else if(t==="desk"){e(0,.69,0,1.09,.12,.77,8867659);for(const o of[-.44,.44])for(const a of[-.3,.3])e(o,.35,a,.09,.7,.09,16435324);e(0,.76,0,.73,.025,.45,16768409),e(.17,.78,0,.27,.018,.28,5204372).rotation.y=.55}else if(t==="shelf"){e(0,.88,-.17,1.19,1.76,.13,4337745);for(const o of[-.61,.61])e(o,.88,0,.08,1.76,.41,8867659);for(let o=0;o<4;o++)if(e(0,.1+o*.53,0,1.32,.09,.42,16435324),o<3)for(let a=0;a<6;a++)e(-.47+.18*a,.34+o*.53,.05,.157,.33+a%3*.05,.28,[10016712,13260656,4351896][(o+a)%3])}else if(t==="seat"){e(0,.24,0,.69,.46,.62,4337745),e(0,.51,0,.7,.14,.62,16030632);for(let o=-2;o<=2;o++)e(.14*o,.77,-.29,.145,.66-.06*Math.abs(o),.16,16760753).rotation.z=-o*.095}else{e(0,.07,0,.42,.14,.42,8867659),e(0,.59,0,.08,1.16,.08,16435324);const o=new ae(new Ge(.29,18,12),new we({color:16770469}));if(t!=="light"){const c={winter:10678271,spring:16752076,summer:4386748,fall:16745545}[t];o.material.color.setHex(c);for(let l=0;l<6;l++)e(.27*Math.cos(l*1.047),1.22+.27*Math.sin(l*1.047),0,.124,.124,.11,c,!0).rotation.z=.78}o.position.y=1.22,i.add(o);const a=new ae(new Ee(.36,.025,6,24),new we({color:16435324}));a.position.y=1.22,a.rotation.x=1.1,i.add(a)}}function l_(i,t,e,n){let s;function r(c,l){const f=c.intersectObjects(i.children,!0).find(g=>{var v;return(v=g.object.parent)==null?void 0:v.userData.handle});if(!f)return;const u=f.object.parent,[p,d]=u.userData.handle;s={group:u,row:p,i:d,inside:l,plane:new Pn(new Z(0,1,0),-f.point.y),offset:u.position.clone().sub(f.point),origin:u.position.clone()}}function o(c,l){if(!s)return;const f=c.ray.intersectPlane(s.plane,new Z);if(!f)return;f.add(s.offset);const u=[f.x,f.z].map(p=>Math.round(p*100)/100);s.valid=ro(l,s.row,s.i,u,s.inside),s.group.position.set(u[0],s.valid?0:.24,u[1]),s.to=u,t(s.valid?A("松开放置","Release to place"):A("此处放不下，松开撤回","No space here. Release to undo."))}function a(c){if(!s)return!1;const{row:l,i:f,group:u,inside:p,to:d,origin:g,valid:v}=s;return u.position.copy(g),s=null,!c&&v?(n(l,f),e(m=>{if(!ro(m,l,f,d,p))return!1;const h=p<0?m.plots[l][f]:m.plots[0][p].room[f];return h?(h.pos=d,!0):!1},A("已移动","Moved"))):c||t(A("已放回原位","Returned to the original spot")),!0}return{start:r,move:o,finish:a,get active(){return!!s}}}function c_({ui:i,note:t,world:e,make:n,orb:s,glow:r,dispose:o,ping:a,pets:c,routeWeek:l}){const f=i.querySelector("section"),u=document.createElement("output");u.id="supplies",i.querySelector("div").after(u);const p=document.createElement("div"),d=document.createElement("div");p.id="projects",d.id="workbench",f.prepend(p,d);const g=[A("建屋","Build"),A("花圃","Plant"),A("装饰","Decor"),A("奇遇","Tales")];let v=-1,m=0,h,_=!1,y=-1,M=-1,w=-1,S=!1;const x=()=>v>=0&&v<3||w>=0,E=new Le;e.add(E);const I=A("收集梦境碎片、穿越星门或完成剧情，带回更多材料。","Collect fragments, cross gates or finish a dream for supplies."),b=A("无法保存，请检查浏览器存储空间。","Check your browser storage to save."),L=q=>t.textContent=q;try{h=Mn()}catch{_=!0,L(b)}const F=(q,$,vt,St)=>{const Rt=document.createElement("button");return Rt.textContent=$,Rt.onclick=vt,St&&(Rt.dataset.action=St),q.append(Rt),Rt},C=g.map((q,$)=>F(p,q,()=>{v=v===$?-1:$,m=0,v>=0&&v<3&&(m=Math.max(0,h.plots[v].findIndex(vt=>!vt))),nt(),ft()},"tab"+$));if(_)return p.hidden=!0,h={level:0},{update(){},target(){},tap(){},feast(){},inside:-1,radius:4.3};const B=document.createElement("button");B.id="starterTask",f.prepend(B);const z=pu(f,l,q=>{h=q,nt()}),k=f.querySelector(".weekBtn"),H=jx(h);H&&L(H),B.onclick=()=>{const q=so(h);q<0||(q===2&&(v=3,m=0),mt($=>e_($,q),[A("松果屋建好了！","Your lodge is ready!"),A("窗台上多了一封信。","A letter appeared on the sill."),A("已领取 20 月币和 3 星砂！","Received 20 coins and 3 dust!")][q]))};const X=l_(E,L,mt,(q,$)=>{v=q,m=$}),P=F(p,"",()=>{v=v===4?-1:4,nt(),ft()},"expand"),J=q=>{w=q,v=0,m=0,S=!1,nt(),ft(),L(A("拖动家具摆放，点击选中","Drag furniture to place it. Tap to select."))};function ht(){w=-1,v=-1,S=!1,nt(),ft(),L(A("返回小岛","Back on the island"))}const _t=q=>A(Hs[q][1],Hs[q][2]);function mt(q,$){const vt=cn(q);if(!vt){L(vt===!1?b:I);return}h=vt,a(784),L($),nt(),ft()}function nt(){var Nt,yt;X.finish(!0);const q=so(h);if(k.hidden=q>=0||w>=0||v>=0,k.hidden||z(h),B.hidden=w>=0||v>=0||q<0,q>=0&&(B.textContent=n_(q,h)),p.hidden=w>=0,i.classList.toggle("interior",w>=0),P.textContent=A("扩建","Grow"),u.textContent=gu.map((at,bt)=>["♧","◊","✧"][bt]+" "+A(...at)+" "+h.bag[bt]).join("　"),C.forEach((at,bt)=>at.setAttribute("aria-pressed",String(bt===v))),C[3].textContent=g[3]+" "+h.events.length+"/3",d.replaceChildren(),d.hidden=v<0,f.classList.toggle("working",v>=0),v<0)return;const $=document.createElement("div");d.append($);function vt(at){m=(m+at+St)%St,nt(),ft()}const St=w>=0?kl.length:v===4?1:v===3?wo.length:h.plots[v].length;F($,"‹",()=>vt(-1),"prev").ariaLabel=A("上一个","Previous");const Rt=document.createElement("strong");$.append(Rt),Rt.textContent=v===4?A("岛屿","Island")+" Lv."+(1+(h.level||0)):(w>=0?A("家具","Furniture"):g[v])+"　"+(m+1)+" / "+St,F($,"›",()=>vt(1),"next").ariaLabel=A("下一个","Next"),F($,"×",()=>{if(w>=0)return ht();v=-1,nt(),ft()},"close").ariaLabel=A("关闭","Close");const it=document.createElement("small");if(d.append(it),v===4){$.querySelectorAll("button").forEach((bt,U)=>bt.hidden=U<2);const at=xu[h.level||0];it.textContent=at?A("增加一栋房屋、一块花圃和一件装饰的空间","Adds space for a home, a garden bed and a decoration."):A("已扩建到最大面积","Your island is fully expanded."),at&&(F(d,A("扩建 · ","Expand · ")+zi(at),()=>mt(vu,A("新岸线升起了！","A new shoreline rises!")),"grow").disabled=at.some((bt,U)=>bt>h.bag[U]));return}const Bt=()=>F(d,A("↻ 旋转","↻ Rotate"),()=>mt(at=>{const bt=w>=0?at.plots[0][w].room[m]:at.plots[v][m];return bt?(bt.angle=((bt.angle||0)+1)%8,!0):!1},A("已旋转 45°","Rotated 45°")),"rotate");if(w>=0){const at=h.plots[0][w],bt=(Nt=at.room)==null?void 0:Nt[m];if(it.textContent=_t(at.id)+" · "+(bt?A(...Vn[bt.id]):A("选择家具后拖动摆放","Choose a piece, then drag to place.")),bt)Bt(),F(d,A("收起","Remove"),()=>mt(U=>{const Zt=U.plots[0][w].room[m];return Zt?(Vn[Zt.id][3]&&Ce(U,Zt.id,1),U.plots[0][w].room[m]=null,!0):!1},A("已收起","Removed")),"remove");else for(const[U,Zt]of Object.entries(Vn))Zt[3]&&!Di(h,U)||F(d,A(...Zt),()=>mt(Kt=>{var ne;const Wt=(ne=Kt.plots[0][w]).room??(ne.room=Array(kl.length).fill(null)),Tt=Mu(Kt,0,m,w,U);if(Wt[m]||!Tt)return!1;if(Zt[3]){if(!Di(Kt,U))return!1;Ce(Kt,U,-1)}return Wt[m]={id:U,pos:Tt},!0},A("已摆放","Placed")),U);F(d,A("出门","Outside"),ht,"outside");return}if(v===3){const at=h.events.find(Zt=>Zt.which===m),bt=wo[m],U=[A("建好房屋，等伙伴回家休息。","Build a home and wait for a resident to rest."),A("留一朵盛开的花，等伙伴来访。","Leave a flower in bloom for a visitor."),A("摆放装饰，等两位伙伴相聚。","Place a decoration and let two friends meet.")];it.textContent=at?at.actors.map(me).join(" × ")+" · "+A(bt[0],bt[1])+" — "+A(bt[2],bt[3])+" +"+zi(bt[4]):"◇ "+U[m];return}const Et=h.plots[v][m];function Ft(at,bt,U){return F(d,bt,()=>mt(Zt=>oa(Zt,v,m,at),U),at)}if(Et)if(v===1){it.id="growing";const at=wi(Et);it.textContent=_t(Et.id)+" · "+(at?A("盛开","In bloom"):Math.ceil((Et.due-Date.now())/1e3)+" s")+(Et.tended?A(" · 伙伴照料 −15 秒"," · Tended −15 s"):"");const bt="+"+zi(Et.id==="lily"?[0,3,1]:[2,1,1]);at?Ft("harvest",A("收获 ","Harvest ")+bt,bt):Ft("water",Et.water?A("已浇水","Watered"):A("浇水 −30 秒","Water −30 s"),A("嫩芽舒展开了。","The leaves unfurl.")).disabled=!!Et.water}else{const at=zi(Hs[Et.id][3]);if(it.textContent=_t(Et.id)+" · "+A("拖动或点空地移动","Drag or tap empty ground"),Bt(),v===0&&F(d,A("进屋","Enter"),()=>J(m),"enter"),(yt=Et.room)!=null&&yt.some(Boolean)){it.textContent+=A(" · 拆除前请收起家具"," · Remove furniture before reclaiming");return}Ft("store",A("拆回材料 ","Reclaim ")+at,"+"+at)}else{it.textContent=I;for(const[at,[bt,,,U]]of Object.entries(Hs)){if(bt!==v)continue;const Zt=Ft(at,_t(at)+" · "+zi(U),_t(at)+" ✧ "+A("已放置","Placed"));Zt.disabled=U.some((Kt,Wt)=>h.bag[Wt]<Kt)}}}function ft(){var Bt;if(o(E),E.clear(),w>=0){const Et=h.plots[0][w],Ft=new Le;E.add(Ft),sf(Ft,Et.id==="cottage"?"room":"tower");for(const Nt of[-2,2])r(Ft,16758384,1.7,1.68,.74).position.set(Nt,1.68,-2.72);(Bt=Et.room)==null||Bt.forEach((Nt,yt)=>{if(!Nt)return;const at=new Le;if(E.add(at),at.position.set(Nt.pos[0],0,Nt.pos[1]),at.rotation.y=(Nt.angle||0)*Math.PI/4,at.userData.handle=[0,yt],sf(at,Nt.id),Nt.id==="light"&&r(at,16764800,1.6,1.2,.76),yt===m){const bt=new ae(new Ee(Vn[Nt.id][2],.025,6,32),new we({color:7929855}));bt.rotation.x=Math.PI/2,bt.position.y=.065,at.add(bt)}});return}let q,$=null;const vt=Et=>(Et.userData.plot=$,q?(Et.position.sub(q.position),q.add(Et)):E.add(Et),Et),St=(...Et)=>vt(s(...Et)),Rt=(Et,Ft,Nt,yt,at,bt)=>vt(n(new De(yt,yt*1.15,at,10),bt,Et,Ft,Nt)),it=16763765;h.plots.forEach((Et,Ft)=>Et.forEach((Nt,yt)=>{const[at,bt]=Zr(h,Ft,yt);q=new Le,E.add(q),q.position.set(at,0,bt),q.rotation.y=((Nt==null?void 0:Nt.angle)||0)*Math.PI/4,Nt&&(q.userData.handle=[Ft,yt]),$=[Ft,yt];const U=h.plots[Ft][yt],Zt=Ft===v&&yt===m;if((Zt||!U&&v===Ft)&&(vt(n(new Ee([.87,.53,.52][Ft],Zt?.045:.015,5,32),Zt?8454143:it,at,.09,bt,!0)).rotation.x=Math.PI/2),!!U)if(Ft===0){const Kt=U.id==="observatory",Wt=Kt?1.82:1.16;Rt(at,Wt/2,bt,.64,Wt,Kt?5334686:11693157);for(const ne of[.1,Wt])Rt(at,ne,bt,.71,.085,it);if(Kt)St(.71,3575219,at,Wt,bt).scale.y=1.03,vt(n(new Ee(.53,.035,6,28),it,at,Wt+.69,bt,!0)).rotation.z=.5;else for(let ne=0;ne<3;ne++)vt(n(new wn(1-.2*ne,.86,10),[4732788,8474777,13137308][ne],at,Wt+.39+ne*.33,bt));St(.095,it,at,Wt+1.51,bt,!0);const Tt=St(.3,it,at,.38,bt+.62,!0);Tt.scale.set(.8,1.55,.4),r(Tt,it,1.9,0,.8);for(const ne of[-.46,.46])St(.11,it,at+ne,Wt-.29,bt+.46,!0)}else if(Ft===1){Rt(at,.08,bt,.44,.17,9918068);const Kt=wi(U),Wt=U.id==="lily",Tt=Kt?.77:U.water?.52:.33;Rt(at,Tt/2,bt,.04,Tt,6344864);for(const $t of[-1,1])St(.19,5952660,at+$t*.15,.28,bt).scale.set(1,.4,.52);const ne=Wt?16756191:8584683;if(Kt)for(let $t=0;$t<6;$t++){const N=$t*Math.PI/3,R=St(.138,ne,at+Math.cos(N)*.21,Tt+Math.sin(N)*.19,bt,!0);R.scale.set(Wt?1.45:1,Wt?.72:1.55,.8),R.rotation.z=N}const Lt=St(.14,Kt?it:ne,at,Tt,bt+.06,!0);Kt&&r(Lt,ne,1.7,0,.8)}else{const Kt=U.id==="crystal";if(Rt(at,.54,bt,.045,1.08,it),St(.08,16764531,at,.64,bt+.16,!0).scale.set(.6,1.25,1.65),U.id==="chime"){Rt(at,1.16,bt,.39,.09,it);for(let Tt=-1;Tt<=1;Tt++)Rt(at+Tt*.23,.85,bt,.034,.65-.17*Math.abs(Tt),8519679)}else{const Tt=Kt?7728895:it,ne=vt(n(Kt?new pe(.37):new Ge(.253,12,8),Tt,at,1.13,bt,!0));ne.scale.y=1.37,r(ne,Tt,2.25,0,.94)}}})),q=null,$=null;for(const Et of h.events)if(Et.which===2&&(vt(n(new Ee(.72,.032,6,40),it,0,1.19,0,!0)).rotation.x=1.2),Et.which===1)for(let Ft=0;Ft<9;Ft++)St(.044,16449400,Math.sin(Ft*2.4)*1.94,.6+.54*Math.sin(Ft),1.6+.5*Math.cos(Ft),!0);M=h.plots[1].map(Et=>+wi(Et)).join("")}nt(),ft();const At=performance.now();function Q(q){var Rt;const $=q.intersectObjects(E.children,!0).find(it=>{var Bt;return((Bt=it.object.parent)==null?void 0:Bt.userData.handle)||it.object.userData.plot});if(!$){if(!x()||!(w>=0?(Rt=h.plots[0][w].room)==null?void 0:Rt[m]:h.plots[v][m]))return;const Bt=q.ray.intersectPlane(new Pn(new Z(0,1,0),0),new Z);if(!Bt)return;const Et=[Bt.x,Bt.z];if(!ro(h,v,m,Et,w)){L(A("这里没有足够的空间","Not enough space here"));return}mt(Ft=>{var yt;const Nt=w>=0?(yt=Ft.plots[0][w].room)==null?void 0:yt[m]:Ft.plots[v][m];return!Nt||!ro(Ft,v,m,Et,w)?!1:(Nt.pos=Et,!0)},A("已移动","Moved"));return}const[vt,St]=$.object.parent.userData.handle||$.object.userData.plot;if(S&&vt===0)return J(St);S=!1,v=vt,m=St,nt(),ft()}function ot(){const q=new Date().toDateString();if(!h.plots[0].some(Boolean)||h.daily===q||!c().length)return;const $=c()[0].name,vt=cn(St=>St.daily===q||!St.plots[0].some(Boolean)?!1:(St.daily=q,St.bag[1]++,St.bag[2]++,!0));vt?(h=vt,nt(),L(me($)+A("分享星果，送来今日礼物 · 月露 +1 · 星砂 +1"," shared star fruit. Daily gift · Dew +1 · Dust +1"))):vt===!1&&L(b)}function K(q,$){const vt=Math.floor(Math.max(0,q-At)/6e3)%4;if(vt===3)return;const St=h.plots[vt],Rt=St.flatMap((Nt,yt)=>Nt?[yt]:[]);if(!Rt.length)return;const it=Rt[(vt===2?Math.floor($/2):$)%Rt.length],[Bt,Et]=Zr(h,vt,it),Ft=(St[it].angle||0)*Math.PI/4;return vt===0?[Bt+Math.sin(Ft)*1.1+($%2?1:-1)*.42,.6,Et+Math.cos(Ft)*1.1]:[Bt+($%2?1:-1)*(.47+.2*Math.floor($/2)),vt===0?.62:1.3,Et+(vt===0?1.03:.35)]}function xt(q,$){if(X.active||w>=0)return;const vt=Math.floor(q/1e3);if(vt===y)return;y=vt;const St=Math.max(0,q-At),Rt=c().map(Ft=>Ft.name),it=Math.floor(St/6e3)%4;if(!$&&Rt.length&&St%6e3>1900&&it<3){const Ft=h.plots[1].findIndex(Nt=>Nt&&!Nt.tended&&!wi(Nt));if(it===1&&Ft>=0&&mt(Nt=>oa(Nt,1,Ft,"tend"),me(Rt[0])+A("帮花圃浇了水。"," watered the garden.")),!(it===0&&St<24e3&&so(h)===1)&&!h.events.some(Nt=>Nt.which===it)&&h.plots[it].some(Nt=>Nt&&(it!==1||wi(Nt)))&&(it!==2||Rt.length>=2)){const Nt=wo[it];mt(yt=>af(yt,it,Rt),"✧ "+A(Nt[0],Nt[1])+" · "+A(Nt[2],Nt[3])+" +"+zi(Nt[4]))}}M!==h.plots[1].map(Ft=>+wi(Ft)).join("")&&(ft(),nt());const Bt=d.querySelector("#growing"),Et=h.plots[1][m];Bt&&Et&&!wi(Et)&&(Bt.textContent=Bt.textContent.replace(/\d+ s/,Math.ceil((Et.due-Date.now())/1e3)+" s"))}return{target:K,update:xt,tap:Q,feast:ot,drag:X,move(q){X.move(q,h)},refresh(q){h=q,nt()},get editing(){return x()},get inside(){return w},get walking(){return S},get radius(){return _u(h)},get plots(){return h.plots},get cabin(){return h.plots[0][w]},walk(){S=!S,v=-1,nt(),ft()},blocked(q,$){return h.plots[0].some((vt,St)=>{if(!vt)return!1;const[Rt,it]=Zr(h,0,St);return Math.hypot(q-Rt,$-it)<.88})}}}function f_(i,t,e,n,s,r,o,a,c,l,f){const u=new fr,p=new ln(42,1,.1,80);u.background=new ie(1381440),u.fog=new ws(3154003,.036),u.add(new hr(16772863,8939770,2));const d=new Ss(16772016,2.3);d.position.set(-4,7,4),u.add(d);const g=(K,xt,q,$,vt,St=!1)=>{const Rt=new ae(K,St?new we({color:xt}):new hn({color:xt}));return Rt.position.set(q,$,vt),u.add(Rt),Rt},v=(K,xt,q)=>g(new De(K,K*.92,.22,64),q,0,xt,0),m=(K,xt,q,$,vt,St)=>g(new Ge(K,20,12),xt,q,$,vt,St),h=16766615;v(4.4,-.32,5720451),v(4.3,-.15,3372407);for(const K of[1.05,4.29])g(new Ee(K,.035,6,80),h,0,.01,0,!0).rotation.x=Math.PI/2;const _=[u.children[2],u.children[3],u.children[5]];v(1,.01,3775424);const y=m(1.12,16770748,0,3,-5,!0);e(y,h,7,0,.88);for(const K of[1.45,1.58])g(new Ee(K,.014,6,80),h,0,3,-5,!0);for(const K of u.children.slice(u.children.indexOf(y)))K.userData.celestial=!0;const M=n(u,950,9,8,16769195,.08);for(let K=0;K<13;K++){const xt=K*.31-.3,q=Math.cos(xt)*3.82,$=-Math.sin(xt)*3.82,vt=.6+K*7%5*.19;g(new De(.045,.11,vt),7753847,q,vt/2,$),m(.55,K%2?9788065:3438978,q,vt,$).scale.y=1.3,m(.34,14323112,q-.28,vt+.32,$+.15)}const w=u.children.slice(u.children.indexOf(M)+1),S=m(.15,16756067,0,.65,0,!0);e(S,h,1.7,0,.95);for(let K=0;K<8;K++){const xt=K*Math.PI/4,q=m(.15,16754887,.38*Math.sin(xt),.29,.38*Math.cos(xt));q.scale.set(.85,.45,1.85),q.rotation.order="YXZ",q.rotation.y=xt,q.rotation.x=-.28}const x=new xs(new pe(.065),new we,160);u.add(x);for(let K=0;K<x.count;K++){const xt=3.15+.88*Math.abs(Math.sin(K*7));x.setMatrixAt(K,new ve().makeTranslation(xt*Math.cos(K*2.4),.1+.09*Math.sin(K),xt*Math.sin(K*2.4))),x.setColorAt(K,new ie([16756703,16769689,9108462][K%3]))}const E=u.children.slice(2);_.push(x);const I=document.createElement("div");I.id="haven",I.innerHTML='<h2>✧　月湾家园　✧</h2><div></div><section style="position:static;transform:none"><p aria-live="polite"></p><button>召集</button><button>星契组队</button><button>下一组</button><button>回馆</button></section>',i.append(I);const[b,L,F,C]=I.querySelectorAll("button"),B=I.querySelector("p"),z=hs(),k=cr(z),H=[...new Set([...k,...Object.keys(z.friends).filter(K=>fn(K,z).unlocked)])];let X=0,P=[],J=0;const ht=K=>K.traverse(xt=>{var q,$;xt.isInstancedMesh&&xt.dispose(),(q=xt.geometry)==null||q.dispose(),($=xt.material)==null||$.dispose()});function _t(){for(const xt of P)u.remove(xt),ht(xt);P=H.slice(X,X+6).map(xt=>{const q=ys(xt,u,null,e,fn(xt,z));return q.name=xt,q.scale.setScalar(2.3),q});const K=aa(k,z);I.querySelector("div").textContent=H.length+" 位居民　"+(K?k.join(" × ")+" · "+K.rank:"轻触星灵，听听它的心事"),B.textContent=P.length?P.map(xt=>xt.name).join("　"):"在两场梦里结识同一位伙伴，积累 5 ♥ 后入住",F.hidden=H.length<=6,b.hidden=!P.length,Jr(I)}_t();const mt=c_({ui:I,note:B,world:u,make:g,orb:m,glow:e,dispose:ht,ping:r,pets:()=>P,routeWeek:f}),nt=a_({world:u,cam:p,ui:I,room:i,keys:a,joy:c,reset:l,garden:mt,sun:d,stars:M,still:s,terrain:E,rim:_,woods:w,moon:y,make:g,note:B}),ft=o_({ui:I,garden:mt,world:u,names:H,ping:r,reset:l,still:s,note:B});F.onclick=()=>{X=X+6>=H.length?0:X+6,_t()},b.onclick=()=>{J=performance.now()+6500,r(784),B.textContent=P.map(K=>K.name).join("、")+"围在月泉边分享星果。",Jr(B),mt.feast()},L.onclick=()=>{o(),Su()},C.onclick=o;const At=new Il,Q=new Z;function ot(K){return At.setFromCamera(new qt(K.clientX/innerWidth*2-1,1-K.clientY/innerHeight*2),p),At}return{start(K){var xt;mt.walking||(xt=mt.drag)==null||xt.start(ot(K),mt.inside)},move(K,xt,q,$){var vt;mt.walking?nt.look(xt,q):$>=6&&((vt=mt.move)==null||vt.call(mt,ot(K)))},finish(K){var xt;(xt=mt.drag)==null||xt.finish(K)},tap(K){if(At.setFromCamera(new qt(K.clientX/innerWidth*2-1,1-K.clientY/innerHeight*2),p),mt.editing&&mt.inside<0)return mt.tap(At);const xt=At.intersectObjects(P,!0)[0];if(!xt)return ft.tap(At)||mt.tap(At);let q=xt.object;for(;q.parent!==u;)q=q.parent;q.userData.happy=performance.now()+2e3,r(660);const $=P.find(St=>St!==q),vt=$&&aa([q.name,$.name],z);B.textContent=vt!=null&&vt.count?q.name+"「和"+$.name+"一起走过 "+vt.count+" 场梦了。下次去"+vt.site+"吧！」":q.name+"「"+fn(q.name,z).voice+"」",Jr(B),(mt.inside>=0||mt.walking)&&(B.textContent=me(q.name)+" · "+nt.activity(P.indexOf(q),performance.now())),$&&($.userData.happy=performance.now()+1500)},frame(K){ft.update(),ft.active||mt.update(K,K<J),nt.frame(K);const xt=s?0:K*.001;S.position.y=.64+.08*Math.sin(xt*2),S.scale.setScalar(K<J?1.8:1),M.rotation.y=xt*.035,P.forEach((q,$)=>{const vt=K<J&&mt.inside<0,St=K<q.userData.happy,Rt=$*6.283/P.length+1.57+xt*.36,it=(xt+$*.28)%24,Bt=it>18&&!vt,Et=it>11&&!Bt&&!vt,Ft=Bt?($%2?2:-2)+(Math.floor($/2)-1)*.55:Et?$%2?.57:-.57:Math.sin(Rt)*(vt?1.28:2.32),Nt=Bt?-.72+Math.floor($/2)*.44:Et?1.7-Math.floor($/2)*1.48:Math.cos(Rt)*(vt?1.28:2),yt=(Bt?.42:1.02)+(St?.65:0)+Math.sin(xt*(Et?6:2)+$)*.12,at=!vt&&(ft.target(q.name,K)||nt.routine($,K)||mt.target(K,$));q.scale.setScalar(mt.inside>=0?1.57:2.3),at&&mt.inside>=0&&(at[0]=gs.clamp(at[0],-2.6,2.6),at[2]=gs.clamp(at[2],-2.6,2.6)),q.position.lerp(at?Q.set(at[0],at[1]+(St?.65:0)+Math.sin(xt*2)*.08,at[2]):Q.set(Ft,yt,Nt),s||!q.userData.ready?1:.055),q.userData.ready=!0,q.rotation.y=Et||vt?-Math.sign(Ft)*1.12:Math.sin(Rt)*.36,at&&(q.rotation.y=$%2?-1:1),q.rotation.z=(at?at[1]<1:Bt)?1.02:Math.sin(xt*3+$)*.13}),t.render(u,p)},dispose(){ft.dispose(),nt.dispose(),ht(u),I.remove()}}}function u_(i,t,e,n){const s=document.createElement("div");s.id="quest",s.innerHTML='<div class="chapter"></div><button id="journey"></button><div id="choice" hidden><button>Keep</button><button>Release</button></div><div id="reply" role="status"></div>',i.append(s);const[r,o,a,c]=s.children,l=document.createElement("div");l.id="seal";const f=document.createElement("div");l.append(f);for(const m of t.symbols){const h=document.createElement("button");h.textContent=m,h.onclick=()=>{t.rune(m,e),v()},l.append(h)}const u=document.createElement("button");u.id="cast",u.onclick=()=>{n(),t.cast(e),v()},c.before(l,u);const p=(m,h)=>{h=me(h),m.textContent!==h&&(m.textContent=h)},d=document.createElement("div");d.id="conversation",d.setAttribute("role","dialog"),i.append(d),d.hidden=!0;let g=null;const v=()=>{var y,M,w;const m=t.talk.current;if(m!==g&&(g=m,d.hidden=!m,i.classList.toggle("talking",!!m),d.replaceChildren(),m)){n(),t.stop();const S=document.createElement("strong"),x=document.createElement("p");S.textContent="✧　"+m.name+(m.rank?"　"+m.rank:""),x.textContent=m.line,d.append(S,x),m.options.forEach(([E],I)=>{const b=document.createElement("button");b.textContent=E,b.onclick=()=>{t.talk.current===m&&(e(620+I*100),t.talk.choose(I),v())},d.append(b)}),Jr(d),d.scrollTop=0,d.querySelector("button").focus({preventScroll:!0})}if(m)return;const h=t.step;p(r,"✧ "+t.title+"　"+Math.min(t.index+1,t.steps.length)+" / "+t.steps.length);const _=t.talk.partner;if(u.hidden=!_||!h||t.nearby&&!t.locked||!t.locked&&t.guide,u.hidden||p(u,t.talk.pair?"♢ "+t.talk.pair.names.join(" × ")+" · "+(t.talk.pair.count>=3?"三术合一":t.talk.pair.name):"✧ "+t.talk.visitor+" · "+(t.locked?((y=_.form)==null?void 0:y.id)==="moon"?"月读解印":"点亮一纹":((M=_.form)==null?void 0:M.id)==="wind"?"乘风追踪":((w=_.form)==null?void 0:w.id)==="bloom"?"花域寻踪":"星术引路")),l.hidden=!t.locked,t.locked&&p(f,"Tap in order　"+t.code.map((S,x)=>x<t.progress?"✓":S).join("  ")),o.hidden=!h||t.locked,a.hidden=!!h||!!t.answer,h){const S=h.prompt;p(o,t.nearby?"✦ "+S+" · Act":t.guide?"Stop · "+S:"Go to "+h.label+"　"+t.distance),o.classList.toggle("ready",t.nearby)}p(c,t.message||(!h&&!t.answer?"Where should the starlight go?":"")),s.hidden=!!t.answer&&!t.message};return o.onclick=()=>{n(),t.act(e),v()},a.children[0].onclick=()=>{t.finish("keep",e),v()},a.children[1].onclick=()=>{t.finish("release",e),v()},{update:v,activate:()=>{o.hidden||o.click()}}}const h_=/小魔女|魔法师|巫师|女巫|星术师|王子|公主|女王|国王|小精灵|精灵|旅人|探险家|水手|妈妈|爸爸|奶奶|爷爷|朋友|同学|姐姐|妹妹|哥哥|弟弟|陌生人|小女孩|小男孩|老师|外婆|外公|伙伴|小孩|孩子/g,d_=/[黑白橙橘金灰]?(?:色的?|小)?(?:狐狸|猫咪|猫(?!头鹰)|狗狗|狗|兔子|兔)/g,p_=/猫头鹰|夜枭|白鹿|小鹿|梅花鹿|鹿|鲸鱼|鲸|海豚/g,m_=/跳舞|起舞|旋转|挥手|招手|奔跑|跑步|追赶|追逐|逃跑|跳跃|蹦跳|跳起来|鞠躬|低头|哭泣|哭了|睡着|睡觉|打盹|躲藏|带路|跟随|点头|唱歌|飞翔|飞舞|飞行|飞起来/g,g_=/(?:没有|并没有|并未|并不|不会|没|别|不再|从未|不是|不想|不敢|无法|不能|不)(?:一只|一个|在|再|任何|看到|看见|正在|了|地)*$/,sl=i=>{var t;return((t=i.match(/猫头鹰|狐狸|猫|狗|兔|鹿|鲸|海豚/))==null?void 0:t[0])||i};function x_(i){var v,m;const t=i.replace(/(?:没有|没|并无|不存在|未曾)(?:看见|看到|遇到|遇见|出现)?(?:一只|一个|任何|了)?(?:猫头鹰|白鹿|小鹿|鹿|白狐狸|狐狸|小猫|猫|狗|兔子|鲸鱼|灯塔|城堡|木屋|神社|下雨|下雪|妈妈|爸爸|妹妹|哥哥)/g,""),e=[...new Set(t.match(h_)||[])].slice(0,4),n=[...new Set(t.match(d_)||[])].slice(0,3),s=[...e,...n,...t.match(p_)||[]].sort((h,_)=>_.length-h.length),r=new RegExp([...s,"我们","我","她","他","它"].join("|"),"g"),o=new Map;let a=[],c,l;for(const h of t.split(/[，。！？、；,!?\n]|然后|接着|后来|最后|随后/)){const _=[...h.matchAll(r),...h.matchAll(m_)].sort((M,w)=>M.index-w.index);let y=-1;for(const M of _){const w=M[0],S=h.slice(0,M.index);if(!g_.test(S))if(s.includes(w)||/^(我|我们|他|她|它)$/.test(w)){let x=w;if(w==="它"&&(x=l),(w==="他"||w==="她")&&(x=c),e.includes(x)?c=x:s.includes(x)&&(l=x),w==="我们"){a=e;continue}if(!x)continue;a=y>=0&&/^(和|与|跟|还有)$/.test(h.slice(y,M.index))?[...a,x]:[x],y=M.index+w.length}else for(const x of a){if(x==="我")continue;const E=sl(x);o.has(E)||o.set(E,[]),o.get(E).push(w)}}}const f=/丢失|遗失|弄丢|丢了|找不到|寻找|找回|搜寻|藏着|藏起/.test(t),u=/迷路|受伤|走散|被困|害怕|哭泣|救出|救了|救下/.test(t),p=(v=t.match(/钥匙|项链|花束|戒指|贝壳|羽毛|信封|[一封]信(?!号)|宝石|星星|月亮|灯笼|提灯|愿灯|水晶|铃铛|蝴蝶|花瓣/))==null?void 0:v[0],d=p!=null&&p.endsWith("信")?"信笺":p||(u?"暖光":"星砂"),g=(m=t.match(/(?:交给|还给|送给|递给|送到|给了)(?:了)?([^，。！？]{1,12})/))==null?void 0:m[1];return{text:t,people:e,animals:n,actions:o,action:h=>{var _;return((_=o.get(sl(h)))==null?void 0:_.join(" "))||""},lost:f,rescue:u,item:d,gift:p,recipient:g}}const sa={星角鹿:/白鹿|小鹿|鹿/,月光猫头鹰:/猫头鹰|夜枭/,星鲸:/鲸鱼|鲸|海豚|鱼/,朱砂鸟居:/神社|鸟居|古寺|寺庙|樱花/,引航灯塔:/灯塔|海岸|海边|海岛|航海/,松林小屋:/木屋|雪夜|雪村|小屋|山村|风车/,星塔:/城堡|宫殿|塔楼|城市|小镇/,愿灯:/提灯|灯笼|愿灯|一盏/,星瓶:/星瓶|花瓶|魔法瓶/};function __(i,t,e){var v,m;const{text:n,item:s,lost:r,rescue:o,recipient:a}=i,c=[],l=[],f=new Set;for(const h of t){const{name:_}=h;if(f.has(_))continue;f.add(_);const y=n.search(sa[_]||_);if(y<0)continue;const M=/鸟居|灯塔|小屋|星塔|愿灯|星瓶/.test(_),w=_==="松林小屋"?((v=n.match(/小屋|木屋|风车/))==null?void 0:v[0])||"木屋":_==="引航灯塔"?"灯塔":_==="朱砂鸟居"?n.includes("神社")?"神社":"鸟居":sa[_]?n.match(sa[_])[0]:_,S=i.action(_),x=M?/灯|塔/.test(_)?"点亮":w==="风车"?"转动":/小屋/.test(_)?"敲门":"唤醒":o?"安抚":/睡/.test(S)?"轻唤":/跳舞|起舞/.test(S)?"共舞":/挥手|招手/.test(S)?"挥手":"结伴",E={at:y,target:h,label:w,verb:x,kind:M?"place":"meet"};(M?l:c).push(E)}c.sort((h,_)=>h.at-_.at),l.sort((h,_)=>h.at-_.at);const u=a&&c.find(h=>a.includes(h.label)||a.includes(sl(h.label))),p=c.filter(h=>h!==u).slice(0,2),d={kind:"collect",label:s,verb:r?"找回":"拾取",at:i.gift?n.indexOf(i.gift):1/0};if(p.push(d),l.length&&p.push(...l.slice(0,2)),p.sort((h,_)=>h.at-_.at),o&&l.length&&c.length&&!u){const h=l[l.length-1],_=p.indexOf(h);_>=0&&p.splice(_,1),p.push({...h,verb:"护送至"})}u?p.push({...u,kind:"give",verb:"交给"}):r&&c.length&&!o&&p.push({...c[0],kind:"give",verb:"归还"}),(p.length===1||s==="钥匙"||e||/穿过|追逐|带路|跟着|逃离/.test(n))&&p.splice(p.at(-1).kind==="give"?p.length-1:p.length,0,{kind:"cross",label:e?"云上星环":"回声之门",verb:s==="钥匙"?"解锁":"穿过"});const g=u?s+"的归途":o?"迷途相遇":r?"失落的"+s:e?"逐风之旅":l.length?l[0].label+"之约":c.length?c[0].label+"的邀请":"拾光之旅";for(const h of p){const{verb:_,label:y}=h;h.prompt={归还:"把"+s+"还给"+y,共舞:"与"+y+"共舞",结伴:"邀请"+y+"同行",挥手:"向"+y+"挥手",敲门:"敲响"+y+"的门",护送至:"护送"+((m=c[0])==null?void 0:m.label)+"到"+y}[_]||_+y}return{title:g,steps:p}}function v_(i,t,e){var H,X;const{text:n,item:s}=t,o=((H=e.find(P=>P.kind==="place"))==null?void 0:H.label)||(/海|鲸/.test(n)?"潮汐深处":/森林|树/.test(n)?"林间":"夜空"),[a,c,l]=/雪|冬/.test(n)?["雪中火种","积雪下面，有一团火一直没有熄灭。","❄"]:/海|船|鲸/.test(n)?["潮汐贝壳","退潮的时候，有只贝壳叫了你的名字。","≈"]:/花|神社|鹿/.test(n)?["月下花种","有一颗种子只在月光下发芽。","❀"]:["迷途星核","有颗星星一直找不到回家的路。","✦"],f=((X=e.find(P=>P.kind==="meet"||P.kind==="give"))==null?void 0:X.label)||"守梦人";function u(P){return/狐/.test(P)?"嘘，听听我尾巴上的铃声。":/鹿/.test(P)?"我角上的光，能照见藏起来的路。":/猫头鹰/.test(P)?"咕，我在树梢看见了另一条路。":/猫/.test(P)?"喵，月亮把秘密藏在了爪印里。":/狗/.test(P)?"汪！我闻到一条熟悉的小路。":/兔/.test(P)?"我的耳朵听见了地下的回声。":/鲸/.test(P)?"跟着我的歌声，别怕深水。":/奶奶|外婆|妈妈/.test(P)?"慢些走，我还记得你小时候的愿望。":/妹妹|弟弟/.test(P)?"你终于来了！我想给你看个秘密。":"我在"+o+"等你很久了。"}const p=t.rescue?"我一路走到这里，却找不到回去的路。":t.lost?"我知道"+s+"掉在哪里了。":/伤心|难过|孤独|哭/.test(n)?"你不用一个人走完这段路。":"你也听见那阵回声了吗？",d=e.find(P=>["meet","give"].includes(P.kind))||e[0],g=[],v=new Set,m=yu(i),h=m?aa(cr()):null,_=e.filter(P=>P.kind==="meet"||P.kind==="give").map(P=>P.label).find(P=>{var J;return(J=Eo(i,P))==null?void 0:J.memories.some(ht=>ht.id!==i.id)}),y=m||_,M=y&&Eo(i,y),w=M==null?void 0:M.memories.find(P=>P.id!==i.id),S=m?M??fn(m):null,x=S==null?void 0:S.form,E=m&&w;function I(P,J){const ht=Eo(i,P);return ht?ht.line+" "+J:J}let b="direct",L=null;function F(P,J,ht){const _t=fn(P);L={name:P,line:J,options:ht,rank:i.id==="SKY"||P==="守梦人"?"":_t.rank+" ♥ "+_t.score}}function C(P,J){const ht=P.label;if(P===d)F(f,I(f,u(f)+p),[["一起继续走",J],["问起另一条路",()=>{F(f,c+" 如果绕道去找它，你愿意吗？",[["去找"+a,()=>{b="detour",e.splice(e.indexOf(P)+1,0,{kind:"secret",label:a,verb:"探查",prompt:"探查"+a}),J()}],["先完成约定",J]])}]]),w&&L.options.push([E?"✦ 与"+y+"缔结星契":"✧ 追寻"+y+"的旧梦",()=>{F(y,M.line+" 那场梦留下了一盏灯。我们把它带来吧。",[["接起两场梦",()=>{b=E?"pact":"memory",e.splice(e.indexOf(P)+1,0,{kind:"beacon",label:"旧梦之灯",prompt:"唤回《"+w.title+"》",memory:!0}),J()}],["留在此刻",J]])}]),x&&L.options.push(["✦ "+y+" · "+x.site,()=>{e.splice(e.indexOf(P)+1,0,{kind:"beacon",trial:!0,label:x.site,prompt:"与"+y+"探查"+x.site}),J()}]),h!=null&&h.count&&L.options.push(["♢ 双人秘境 · "+h.site,()=>{e.splice(e.indexOf(P)+1,0,{kind:"beacon",duo:!0,label:h.site,prompt:h.action}),J()}]);else if(P.duo)F(m,h.line,[["听听"+h.names[1]+"的想法",()=>F(h.names[1],h.reply,[[h.action,()=>{b="duet",J()}],["留待下次",J]])]]);else if(P.trial){const _t=()=>F(y,S.voice+" 《"+w.title+"》的光落在这里。"+x.story,[[x.answers[0],()=>{b="trial",J()}],[x.answers[1],()=>F(y,"光慢慢暗了下去。要不要再试一次？",[["再试一次",_t],["让它安睡",J]])]]);_t()}else if(P.memory)F(y,(w.gift?"你送的"+w.gift:"那束星光")+"还在。要把它带到下一场梦吗？",[["一起守护它",J],["把光送回过去",()=>{b=E?"homecoming":"echo",J()}]]);else if(P.kind==="secret")F(f,"它在你手心里发亮。你想把这点光留给谁？",[["送给"+f,()=>{b="bond",Xs(i,f,"gift",a),J()}],["让它照亮"+o,()=>{b="beacon",e.splice(e.indexOf(P)+1,0,{kind:"beacon",label:"许愿台",prompt:"在许愿台点灯"}),J()}]]);else if(P.kind==="meet"||P.kind==="give"){const _t=P.kind==="give";F(ht,_t?"这是给我的"+s+"吗？我还以为再也见不到它了。":u(ht)+"要我陪你走一段吗？",[[_t?"把它交给你":"请跟我来",J],["说起"+f,()=>F(ht,(b==="bond"?"我认得那束光。":"原来你们遇见了。")+"我会在这里留一盏灯。",[["点亮约定之灯",()=>{e.splice(e.indexOf(P)+1,0,{kind:"beacon",label:"约定之灯",prompt:"点亮约定之灯"}),J()}]])]])}else J()}function B(P,J){L||F(P,I(P,u(P)),[["下一步去哪儿？",()=>F(P,J?"去找"+J.label+"吧。青色星芒会指路。":"你的故事已经走到尽头，下次也许会不同。",[["谢谢你",()=>{}]])],["晚点见",()=>{}]])}function z(P){const J=L==null?void 0:L.options[P];if(!J)return;const ht=wu(L.name);Xs(i,ht,"choice",J[0]),L.main&&v.add(ht),L.main&&g.push(L.name+" · "+J[0]),L=null,J[1]()}function k(P){if(b==="duet")return{named:h.ends[P?0:1],ending:h.names.join("和")+"在"+h.site+"一同"+h.action+"。"+(P?"你把这段回忆带回了伙伴家园。":"它化作星光，为后来的人指路。"),choices:g.slice()};if(b==="trial")return{named:(S.master?"星耀 · ":"")+x.ending[P?0:1],ending:y+"与你唤醒了"+x.site+"。"+x.result[P?0:1]+(S.master?" 从此，两场梦之间多了一扇只有你们能打开的星门。":""),choices:g.slice()};if(w&&["memory","pact","homecoming","echo"].includes(b))return{named:{memory:["昨日来信","隔梦相望"],echo:["回声邮局","逆流的星"],pact:["双梦守望者","并翼星河"],homecoming:["归途灯塔","穿梦信使"]}[b][P?0:1],ending:y+(["homecoming","echo"].includes(b)?"把灯送回了《"+w.title+"》。":"把《"+w.title+"》的灯带到了这里。")+(P?"两场梦在瓶中相连。":"天上多了一道星桥。"),choices:g.slice(),source:w.id};const J=b==="bond"?P?"掌心的约定":"两颗同行星":b==="beacon"?P?"不灭的灯":"星河归途":P?"瓶底留光":"夜空来信",ht=b==="bond"?f+"收下了"+a+"，"+(P?"把一半光藏进了你的口袋。":"你们的影子化作并肩的双星。"):b==="beacon"?o+(P?"从此有了一盏永不熄灭的灯。":"亮起了一条通向银河的小路。"):f+(P?"在瓶底留下一枚印记。":"抬头看着光点飞回星空。");return{named:J,ending:ht,choices:g.slice()}}return{visitor:m,pair:h,partner:S,complete(P){var ht;const J=[];if(m&&v.add(m),h){v.add(h.names[1]);const _t=bu(h,i);J.push(_t?"双人同行 "+_t+" 场 · "+h.site:"小队羁绊未保存")}for(const _t of v){if(_t==="守梦人"||i.id==="SKY")continue;if(!Xs(i,_t,"finish",P.named)){J.push("羁绊未保存");continue}const mt=fn(_t);J.push(_t+" ♥ "+mt.score+(mt.unlocked?_t===m||_t===(h==null?void 0:h.names[1])?" · "+mt.stage+(((ht=mt.form)==null?void 0:ht.name)||""):" · 可邀请同行":""))}return J.join("　")},get current(){return L},get branch(){return b},sign:l,begin(P,J){C(P,J),L&&P!==d&&["give","meet"].includes(P.kind)&&(L.line=I(L.name,L.line)),L&&(L.main=!0)},chat:B,choose(P){const J=L==null?void 0:L.main;z(P),J&&L&&(L.main=!0)},ending:k}}const Gs=Math.PI*2;function M_({d:i,story:t,art:e,scene:n,group:s,put:r,shape:o,glow:a,sparks:c,heights:l,flying:f,gold:u,white:p,burst:d}){const{title:g,steps:v}=__(t,e.targets,f),m=v_(i,t,v),h=m.visitor?ys(m.visitor,n,e,a,m.partner):null,_=m.pair,y=_==null?void 0:_.names[1],M=y&&fn(y),w=y&&ys(y,n,e,a,M),S=(tt,dt)=>{var G,V,W;return((V=(G=m.partner)==null?void 0:G.form)==null?void 0:V.id)===tt||((W=M==null?void 0:M.form)==null?void 0:W.id)===tt||(_==null?void 0:_.index)===dt||(_==null?void 0:_.count)>=3},x=S("wind",0),E=S("moon",1),I=S("bloom",2);let b=null;function L(tt){if(!(!h||!U()||m.current)){if(b=U(),Xs(i,m.visitor,"skill",!0),y&&Xs(i,y,"skill",!0),tt(880),Tt){const dt=E?Kt.length:1;for(let G=0;G<dt&&Tt;G++)Lt(Kt[Wt],tt);return}yt=!Rt,Bt=_?_.names.join(" × ")+" · "+_.name+" · "+(_.count>=3?"三术合一":_.power):m.visitor+"「"+m.partner.voice+"」",Et=Ft+2300}}const F=new we({color:8911615}),C=s(n),B=s(n),z=s(n),k=(tt,dt,G,V)=>r(tt,new ae(new Ee(dt,G,6,40),V)),H=new pe(1),X=new sn,{item:P}=t;if(P==="钥匙"){k(C,.16,.037,u).position.y=.2,o(C,X,u,0,-.16,0,.052,.46,.052);for(const tt of[-.34,-.21])o(C,X,u,.078,tt,0,.15,.044,.052);C.rotation.z=-.54}else if(/信/.test(P)){o(C,X,p,0,0,0,.65,.4,.06);for(const tt of[-1,1])o(C,X,u,tt*.152,.082,.04,.364,.019,.014).rotation.z=tt*.58;o(C,H,F,0,0,.06,.091)}else if(/星|光|砂/.test(P))for(let tt=0;tt<5;tt++){const dt=Gs*tt/5;o(C,H,u,.149*Math.sin(dt),.149*Math.cos(dt),0,.14,.24,.116).rotation.z=-dt}else if(/花|蝶|贝壳|羽毛/.test(P)){const tt=new we({color:16759271});for(let dt=0;dt<7;dt++){const G=Gs*dt/7;o(C,H,tt,.15*Math.sin(G),.15*Math.cos(G),0,.109,.192,.074).rotation.z=-G}o(C,H,u,0,0,.07,.133)}else k(C,.31,.019,u),o(C,H,F,0,0,0,.18,.28,.18);a(C,5372666,1.83,0,.94),k(B,1.46,.037,F),k(B,1.56,.018,u);for(let tt=0;tt<10;tt++){const dt=Gs*tt/10;o(B,H,p,Math.sin(dt)*1.51,Math.cos(dt)*1.51,0,.064,.143,.064).rotation.z=-dt}const J=o(z,H,F,0,.35,0,.12,.24,.12);a(z,6160375,1.4,.35,.91),k(z,.42,.017,F).rotation.x=Math.PI/2;let ht=123;for(const tt of i.id+i.text)ht=Math.imul(ht,31)+tt.codePointAt(0)>>>0;const _t=()=>(ht=Math.imul(ht,1664525)+1013904223>>>0)/4294967296,mt=c(n,165,2.25,4.5,10027007,.14,_t);mt.visible=!1;const nt=_t()>.5?1:-1;C.position.set(nt*(1.1+_t()*1.45),0,-3-_t()*5),B.position.set(-nt*(1.3+_t()*1.3),0,-8-_t()*4),B.rotation.y=nt*.22;const ft=(tt,dt)=>f?dt:l(tt.x,tt.z)+1.42,At=ft(C.position,6+_t()*3);B.position.y=ft(B.position,8+_t()*4);const Q=s(n),ot=s(Q),K=new we({color:16750543});for(let tt=0;tt<8;tt++){const dt=tt*Gs/8;o(ot,H,tt%2?K:u,.27*Math.sin(dt),.27*Math.cos(dt),0,.125,.29,.093).rotation.z=-dt}a(ot,16751324,2.5,0,.89);const xt=s(Q);k(xt,.39,.024,u),o(xt,H,p,0,0,0,.22,.46,.22),a(xt,16764528,3,0,.93);const q=new Z,$=new Z,vt=new Z;let St=0,Rt=!1,it="",Bt="",Et=0,Ft=0,Nt,yt=!1,at=0;const bt=new Z,U=()=>v[St],Zt=["☾","✦","❀"],Kt=Array.from({length:3},()=>Zt[Math.floor(_t()*3)]);let Wt=0,Tt=!1;const ne=s(B);k(ne,.62,.043,u),o(ne,new Ge(.174,20,12),u,0,.12,0,1),o(ne,X,u,0,-.11,0,.16,.41,.13),ne.visible=P==="钥匙";function Lt(tt,dt){if(!(!Tt||!Rt)){if(tt!==Kt[Wt]){if(I&&b===U()){Bt="花冠护住了已点亮的星纹",Et=Ft+1800,dt(440);return}Wt=0,Bt="星纹熄灭了，按顺序再试一次",Et=Ft+1600,dt(262);return}Wt++,dt(540+Wt*112),Bt="",Et=0,Wt===Kt.length&&(Tt=!1,ne.visible=!1,$t(dt))}}function $t(tt){const dt=U();if(!(!dt||m.current)){if(!Rt){yt=!yt;return}if(yt=!1,dt.kind==="cross"&&P==="钥匙"&&Wt<Kt.length){Tt=!0,Bt="",Et=0;return}m.begin(dt,()=>N(dt,tt))}}function N(tt,dt){const G=tt.target;G&&(G.reaction=Ft+2250),tt.kind==="meet"?(Nt&&Nt!==G&&(Nt.arrived=bt.clone()),Nt=G,bt.copy(G.p.position),Bt=tt.verb==="安抚"?tt.label+"放松下来，跟上了你":tt.label+"回应了你，与你同行"):tt.kind==="secret"?(Bt=m.branch==="bond"?"伙伴接住了光，身边亮起一圈星尘。":"远处浮现了一座许愿台。",Nt&&m.branch==="bond"&&a(Nt.p,16751057,2.8,1,.85)):tt.kind==="beacon"?(Bt="暖光穿过了整片夜空。",a(n,16758872,8,0,.9).position.copy(q)):tt.kind==="give"?(Bt=tt.label+"接过了"+P+"，向你点头",Nt===G&&(Nt=null)):tt.kind==="collect"?Bt="你拾起了"+P:tt.kind==="cross"?Bt="门后传来你自己的回声":(Bt=tt.verb==="护送至"?"暖光照亮了归途，伙伴平安到家了":tt.label+"亮起了引路的光",tt.verb==="护送至"&&Nt&&(Nt.arrived=q.clone(),Nt.arrived.z+=1.45,Nt=null)),d(q,Ft),dt(550+St*82),Et=Ft+2100,Rt=!1,St++,Q.visible=z.visible=C.visible=B.visible=!1}function R(tt,dt){if(it||U())return;it=tt==="keep"?"收藏":"放飞";const G={title:g,answer:it,...m.ending(tt==="keep"),route:v.map(Mt=>Mt.prompt)},{ending:V}=G;function W(Mt){const D=Mt.endings||[Mt.adventure].filter(Boolean);Mt.endings=[G,...D.filter(et=>(et.named||et.answer)!==G.named)],Mt.adventure=G}W(i);let ct=!1;try{const Mt="dream.v1."+i.id,D=localStorage.getItem(Mt);if(D){const et=JSON.parse(D);et.text===i.text&&(W(et),i.endings=et.endings,localStorage.setItem(Mt,JSON.stringify(et)),ct=!0)}}catch{}Bt=[la(i,"end"),V+(ct?" 已写入档案 ":"")+m.complete(G)].filter(Boolean).join("　"),Et=Ft+6500,at=Ft,dt(1174),mt.position.copy($),mt.position.y-=1.3,mt.visible=!0}function lt(tt,dt,G,V){Ft=G,w==null||w(dt,V,tt,!!U()&&b===U(),q,-1),h==null||h(dt,V,tt,!!U()&&b===U(),q),$.copy(dt);const W=U();for(const j of e.targets)if(j.arrived){const{x:gt,z:wt}=j.arrived;j.p.position.set(gt,l(gt,wt),wt),j.p.rotation.y=.12*Math.sin(tt)}if(Nt&&(W==null?void 0:W.kind)==="give"&&W.target===Nt&&(Nt.arrived=bt.clone(),Nt=null),Nt){const j=innerWidth<600,gt=j?.75:1.1,wt=j?3.6:2.4,Gt=vt.set(dt.x-gt*Math.cos(V)-wt*Math.sin(V),0,dt.z+gt*Math.sin(V)-wt*Math.cos(V)),pt=tt>0,Dt=pt?Math.min(1,(G-(Nt.last||G))*.004):1;Nt.last=G,bt.lerp(Gt,Dt);const Ht=Nt.p,Pt=/鲸|猫头鹰/.test(Nt.name);Ht.position.set(bt.x,(f?dt.y-(Pt?-.32:1.08):l(bt.x,bt.z)+(Pt?2.24:0))+(pt?.08*Math.abs(Math.sin(tt*6)):0),bt.z),Ht.rotation.y=V+.34*Math.sin(tt*2),Pt&&/鲸/.test(Nt.name)&&Ht.scale.setScalar(.37)}if(mt.visible){const j=(G-at)/4400;mt.rotation.y=tt*.85,mt.material.opacity=Math.max(0,1-j),it==="放飞"&&tt?mt.position.y=$.y-1.3+5*j:mt.scale.setScalar(1-.68*Math.min(j,1)),j>=1&&(mt.visible=!1)}if(z.visible=!!W,C.visible=(W==null?void 0:W.kind)==="collect",B.visible=(W==null?void 0:W.kind)==="cross",Q.visible=(W==null?void 0:W.kind)==="secret"||(W==null?void 0:W.kind)==="beacon",!W)return;if(Q.visible){const j=W.kind==="secret";ot.visible=j,xt.visible=!j,Q.position.set(j?-nt*4:nt*5,0,j?6:-5),Q.position.y=ft(Q.position,j?7:5)+.13*Math.sin(tt*2),Q.rotation.y=Math.atan2(dt.x-Q.position.x,dt.z-Q.position.z),ot.rotation.z=tt*.55,q.copy(Q.position)}else if(C.visible)C.position.y=At+.15*Math.sin(tt*1.8),C.rotation.y=.76*Math.sin(tt),q.copy(C.position);else if(B.visible)q.copy(B.position);else{const j=W.target;q.copy(j.p.position),W.kind==="place"?(q.y=ft(q,4.8),/星塔|灯塔|小屋/.test(j.name)&&(q.z+=2.3)):/鲸|猫头鹰/.test(j.name)||(q.y+=1.25)}z.position.copy(q),z.position.y+=W.kind==="cross"?1.86:C.visible?.66:.95,J.position.y=.35+.11*Math.sin(tt*3),z.rotation.y=tt;const ct=q.x-dt.x,Mt=q.z-dt.z,D=Math.hypot(ct,Mt,f?q.y-dt.y:0);Rt=D<Ct.stopDistance+.46,B.visible&&P==="钥匙"&&(B.rotation.y=Math.atan2(-ct,-Mt)),Rt?yt=!1:Tt=!1;const et=Math.atan2(ct,-Mt)+V,O="↑↗→↘↓↙←↖"[(Math.round(et*8/Gs)%8+8)%8];Ct.distance=O+" "+Math.ceil(D)+" m"}const Ct={talk:m,frameSpeaker(tt){var Mt,D;z.visible=!1;const dt=(Mt=m.current)==null?void 0:Mt.name,G=e.targets.find(et=>et.name===dt)||((D=v.find(et=>et.label===dt))==null?void 0:D.target);if(!G)return;const V=G.p.position.clone();V.y+=G.spirit||/猫头鹰|鲸/.test(G.name)?0:/鹿/.test(G.name)?1.35:/猫|狗|兔|狐/.test(G.name)?1.05:1.35;const W=G.spirit?1.15:/鲸/.test(G.name)?6:tt.aspect<.7?2.9:2.45,ct=/鲸/.test(G.name)?new Z().subVectors(tt.position,V):new Z(0,0,1).applyQuaternion(G.p.quaternion);ct.y=0,ct.lengthSq()<.001&&(ct.z=1),ct.setLength(W),tt.position.copy(V).add(ct),tt.position.y+=.24,V.y-=W*.13,tt.lookAt(V)},cast:L,get boost(){return yt&&b===U()?x?(_==null?void 0:_.index)===0||(_==null?void 0:_.count)>=3?3:2:1.35:1},get stopDistance(){var tt,dt;return I&&b===U()&&((tt=U())==null?void 0:tt.kind)!=="cross"?4:((dt=U())==null?void 0:dt.kind)==="cross"?P==="钥匙"?3.65:.65:2},title:g,steps:v,code:Kt,symbols:Zt,rune:Lt,get locked(){return Tt},get progress(){return Wt},update:lt,act:$t,finish:R,get destination(){return yt?q:null},get guide(){return yt},stop(){yt=!1},get nearby(){return Rt},get step(){return U()},get index(){return St},get answer(){return it},get message(){return Ft<Et?Bt:""}};return Ct}const ra=Math.PI*2;function S_({scene:i,group:t,shape:e,ball:n,box:s,cone:r,ink:o,gold:a,white:c,heights:l,material:f,lit:u,glow:p,moving:d,rng:g,text:v,art:m,compact:h,batch:_,flying:y}){const M=C=>C.test(v),w=f(8009282),S=f(12987942),x=f(16772561),E=f(2184310),I=(C,B)=>t(i,C,l(C,B),B),b=(C,B,z,k,H,X,P,J)=>e(C,s,B,z,k,H,X,P,J),L=(C,B,z,k,H)=>{const X=new Z(...z),P=new Z(...k),J=P.clone().sub(X),ht=X.lerp(P,.5);e(C,new De(.64,1,1,7),B,ht.x,ht.y,ht.z,H,J.length(),H).quaternion.setFromUnitVectors(new Z(0,1,0),J.normalize())},F=M(/狐狸|猫咪|小狗|兔子/)?1.65:0;if(M(/鹿/)){const C=I(F,-1.45),B=m.register(C,"星角鹿"),z=f(M(/白鹿|雪鹿/)?16773858:13138759);e(C,n,z,0,.88,0,.34,.38,.61),e(C,n,z,0,1.19,.33,.235,.47,.233).rotation.x=.27;const k=t(C,0,1.57,.46);e(k,n,z,0,0,0,.33,.32,.34),e(k,n,x,0,-.108,.235,.207,.154,.183),e(k,n,o,0,-.066,.402,.076,.048,.04);for(const H of[-1,1]){e(k,n,z,H*.353,.154,0,.091,.205,.081).rotation.z=-H*.86,e(k,n,o,H*.168,.024,.282,.047,.067,.035),e(k,n,c,H*.16,.045,.31,.014);for(const J of[-.33,.31])L(C,z,[.16*H,.07,J],[.196*H,.88,J],.069),e(C,n,o,H*.16,.066,J,.075,.071,.09);for(let J=0;J<5;J++)e(C,n,c,H*(.25+.056*Math.sin(J*.79)),1+J%2*.081,J*.122-.26,.03);const X=[[H*.13,.2,0],[H*.23,.51,-.06],[H*.45,.68,-.1],[H*.52,.88,-.08]];for(let J=1;J<X.length;J++)L(k,a,X[J-1],X[J],.046-J*.006);L(k,a,X[1],[H*.17,.76,-.1],.023),L(k,a,X[2],[H*.36,.93,-.08],.021);const P=e(k,new pe(.048),a,...X[3],1,1.53,1);p(P,16761975,.61,0,.83)}d.push(H=>{C.rotation.y=-.42+.18*Math.sin(H),k.rotation.x=Math.sin(H*.82)*.11+B.energy*.48,k.rotation.z=.09*Math.sin(H*1.44),y&&(C.position.y=4+.2*Math.sin(H))})}if(M(/猫头鹰|夜枭/)){const C=t(i),B=m.register(C,"月光猫头鹰");e(C,n,w,0,0,0,.34,.435,.28),e(C,n,x,0,-.12,.1,.26,.29,.22);for(const z of[-1,1]){e(C,r,w,z*.205,.374,0,.139,.228,.13).rotation.z=-z*.33;for(const[H,X,P]of[[x,.194,.184],[a,.312,.109],[o,.365,.084],[c,.44,.019]])e(C,n,H,z*.14,.119,X,P);const k=t(C,z*.263,.022,0);for(let H=0;H<4;H++)e(k,n,H%2?E:w,z*(.21+H*.037),.04-H*.064,0,.288,.076,.08);d.push(H=>k.rotation.z=z*Math.sin(H*5)*.54)}e(C,r,a,0,.005,.366,.057,.152,.058).rotation.x=-2.93,d.push(z=>C.position.set(1+.58*Math.sin(z*.73),(y?5.6:2.14)+.21*Math.cos(z*1.5)+B.energy,-1.36))}if(M(/神社|鸟居|古寺|寺庙|樱花/)){const C=I(0,-6.8),B=m.register(C,"朱砂鸟居");for(const k of[-1,1]){b(C,S,2*k,2,0,.34,4.9,.35),b(C,o,2*k,.3,0,.44,1,.46),b(C,a,2*k,.82,0,.45,.075,.47),b(C,o,2*k,4.06,0,.69,.18,.6);for(let H=0;H<3;H++){const X=k*(1.34-H*.388);b(C,w,X,3.23,0,.023,.55,.023);const P=e(C,n,S,X,2.92,0,.165,.203,.165);e(C,n,a,X,2.731,0,.096,.041,.096),p(P,16750135,5,0,.89)}}b(C,S,0,3.55,0,5.64,.24,.22),b(C,S,0,4.33,0,6.16,.27,.48),b(C,o,0,4.53,0,6.7,.22,.71),b(C,w,0,3.97,.16,.58,.84,.13),e(C,new pe(.16),a,0,3.96,.26,1,1.55,.5);for(const k of[-1,1])b(C,o,k*3.39,4.62,0,.86,.21,.71).rotation.z=k*.24;const z=p(C,16756313,4,3.25,.25);d.push(k=>z.material.opacity=.19+.07*Math.sin(k)+B.energy*.62)}if(M(/灯塔|海岸|海边|海岛|航海/)){const C=I(4,-9),B=m.register(C,"引航灯塔");e(C,new lr(1),o,0,-.25,0,3,1.12,2.7);for(let X=0;X<6;X++)e(C,new De(1-(X+1)*.065,1-X*.065,1,16),X%2?x:S,0,X+1,0,1);e(C,new De(1,1,.2,16),E,0,6.55,0,1),e(C,new De(.58,.58,1,12),a,0,7.1,0,1),e(C,r,S,0,8,0,1,.95,1);for(let X=0;X<6;X++)b(C,o,.58*Math.sin(X*ra/6),7.1,.58*Math.cos(X*ra/6),.08,1.16,.08);const z=p(C,16767626,6,7,.9),k=t(C,0,7,0),H=e(k,r,new we({color:16772513,transparent:!0,opacity:.09,depthWrite:!1,blending:er}),0,0,6,1.5,12,1.5);H.rotation.x=-Math.PI/2,d.push(X=>{k.rotation.y=X*.59,z.material.opacity=.59+.32*Math.cos(X*.59)+B.energy})}if(M(/木屋|雪夜|雪村|小屋|山村|风车/)){const C=I(2.5,-6),B=m.register(C,"松林小屋");b(C,w,0,1,0,3.6,2.55,3);for(const k of[-1,1])b(C,M(/雪/)?x:E,k,2.75,0,2.7,.25,3.65).rotation.z=-k*.62,b(C,a,k*1.08,1.3,1.51,.72,.83,.06),b(C,w,k*1.08,1.3,1.56,.07,.85,.056),b(C,w,k*1.08,1.3,1.56,.74,.07,.056);e(C,new wn(2.53,1.39,4),w,0,2.78,0,1,1,.83).rotation.y=Math.PI/4,b(C,o,0,.74,1.536,.83,1.73,.09),b(C,w,1,3.31,0,.52,1.7,.62);const z=p(C,16758097,3,1.27,.62);if(z.position.z=1.64,d.push(k=>z.material.opacity=.46+.06*Math.sin(k*3)+B.energy),M(/风车/)){const k=t(C,0,3.03,1.96);for(let H=0;H<4;H++){const X=t(k);X.rotation.z=H*ra/4,b(X,w,0,1.31,0,.105,2.62,.1),b(X,x,.25,1.71,0,.44,1.65,.07)}e(k,n,a,0,0,.1,.23),d.push(H=>k.rotation.z=H*.48)}}if(M(/樱花|桃花|枫叶|秋天|落叶/)){const C=M(/枫叶|秋天|落叶/),B=u(C?16750139:16759519),z=Array.from({length:h?120:260},()=>[g()*22-11,g()*9,g()*22-11]),k=_(new li(.052),B,z.length,(X,P)=>{X.position.set(...z[P]),X.scale.set(.82,1.44,.32),X.rotation.set(0,P*.23,P)}),H=new Ze;d.push(X=>{for(let P=0;P<k.count;P++){const[J,ht,_t]=z[P];H.position.set(J+.58*Math.sin(X+P),(ht+9-X*.57%9)%9,_t+.39*Math.cos(P+X)),H.rotation.set(X+P,P,X*.83+P),H.scale.set(.82,1.44,.32),H.updateMatrix(),k.setMatrixAt(P,H.matrix)}k.instanceMatrix.needsUpdate=!0})}}const y_=[{kind:"人物",name:"紫色星月礼裙，宽裙摆收腰",radii:[9,7,5,3,5,4],color:"紫",detail:"星月",finish:"绒毛"},{kind:"人物",name:"青色羽翼斗篷",radii:[8,1,3,6,4,2],color:"青",detail:"羽翼",finish:"金属"},{kind:"人物",name:"粉色荷花裙",radii:[9,7,5,3,5,4],color:"粉",detail:"花瓣",finish:"水晶"},{kind:"人物",name:"银色收腰长袍",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"金属"},{kind:"动物",name:"橙色狐狸，圆肚细颈",radii:[9,7,5,3,5,4],color:"橙",detail:"花瓣",finish:"金属"},{kind:"动物",name:"白色猫咪",radii:[9,7,5,3,5,4],color:"白",detail:"花瓣",finish:"金属"},{kind:"动物",name:"金色小狗",radii:[9,7,5,3,5,4],color:"金",detail:"花瓣",finish:"金属"},{kind:"动物",name:"银灰兔子",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"绒毛"},{kind:"建筑",name:"蓝色流线尖塔",radii:[9,6,4,3,2,1],color:"蓝",detail:"流苏",finish:"金属"},{kind:"建筑",name:"紫色洋葱圆顶",radii:[9,6,4,3,2,1],color:"紫",detail:"花瓣",finish:"金属"},{kind:"建筑",name:"青色宝塔飞檐",radii:[9,6,4,3,2,1],color:"青",detail:"花瓣",finish:"金属"},{kind:"建筑",name:"红色锥形钟楼",radii:[9,6,4,3,2,1],color:"红",detail:"花瓣",finish:"金属"},{kind:"物件",name:"金色流苏提灯",radii:[9,6,4,3,2,1],color:"金",detail:"流苏",finish:"金属"},{kind:"物件",name:"蓝水晶花瓶",radii:[9,7,5,3,5,4],color:"蓝",detail:"花瓣",finish:"水晶"},{kind:"物件",name:"粉色莲花灯",radii:[4,7,8,7,5,3],color:"粉",detail:"花瓣",finish:"金属"},{kind:"物件",name:"银色魔法瓶",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"金属"}];function b_(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Oe;c.morphTargetsRelative=a;let l=0;for(let f=0;f<i.length;++f){const u=i[f];let p=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(u.morphAttributes[g]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,f),l+=g}}if(e){let f=0;const u=[];for(let p=0;p<i.length;++p){const d=i[p].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+f);f+=i[p].attributes.position.count}c.setIndex(u)}for(const f in r){const u=rf(r[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,u)}for(const f in o){const u=o[f][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let p=0;p<u;++p){const d=[];for(let v=0;v<o[f].length;++v)d.push(o[f][v][p]);const g=rf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(g)}}}return c}function rf(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const f=i[l];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const u=f.isInterleavedBufferAttribute?vn:f.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}const o=new t(r),a=new Un(o,e,n);let c=0;for(let l=0;l<i.length;++l){const f=i[l];if(f.isInterleavedBufferAttribute){const u=c/e;for(let p=0,d=f.count;p<d;p++)for(let g=0;g<e;g++){const v=f.getComponent(p,g);a.setComponent(p+u,g,v)}}else o.set(f.array,c);c+=f.count*e}return s!==void 0&&(a.gpuType=s),a}const w_=new Float64Array(1);new Int32Array(w_.buffer);const as=Math.PI*2,E_={金:16759368,银:11782911,白:16774370,蓝:3565252,青:1617071,绿:5815156,紫:10247900,粉:15892648,红:12598352,橙:15429937,黑:2498617,棕:8737331};function ss(i,t,e,n,s,r=0,o=!1){const a=new El(i.map((d,g)=>new qt(d,t*g/(i.length-1)))),c=[],l=[],f=o?32:64,u=o?14:32;a.getPoints(u).forEach(({x:d,y:g},v)=>{for(let m=0;m<f;m++){const h=as*m/f,_=e*d*(1+s*Math.cos(n*h+r*v/u));c.push(Math.cos(h)*_,g,Math.sin(h)*_);const y=v*f+m,M=v*f+(m+1)%f;v&&l.push(y-f,y,M,M,M-f,y-f)}});const p=new Oe;return p.setAttribute("position",new de(c,3)),p.setIndex(l),p.computeVertexNormals(),p}function T_({scene:i,group:t,shape:e,put:n,ball:s,ink:r,white:o,gold:a,glow:c,moving:l,rng:f,text:u,heights:p,flying:d,compact:g}){const v=[],m=new hn({color:16762999,metalness:.52,roughness:.23,emissive:5580808}),h=(b,L=.44)=>new hn({color:b,roughness:L,side:Ln});function _(b,L=null){const F=y_.filter(z=>z.kind===b),C=F[L??Math.floor(f()*F.length)],B=new ie(E_[C.color]).offsetHSL((f()-.5)*.045,0,0);return{...C,color:B,fold:6+Math.floor(f()*8),curve:C.radii.map(z=>z/9*(.91+f()*.18))}}const y=(b,L,F,C=m,B=.012)=>{const z=n(b,new ae(new Ee(L,B,8,44),C),0,F);return z.rotation.x=Math.PI/2,z};function M(b,L,F,C){const B=new Yf(L.map(z=>new Z(...z)));return n(b,new ae(new Rl(B,18,F,7),C))}function w(b,L){const F={p:b,name:L,energy:0};return v.push(F),F}function S(b,L){const F=/紫色|紫裙/.test(u)?0:/粉色/.test(u)?2:null,C=_("人物",F),{color:B,curve:z,fold:k}=C,H=/魔女|魔法师|巫师|女巫|星术师/.test(L),X=/公主|王子|国王|女王/.test(L),P=/探险家|旅人|水手/.test(L),J=/精灵/.test(L);H&&B.set(5719725),X&&B.set(12337516),P&&B.set(3437690),J&&B.set(4832412);const ht=h(B,C.finish==="金属"?.3:.56),_t=h(/奶奶|爷爷|老人/.test(L)?13222869:3482423),mt=h(16762777),nt=h(16157831),ft=t(b,0,1.5,0),At=w(b,L);if(H){e(ft,s,ht,0,.263,-.04,.52,.052,.46),n(ft,new ae(ss([1,.85,.57,.43,.2,.012],.67,.316,8,.04),ht),0,.245,-.04).rotation.z=.19,y(ft,.29,.348,m,.027),e(ft,new pe(.071),a,-.13,.916,-.04,1,1.62,1);const q=t(b,.58,.15,.18);e(q,new De(.025,.034,1.59,7),m,0,.72,0,1);const $=e(q,new pe(.13),a,0,1.64,0,1,1.55,1);c($,9559807,1.13,0,.82),l.push(vt=>{$.rotation.y=vt,q.position.y=.19+.06*Math.sin(vt*2)})}else if(X){y(ft,.235,.286,m,.039);for(let q=0;q<9;q++){const $=q*as/9;e(ft,new wn(.076,.202,5),m,Math.sin($)*.23,.38,Math.cos($)*.23,1,q%3?1:1.47,1)}e(ft,new pe(.063),a,0,.352,.281,1,1.44,1)}else if(P)e(ft,s,ht,0,.222,0,.42,.044,.39),e(ft,s,ht,0,.281,0,.291,.164,.284),y(ft,.288,.301,m,.021),e(b,s,_t,0,.881,-.235,.308,.331,.183);else if(J){for(const q of[-1,1])e(ft,s,mt,.294*q,.01,0,.064,.174,.064).rotation.z=-q*.95,e(ft,s,m,.357*q,.1,0,.022);y(ft,.24,.433,a,.012)}const Q=[.44,.37,.275,.172,.196,.15].map((q,$)=>q*(.75+.32*z[$])),ot=.34+f()*.13;n(b,new ae(ss(Q,1.22-ot,1,k,.076,1.8),ht),0,ot),y(b,Q[0],ot+.01,m,.019),y(b,Q[3]+.012,ot+(1.22-ot)*.6,m,.029),e(b,s,mt,0,1.236,0,.093,.13,.092),e(ft,s,mt,0,0,0,.26,.274,.246),e(ft,s,_t,0,.066,-.068,.302,.285,.265);for(let q=-4;q<=4;q++){const $=q*.285;e(ft,s,_t,.232*Math.sin($),.184+.027*Math.sin(q),.218*Math.cos($),.077,.108+.03*Math.cos(q),.06).rotation.z=.39}const K=[],xt=[];for(const q of[-1,1]){const $=q;e(ft,s,_t,$*.245,.01,.04,.062,.193,.11),e(ft,s,_t,$*.237,.221,-.086,.118,.118,.118),e(ft,s,m,$*.25,-.14,.106,.025,.047,.025),xt.push(e(ft,s,r,$*.103,.001,.226,.035,.05,.023)),e(ft,s,o,$*.095,.019,.246,.011),e(ft,s,nt,$*.147,-.062,.196,.042,.019,.013),M(ft,[[.065*$,.079,.233],[.108*$,.091,.218],[.144*$,.078,.199]],.009,_t);const vt=t(b,$*.173,1.158,0);e(vt,s,ht,0,-.061,0,.107,.125,.107),e(vt,s,mt,0,-.279,0,.055,.185,.056),y(vt,.058,-.39,m,.011),e(vt,s,mt,0,-.47,0,.06,.083,.053),e(vt,s,mt,.044,-.455,.029,.03,.048,.026);const St=t(b,$*.102,.57,0);e(St,s,o,0,-.26,0,.075,.275,.077),e(St,s,ht,0,-.504,.034,.094,.072,.139),e(St,s,m,0,-.48,.144,.043,.027,.025),K.push({arm:vt,leg:St,sign:q});for(let Rt=0;Rt<5;Rt++){const it=Rt*as/5;e(ft,s,Rt%2?a:ht,$*.217+Math.cos(it)*.042,.178+.043*Math.sin(it),.186,.034,.032,.027)}}M(ft,[[-.039,-.084,.231],[0,-.097,.232],[.039,-.084,.231]],.007,h(11289675)),y(b,.171,1.202),e(b,new pe(.054),a,0,1.12,.202,1,1.4,1);for(let q=0;q<k;q++){const $=as*q/k;e(b,new pe(.028),a,Math.sin($)*Q[0],ot-.024,Math.cos($)*Q[0],1,1.55,1)}if(J||d||C.detail==="羽翼")for(const q of[-1,1])for(let $=0;$<6;$++){const vt=e(b,s,h($%2?16768957:16774655),q*(.38+$*.029),.83+$*.07,-.21,.085,.34+$*.036,.046);vt.rotation.z=q*(-1.99+$*.23)}return l.push(q=>{ft.rotation.z=.05*Math.sin(q*1.5)+At.energy*.26,ft.rotation.y=.12*Math.sin(q*.9),xt.forEach($=>$.scale.y=.05*(Math.cos(q*2+1.3)>.996?.14:1))}),{limbs:K,state:At}}function x(b,L,F){const C=/狐/.test(b),B=/兔/.test(b),z=/狗|犬/.test(b),k=_("动物",C?0:z?2:B?3:1),H=h(/白/.test(b)?16774107:/黑/.test(b)?3156288:/橘|橙/.test(b)?14846526:k.color,.86),X=h(16773849),P=h(16160662),J=[0,1.62,-.75][L],ht=[-1,-2.35,-3.76][L],_t=/睡|打盹/.test(F),mt=/跳|蹦/.test(F),nt=/跑|追/.test(F),ft=t(i,J,0,ht),At=t(ft,0,1.07,.05),Q=w(ft,b);n(ft,new ae(ss(k.curve.map((K,xt)=>[.24,.35,.37,.315,.24,.175][xt]*(.74+.42*K)),.87,1,k.fold,.018),H),0,.06),e(ft,s,X,0,.49,.256,.196,.314,.117),e(At,s,H,0,0,0,.468,.389,.394);for(const K of[-1,1]){const xt=t(At,.305*K,.235,0);xt.rotation.z=K*(z?-2.78:-.26);const q=B?.75:z?.43:C?.405:.295;for(const $ of[!1,!0]){const vt=ss(z?[.65,1,.89,.03]:B?[.55,1,.79,.01]:[1,.81,.48,.01],q*($?.7:1),$?.091:.15,6,.016),St=n(xt,new ae(vt,$?P:H),0,.012,$?.082:0);St.scale.z=.63}if(e(At,s,X,K*.092,-.092,.344,.147,.104,.091),e(At,s,r,K*.17,.019,.366,.068,.089,.04),e(At,s,o,K*.154,.05,.402,.019),e(At,s,P,K*.277,-.075,.313,.058,.026,.022),e(ft,s,X,K*.19,.12,.29,.145,.105,.164),!z&&!B)for(let $=0;$<3;$++)M(At,[[K*.148,-.1,.424],[K*.33,-.098+$*.026,.419],[K*.54,-.141+$*.06,.394]],.004,o)}e(At,s,r,0,-.058,.446,.05,.035,.034);const ot=t(ft,.227,.16,-.16);M(ot,[[0,0,0],[.31,.14,.01],[.49,.53,.01],[.37,.78,0]],C?.173:.083,H),e(ot,s,X,.37,.78,0,C?.169:.086),y(ft,.265,.743,m,.03),e(ft,s,a,0,.67,.298,.064),l.push(K=>{ft.position.x=J+(nt?Math.sin(K*1.8)*1.2:0),ft.position.z=ht+(nt?Math.cos(K*1.8)*.66:0),ft.position.y=(mt||nt?Math.abs(Math.sin(K*4))*(mt?.54:.14):0)+(d?4.24+.14*Math.sin(K):p(ft.position.x,ft.position.z))+Q.energy*.4,At.rotation.z=.091*Math.sin(K*1.44)+Q.energy*.36;const xt=_t?1-Q.energy:0;At.rotation.x=xt*.56+Q.energy*.21,ft.scale.y=1-xt*.41+Math.sin(K*2)*.015,ot.rotation.z=Math.sin(K*(z?6:2)+Q.energy*3)*(.24+.52*Q.energy),ft.rotation.y=.19*Math.sin(K)})}function E(b,L,F,C){const B=t(i,b,p(b,L)-.24,L),z=_("建筑",C%4),k=.78+f()*.61,H=C%2?8:12,X=h(new ie(6574474).lerp(z.color,.2)),P=h(z.color.clone().multiplyScalar(.6)),J=new De(k,k*1.1,F,H);n(B,new ae(J,X),0,F/2);const ht=z.curve.map((Q,ot)=>Q*[1,.95,.72,.6,.44,.2][ot]+(C%4===1?Math.sin(ot*.63)*.35:0)),_t=F+k*2.14;n(B,new ae(ss(ht,k*2.14,k*1.26,H,.056,0,g),P),0,F),e(B,new pe(.12),a,0,_t,0,1,2.8,1);const mt=[],nt=[];for(let Q=0;Q<Math.floor(F);Q++)for(let ot=0;ot<8;ot++){const K=as*(ot+.5)/8,xt=new bl(.105,.32,g?1:3,g?4:6);xt.translate(Math.sin(K)*k*(1.075-Q*.1/F),Q+.6,Math.cos(K)*k*(1.075-Q*.1/F)),nt.push(xt)}for(const Q of[.36,F-.25,F,F+.12])mt.push(new Ee(k*(Q<1?1.1:1.055),.041,g?4:6,g?18:32).rotateX(Math.PI/2).translate(0,Q,0));for(const[Q,ot]of[[mt,m],[nt,a]])n(B,new ae(b_(Q),ot)),Q.forEach(K=>K.dispose());const ft=w(B,"星塔"),At=c(B,16759648,2.9,_t,.46);l.push(Q=>At.material.opacity=.38+.14*Math.sin(Q+C)+ft.energy)}function I(){const b=_("物件",/灯/.test(u)?0:/花瓶/.test(u)?1:3),L=t(i,1.66,d?5.12:1.43,-.32),F=w(L,/灯/.test(u)?"愿灯":"星瓶"),C=new Nd({color:b.color,emissive:b.color,emissiveIntensity:.42,roughness:.15,clearcoat:1,transparent:!0,opacity:.65,side:Ln});n(L,new ae(ss(b.curve,.62,.31,b.fold,.145,2),C),0,-.31);for(const z of[-1,1])y(L,.31*b.curve[z<0?0:5],.31*z,m,.022);e(L,new pe(.119),a,0,0,0,1,1.65,1);const B=c(L,b.color,1.96,0,.65);M(L,[[-.14,.29,0],[-.17,.47,0],[0,.59,0],[.17,.47,0],[.14,.29,0]],.015,m);for(let z=0;z<6;z++){const k=as*z/6,H=.3*b.curve[0];e(L,new pe(.04),m,H*Math.sin(k),-.38,H*Math.cos(k),1,2.5,1)}l.push(z=>{L.rotation.y=z*.63+F.energy*3,L.position.y=(d?5.1:1.42)+.095*Math.sin(z),B.material.opacity=.58+.21*Math.sin(z*2)+F.energy})}return{person:S,animal:x,tower:E,relic:I,register:w,targets:v}}const Pi=Math.PI*2;function A_(i,t,e,n,s=!1){const r=new fr,o=x_(i.text+Eu(i.text)),a=o.text,c=i.plan,l=Tu(a,c),f=c?[...c.places,...c.objects,...c.events,c.mood,c.action,a].join(" "):a,u=G=>G.test(f),p=u(/樱花|桃花|秋天|枫叶|落叶/),d=u(/灯塔|海|鲸|船|潜水|游泳|沙滩|湖|水面|河流|水下|大水/),g=p||u(/鹿|神社|木屋|树|森|林|花|草|山|公园|猫|狗|兔|狐狸/),v=u(/雪|冰川|冬天/),m=u(/城|宫殿|塔楼|学校|街|楼|家|房|村|车站|小镇|教室/),h=l||u(/飞|云端|天空|宇宙|星空|太空/),_=u(/雨|风暴/),y=u(/落日|夕阳|晚霞|黄昏|日出|火焰/),M=u(/黑暗|害怕|逃|追赶|恐怖|噩梦|焦虑|紧张|恐惧|不安/),w=new ie(p?"#ff97c9":y?"#ff9969":v?"#a6e9ff":M?"#da5985":i.hue),S=new ie(p?"#ffaccb":y?"#ff9261":M?"#8e477e":g?"#81d8cb":d?"#68bfff":"#c28aff").lerp(w,.22),x=t()*30;r.fog=new ws(S,.032);const E=G=>new hn({color:G,roughness:.62}),I=G=>new we({color:G});function b(G,V,W=0,ct=0,Mt=0){return V.position.set(W,ct,Mt),G.add(V),V}const L=(...G)=>b(G[0],new Le,...G.slice(1)),F=new sn,C=new Ge(1,s?14:24,s?10:16),B=new lr(1),z=new wn(1,1,9);function k(G,V,W,ct,Mt,D,et,O=et,j=et){const gt=b(G,new ae(V,W),ct,Mt,D);return gt.scale.set(et,O,j),gt}const H=I(16770976),X=I(16775137),P=E(1381938),J=E(4405873),ht=E(v?13171455:2583668);r.add(new hr(16772863,10060478,1.22));const _t=b(r,new Ss(16768693,2.35),-8,14,6);_t.castShadow=!0,Object.assign(_t.shadow.camera,{left:-16,right:16,bottom:-16,top:16,near:.3,far:45}),_t.shadow.camera.updateProjectionMatrix(),_t.shadow.mapSize.set(1024,1024),_t.shadow.normalBias=.026,_t.shadow.bias=-35e-5,b(r,new Ss(w,2.25),4,4,-7);const mt=b(r,new Qf(16759399,0,5),0,0,0),nt={value:0},ft=new Fn({side:un,depthWrite:!1,uniforms:{clock:nt,base:{value:S},light:{value:w},seed:{value:x}},vertexShader:`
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
 }`}),At=k(r,new Ge(1,64,32),ft,0,0,0,54),Q=n(r,4800,42,32,16775935,.14,t),ot=k(r,C,X,-5,8,-25,3.15);e(ot,w,4.8,0,.85);const K=(G,V)=>d?0:Math.sin(G*.33+x)*Math.cos(V*.41)*.53+.25*Math.sin(V*.68+G*.15),xt=new _i(86,86,s?80:148,s?80:148);xt.rotateX(-Math.PI/2);const q=xt.attributes.position;for(let G=0;G<q.count;G++)q.setY(G,K(q.getX(G),q.getZ(G)));xt.computeVertexNormals();const $=E(v?11131642:g?1393746:4206693),vt=new Fn({uniforms:{clock:nt,base:{value:S}},vertexShader:`
 varying vec3 v;uniform float clock;void main(){v=position;v.y=.06*sin(v.x*1.7+clock)+.07*cos(v.z*2.-clock);gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);}`,fragmentShader:`
 varying vec3 v;uniform float clock;uniform vec3 base;
 void main(){vec3 n=normalize(cameraPosition-v);float d=length(cameraPosition-v);
 float wave=sin(16.*v.z+clock+2.*sin(v.x*2.+clock+v.z)+sin(8.*v.x+v.z*9.)+sin(v.x*14.-v.z*17.+clock));
 float b=pow(max(dot(normalize(-n.xz),normalize(vec2(-5.,-25.)+vec2(wave*3.,0.))),0.),75.);
 vec3 col=mix(vec3(.006,.028,.115),base,.08+.042*wave+.56*exp(-.26*d)+smoothstep(4.,45.,d)*.9);
 col+=vec3(1.,.78,.55)*b*smoothstep(.25,1.,wave)*smoothstep(2.,12.,d);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`});b(r,new ae(xt,d?vt:$)).receiveShadow=!0;const St=new Ze;function Rt(G,V,W,ct){const Mt=b(r,new xs(G,V,s?Math.ceil(W*(W>800?.38:W>=120?.73:1)):W));for(let D=0;D<W;D++)ct(St,D),St.updateMatrix(),D<Mt.count&&Mt.setMatrixAt(D,St.matrix);return Mt}Rt(z,J,64,(G,V)=>{const W=V*Pi/64,ct=26+t()*10,Mt=4+t()*12;G.position.set(Math.cos(W)*ct,-1,Math.sin(W)*ct),G.scale.set(4+t()*5,Mt*2,6)});const it=[];if(g||v||!d&&!m&&!h){for(let G=0;G<245;G++){const V=t()*46-23,W=t()*46-23;if(Math.abs(V)<3||Math.hypot(V,W-4)<5)continue;const ct=1+t()*4;p&&Math.abs(V)<3.2+.65*ct&&W>-12&&W<7||u(/木屋|风车|雪夜/)&&Math.hypot(V-2.5,W+6)<5||it.push([V,K(V,W)-.2,W,ct])}Rt(F,P,it.length,(G,V)=>{const[W,ct,Mt,D]=it[V];G.position.set(W,ct+D*.26,Mt),G.scale.set(.16,D*.9,.16)}),Rt(p?new lr(1):z,p?E(u(/枫叶|秋天|落叶/)?15297323:16753103):v?E(13493758):ht,it.length*3,(G,V)=>{const[W,ct,Mt,D]=it[Math.floor(V/3)],et=V%3;G.position.set(W,ct+D*(.46+.22*et),Mt),G.scale.setScalar(D*(.28-et*.045)),G.scale.y=D*.56,p&&(G.position.x+=Math.sin(V*3.7)*.38*D,G.position.y=ct+D*(.67+et*.13),G.scale.set(.37*D,.26*D,.34*D))})}const Bt=[],Et=[];let Ft=0;const Nt=u(/快乐|开心|温馨|温暖|喜悦|幸福|兴奋|愉悦/),yt=u(/平静|宁静|安详|思念|想念|怀念/);Nt&&S.lerp(new ie("#ffc584"),.42),yt&&w.lerp(new ie("#9fdfff"),.36);const at=[...o.people,...(c==null?void 0:c.people)||[]],bt=T_({scene:r,group:L,shape:k,put:b,ball:C,ink:P,white:X,gold:H,glow:e,moving:Bt,rng:t,text:a,heights:K,flying:l,compact:s});u(/灯笼|提灯|灯盏|魔法瓶|花瓶|水晶瓶|愿灯|一盏|神灯/)&&bt.relic(),S_({scene:r,group:L,shape:k,ball:C,box:F,cone:z,ink:P,gold:H,white:X,heights:K,material:E,lit:I,glow:e,moving:Bt,rng:t,text:a,art:bt,compact:s,batch:Rt,flying:l});for(const[G,V]of[...new Set(at)].filter(W=>W&&!/^(无|自己|我|没有|未知)$/.test(W)).slice(0,4).entries()){const W=o.action(V),ct=/追逐|奔跑|跑步|追赶|逃跑/.test(W),Mt=/跳舞|起舞|旋转/.test(W),D=/跳跃|蹦跳|跳起来/.test(W),et=/低头|鞠躬|哭|点头/.test(W),O=L(r),{limbs:j,state:gt}=bt.person(O,V);/小孩|孩子|小朋友/.test(V)&&O.scale.setScalar(.73);const wt=(G%2?1:-1)*((s?1.14:1.65)+Math.floor(G/2)*1.4),Gt=-1-G*.8;Bt.push(pt=>{const Dt=Math.sin(pt*(ct?7:2)+G),Ht=wt+(ct?1.5*Math.sin(pt):0);O.position.set(Ht,l?4.15+.32*Math.sin(pt+G):K(Ht,Gt),Gt),(D||Mt)&&(O.position.y+=Math.abs(Math.sin(pt*3.1))*(D?.46:.15)),O.rotation.x=et?.27+.22*Math.sin(pt*2.5):0,O.rotation.z=Mt?.12*Math.sin(pt*3):0,O.rotation.y=Mt?pt*1.5:-wt*.23;for(const{arm:Pt,leg:Yt,sign:re}of j)Pt.rotation.z=re===1&&(/挥手|招手/.test(W)||gt.energy>.08)?2.54+.42*Math.sin(pt*5):re*(l?1.42:Mt?1.8+Dt*.55:.27),Pt.rotation.x=re*Dt*(ct?.78:.1),Yt.rotation.x=-re*Dt*(ct?.76:.09)}),e(O,16768407,1.3,1.25,.22)}if(l){for(let ct=0;ct<7;ct++){const Mt=ct*Pi/7,D=L(r,Math.sin(Mt)*12,5+Math.sin(Mt*.5)*6,-Math.cos(Mt)*12);D.rotation.y=-Mt,Et.push(D);for(const et of[1.86,2.01])b(D,new ae(new Ee(et,.022,8,80),et<2?H:X));for(let et=0;et<12;et++){const O=Pi*et/12,j=k(D,new pe(.08),X,Math.sin(O)*1.935,Math.cos(O)*1.935,0,1,et%3?1:2.8,1);j.rotation.z=-O,(!s||et%3===0)&&e(j,w,.93,0,.63)}Bt.push(et=>D.rotation.z=et*.16+ct)}const G=I(16772863);G.transparent=!0,G.opacity=.062,G.depthWrite=!1;const V=Array.from({length:24},()=>[t()*44-22,1+t()*10,t()*44-22]);Rt(new Ge(1,9,6),G,120,(ct,Mt)=>{const[D,et,O]=V[Math.floor(Mt/5)];ct.position.set(D+Mt%5-2,et+t()*.6,O+t()),ct.scale.set(1.3+t(),.5+t()*.48,1.2)});const W=L(r);for(let ct=0;ct<9;ct++){const Mt=L(W,t()*11-5,6+t()*2,-7-t()*6);for(const D of[-1,1]){const et=L(Mt);k(et,C,X,D*.21,0,0,.245,.025,.091),Bt.push(O=>et.rotation.z=D*(.26+.7*Math.sin(O*4+ct)))}}Bt.push(ct=>{W.rotation.y=ct*.12,W.position.y=Math.sin(ct*.6)*1.4})}if(u(/灯|思念|心愿|愿望|怀念|庙|古镇|节日|烟火|烟花/))for(let G=0;G<24;G++){const V=L(r,t()*26-13,0,t()*26-13),W=t()*7+2;k(V,new De(.17,.11,.39,8),H,0,0,0,1),k(V,F,P,0,-.2,0,.21,.022,.21),e(V,16750402,2.4,0,.7),Bt.push(ct=>V.position.y=W+Math.sin(ct*.54+G)*.64)}if(u(/火车|列车|地铁|车厢|铁轨/)){const G=L(r);for(let V=0;V<5;V++){const W=L(G,(V-2)*3,0,0);k(W,F,E(8926030),0,.91,0,2.92,1.35,1.4),k(W,F,P,0,1.6,0,3.01,.14,1.53);for(const ct of[-.95,0,.95])k(W,F,H,ct,1.12,0,.57,.48,1.42);for(const ct of[-.91,.91])k(W,C,P,ct,.27,0,.29,.29,.77)}Bt.push(V=>G.position.set((V*2+25)%50-25,l?5:.4,-6))}function U(G,V,W,ct){if(l&&Math.hypot(G,W-4)<6)return;const Mt=L(r,G,V,W);k(Mt,z,J,0,-ct*.54,0,ct,ct*1.3,ct).rotation.z=Math.PI,k(Mt,B,ht,0,0,0,ct*1.06,ct*.23,ct*1.06),Bt.push(D=>Mt.position.y=V+.25*Math.sin(D*.5+G))}if(h||!g&&!m&&!d)for(let G=0;G<14;G++)U((t()-.5)*38,4+t()*8,(t()-.5)*36,.65+t()*1.8);if(m)for(let G=0;G<15;G++)bt.tower((G%2?1:-1)*(4+t()*5),12-G*1.9,2+t()*6,G);if(u(/城堡|宫殿|古堡/)){bt.tower(0,-15,9,0);for(const G of[-1,1])bt.tower(G*2.1,-14,6,1)}if(u(/鲸|鱼|海豚/)){const G=L(r),V=bt.register(G,"星鲸"),W=new hn({color:8709887,emissive:3579903,emissiveIntensity:.8});for(let O=0;O<54;O++){const j=t()*3.45-1.75,gt=t()*2.4+.23,wt=Math.sqrt(1-(j/2.35)**2);k(G,C,W,j,.89*wt*Math.sin(gt),.939*wt*Math.cos(gt),.012+t()*.021)}const ct=n(G,200,1.62,.84,10087167,.091,t);ct.position.y=.26;const Mt=E(3701428),D=E(12774906);k(G,C,Mt,0,0,0,2.35,.88,.93),k(G,C,D,-.25,-.31,0,1.94,.61,.84),k(G,C,Mt,1.95,.14,0,1.54,.42,.44).rotation.z=.23;const et=L(G,3.25,.49,0);for(const O of[-1,1])k(et,C,Mt,.15,0,O*.66,.55,.12,1).rotation.y=O*.5,k(G,C,Mt,.1,-.37,O*.99,.53,.14,.94).rotation.z=-.37,k(G,C,P,-1.34,-.08,O*.764,.089),k(G,C,X,-1.37,-.06,O*.84,.024);for(let O=0;O<16;O++)k(G,C,X,t()*2-1,.87,t()*.13-.065,.023);Bt.push(O=>{G.position.set(Math.sin(O*.23)*5,(l?5.4:2.48)+V.energy+Math.sin(O*.65)*.68,-4+Math.cos(O*.23)),G.rotation.set(.27,O*.23+.35,.1*Math.cos(O)),et.rotation.z=.36*Math.sin(2*O)})}if(o.animals.forEach((G,V)=>bt.animal(G,V,o.action(G))),u(/船|帆/)){const G=L(r,-3.5,0,-4);k(G,B,J,0,.1,0,1.4,.42,.64),k(G,F,P,0,1.24,0,.07,2.5,.07),k(G,z,X,.35,1.48,0,.74,1.88,.1),Bt.push(V=>G.rotation.z=.09*Math.sin(V))}if(!d&&!v&&(g||u(/花|草|花园/))){let V=function(){return new hn({color:16757983,emissive:7481687})};const G=Array.from({length:840},()=>{const W=t()*32-16,ct=t()*32-16;return[W,K(W,ct),ct,.14+t()*.29]});Rt(new wn(.014,1,4),ht,G.length,(W,ct)=>{const[Mt,D,et,O]=G[ct];W.position.set(Mt,D+O*.48,et),W.scale.set(1,O,1)}),Rt(new li(1),V(),G.length*5,(W,ct)=>{const[Mt,D,et,O]=G[Math.floor(ct/5)],j=ct*Pi/5;W.position.set(Mt+Math.sin(j)*.048,D+O,et+Math.cos(j)*.048),W.scale.set(.036,.038,.064),W.rotation.set(-.38,j,0,"YXZ")}),Rt(B,H,G.length,(W,ct)=>{const[Mt,D,et,O]=G[ct];W.position.set(Mt,D+O+.026,et),W.rotation.set(0,0,0),W.scale.setScalar(.032)}),Rt(new wn(1,1,3),ht,6200,W=>{const ct=t()*32-16,Mt=t()*32-16,D=.06+t()*.23;W.position.set(ct,K(ct,Mt)+D*.4,Mt),W.rotation.set(0,t()*Pi,.3),W.scale.set(.025,D,.024)})}const Zt=n(r,1700,26,13,_?11787519:16770202,v?.17:.092,t);(_||v)&&Bt.push(G=>{const V=Zt.geometry.attributes.position;for(let W=0;W<V.count;W++)V.setY(W,(W*1.618+13-G*(_?4:.67)%13)%13);V.needsUpdate=!0});const Kt=i.text.split(/[，。！？、；,!?\n]+/).map(G=>G.trim()).filter(Boolean).flatMap(G=>G.match(/.{1,26}/gu)||[]).slice(0,8);Kt.length||Kt.push(i.title);function Wt(G){const V=b(G,new ae(new Ee(.25,.009,8,36),H));V.rotation.x=.56}let Tt=null;const ne=Kt.map((G,V)=>{const W=V*Pi/Kt.length+.2,ct=6+V%3*2,Mt=Math.sin(W)*ct,D=4-Math.cos(W)*ct,et=l?5+V%4*2.3:K(Mt,D)+1.35,O=k(r,new pe(.14),H,Mt,et,D);return O.scale.set(1,1.75,1),e(O,16760160,1.25,0,1),Wt(O),Bt.push(j=>{O.rotation.y=j,O.position.y=et+.15*Math.sin(j+V)}),O});if(r.traverse(G=>{!s&&G.isMesh&&G.material.isMeshStandardMaterial&&(G.castShadow=!0,G.receiveShadow=!0)}),s&&!d&&!l){const G=new Fn({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){gl_FragColor=vec4(.015,.009,.065,.49*(1.-smoothstep(.0,.49,length(p))));}"}),V=new _i(1.5,1.2);for(const W of bt.targets){if(/星鲸|夜枭|猫头鹰|星塔|灯塔|小屋|鸟居|星瓶|愿灯/.test(W.name))continue;const ct=b(r,new ae(V,G));ct.rotation.x=-Math.PI/2,Bt.push(()=>{const{x:Mt,z:D}=W.p.position;ct.position.set(Mt,K(Mt,D)+.045,D),ct.rotation.order="YXZ",ct.rotation.x=-Math.PI/2-Math.atan(K(Mt,D+.5)-K(Mt,D-.5)),ct.rotation.y=Math.atan(K(Mt+.5,D)-K(Mt-.5,D))})}}const Lt=n(r,172,1,1,16768135,.16,t);Lt.visible=!1;let $t=-1/0,N=null;function R(G,V){$t=V,Lt.position.copy(G),mt.position.copy(G),mt.position.y+=.44}const lt=M_({d:i,story:o,art:bt,scene:r,group:L,put:b,shape:k,glow:e,sparks:n,heights:K,flying:l,gold:H,white:X,burst:R}),Ct=new Set;let tt="",dt=0;return{scene:r,flying:l,quest:lt,touch(G,V,W){var D;const ct=G.intersectObjects(bt.targets.map(et=>et.p),!0).find(et=>et.object.isMesh);if(!ct)return;let Mt=ct.object;for(;Mt&&Mt.parent!==r;)Mt=Mt.parent;if(N=bt.targets.find(et=>et.p===Mt),!!N){if(lt.nearby&&((D=lt.step)==null?void 0:D.target)===N){lt.act(W);return}!/塔|小屋|鸟居|灯|星瓶/.test(N.name)&&!lt.locked&&lt.talk.chat(N.name,lt.step),tt="✧ "+me(N.name)+" · Spark activated",dt=V+1900,R(ct.point,V),W(920)}},get passed(){return Ft},get nearest(){return Tt},update(G,V,W,ct,Mt=0){nt.value=G,At.position.copy(V),Q.rotation.y=G*.009;const D=Math.max(0,(W-$t)/1350),et=Math.max(0,1-D);for(const pt of bt.targets)pt.energy=Math.max(pt===N?et:0,Math.min(1,Math.max(0,((pt.reaction||0)-W)/1800)));Lt.visible=D<1,Lt.visible&&(Lt.scale.setScalar(.12+D*1.7),Lt.material.opacity=et,Lt.rotation.y=D*2),mt.intensity=et*3,!_&&!v&&(Zt.rotation.y=G*.026,Zt.position.y=.31*Math.sin(G*.64)),Bt.forEach(pt=>pt(G));const O=V.y;V.y=0,V.clampLength(0,20);const j=K(V.x,V.z)+1.6;V.y=l?gs.clamp(O,j,16):j,lt.update(G,V,W,Mt);for(const pt of Et){if(!pt.visible)continue;const Dt=pt.worldToLocal(V.clone());if(Math.abs(Dt.z)<.46&&Math.hypot(Dt.x,Dt.y)<1.86){pt.visible=!1,R(pt.position,W),Ft++,ct(550+60*Ft),tt=Ft===7?"All seven gates lit":"Star gates · "+Ft+" / 7";const Ht=la(i,"gate"+Et.indexOf(pt));Ht&&(tt+=" · "+Ht),dt=W+1800}}let gt=1/0;Tt=null,ne.forEach((pt,Dt)=>{if(Ct.has(Dt))return;const Ht=V.distanceTo(pt.position);Ht<1.85?(R(pt.position,W),Ct.add(Dt),pt.visible=!1,tt=[Kt[Dt],la(i,"piece"+Dt)].filter(Boolean).join(" · "),dt=W+5500,ct(680+Dt*50)):Ht<gt&&(gt=Ht,Tt=pt.position)});const wt=Tt?Math.atan2(Tt.x-V.x,V.z-Tt.z)+Mt:0,Gt="↑↗→↘↓↙←↖"[(Math.round(wt*8/Pi)%8+8)%8];return[W<dt?"「"+tt+"」":Ct.size===Kt.length?"All fragments found":Gt+"  Find a spark · "+Math.ceil(gt)+" m",Ct.size+" / "+Kt.length]},dispose(){r.traverse(G=>{var V,W;(V=G.geometry)==null||V.dispose(),(W=G.material)==null||W.dispose(),G.isInstancedMesh&&G.dispose()}),_t.shadow.dispose(),$.dispose(),vt.dispose()}}}const R_=""+new URL("atlas-small-1HOPauSb.webp",import.meta.url).href,C_=""+new URL("atlas-CKfR4c88.webp",import.meta.url).href,Qn=Math.PI*2,Ue=i=>document.querySelector(i);function of(i){let t=17;for(const e of i)t=Math.imul(t,31)+e.charCodeAt(0)>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function L_(i,t,e,n,s,r,o){const a=new Hx({canvas:i,antialias:!0}),c=new fr,l=new ln(68,1,.04,65);c.background=new ie(1381440),c.fog=new ws(2170960,.055);const f=l.position;f.set(0,1.56,t.length?-1:2);let u=(e==null?void 0:e.yaw)||0,p=(e==null?void 0:e.pitch)??(t.length?0:.28),d=(e==null?void 0:e.idx)||0,g=null;e&&f.copy(e.pos);const v=new AbortController,m=(O,j,gt)=>O.addEventListener(j,gt,{signal:v.signal}),h=matchMedia("(pointer:coarse), (max-width:700px)").matches;let _=h?1.25:1.6;function y(){a.setPixelRatio(Math.min(devicePixelRatio,_)),a.setSize(innerWidth,innerHeight),l.aspect=innerWidth/innerHeight,l.updateProjectionMatrix()}y(),m(window,"resize",y);function M(O,j,gt,wt=0,Gt=0,pt=0){const Dt=new ae(j,gt);return O.add(Dt),Dt.position.set(wt,Gt,pt),Dt}const w=O=>new we(O),S=new hn({color:16761964,metalness:.48,roughness:.25}),x=new hn({color:2433086});c.add(new hr(16772607,11638271,1.6));const E=new Ss(16768687,2.6);E.position.set(3,5,3),c.add(E);function I(O,j,gt,wt=.015,Gt=S){const pt=M(O,new Ee(j,wt,8,80),Gt,0,gt);return pt.rotation.x=Math.PI/2,pt}const b=new Gd().load(h?R_:C_,()=>{L[1].needsUpdate=!0}),L=[0,1].map(O=>{const j=O?b.clone():b;return j.colorSpace=xn,j.repeat.x=.497,j.offset.x=O*.5+.001,j.anisotropy=4,j}),F=new _i(4.31,8.58),C=new De(.14,.19,8.6,12);for(let O=0;O<12;O++){const j=new Le;c.add(j),j.rotation.y=Qn*O/12;const gt=L[+(O%3===0)];M(j,F,w({map:gt,color:13024746}),0,4.29,-8),M(j,F,w({map:gt,color:8879817}),0,-4.29,-8).scale.y=-1,M(j,C,x,2.14,4.3,-7.89);for(const wt of[.22,7.98,8.4])M(j,new De(.25,.26,.12,12),S,2.14,wt,-7.89)}M(c,new vs(8.5,100),w({color:593193,transparent:!0,opacity:.77}),0,0).rotation.x=-Math.PI/2;for(const O of[1.2,1.32,3.21,3.28,4.75,4.83,7.5])I(c,O,.012,.01);for(let O=0;O<48;O++){const j=Qn*O/48,gt=M(c,new pe(.08),S,Math.sin(j)*3.06,.018,Math.cos(j)*3.06);gt.rotation.y=j,gt.scale.set(.48,.12,O%4?1:3)}for(const O of[5.8,6.1,8.48])I(c,O===8.48?8:2.7,O,.045);const B=document.createElement("canvas");B.width=B.height=128;const z=B.getContext("2d"),k=z.createRadialGradient(64,64,0,64,64,64);k.addColorStop(0,"white"),k.addColorStop(.28,"#ffffff60"),k.addColorStop(1,"#ffffff00"),z.fillStyle=k,z.fillRect(0,0,128,128);const H=new pd(B);function X(O,j,gt,wt,Gt){const pt=new fd(new zf({map:H,color:j,transparent:!0,opacity:Gt,blending:er,depthWrite:!1}));return pt.scale.setScalar(gt),pt.position.y=wt,O.add(pt),pt}function P(O,j,gt,wt,Gt,pt,Dt=Math.random){const Ht=[];for(let re=0;re<j;re++){const Se=Dt()*Qn,Qt=Math.sqrt(Dt())*gt;Ht.push(Math.sin(Se)*Qt,Dt()*wt,Math.cos(Se)*Qt)}const Pt=new Oe;Pt.setAttribute("position",new de(Ht,3));const Yt=new Hf(Pt,new yl({color:Gt,size:pt,map:H,transparent:!0,depthWrite:!1,blending:er}));return O.add(Yt),Yt}const J=P(c,2600,8,11,16768415,.073);P(c,2600,14,3,11656703,.12).position.y=8.5;const ht=[];for(let O=0;O<3;O++)I(c,1.25+O*.28,4.8,.019).rotation.set(.55+O*.9,O*1.7,.4);const _t=M(c,new Ge(.44,36,24),w({color:16772541}),0,4.8);X(_t,16759912,4,0,.83);for(let O=0;O<12;O++){const j=O*Qn/12,gt=M(c,new pe(.1),w({color:16766090}),Math.sin(j)*2.7,5.94,Math.cos(j)*2.7);gt.scale.y=1.7}function mt(O,j){const gt=of(O.id+O.text),wt=j*Qn/12,Gt=new Le;c.add(Gt),Gt.position.set(Math.sin(wt)*4,0,-Math.cos(wt)*4);const pt=new ie(O.hue).offsetHSL((gt()-.5)*.12,0,-.09);for(const[We,Qe,Sn,dn,ci]of[[.47,.56,.08,.16,x],[.22,.37,.48,.68,x],[.44,.22,.87,.17,S],[.46,.46,.98,.09,x]])M(Gt,new De(We,Qe,dn,32),ci,0,Sn);for(const[We,Qe]of[[.55,.065],[.47,.16],[.32,.4],[.245,.74],[.46,1.025]])I(Gt,We,Qe);I(Gt,.34,1.03,.012,w({color:pt}));const Dt=new Le;Gt.add(Dt),Dt.position.y=1.56;const Ht=.24+gt()*.105,Pt=.85+gt()*.42,Yt=gt()*.13,re=[[0,-.31],[.16,-.3],[Ht,-.21],[Ht+.028,-Yt],[Ht,.08],[.12,.24],[.085,.29],[.09,.39]],Se=new El(re.map(([We,Qe])=>new qt(We,Qe*Pt))),Qt=new Tl(Se.getPoints(44),48),ze=new Fn({transparent:!0,depthWrite:!1,uniforms:{tint:{value:pt}},vertexShader:`
 varying vec3 N,V;
 void main(){vec4 p=modelViewMatrix*vec4(position,1.);N=normalMatrix*normal;V=-p.xyz;gl_Position=projectionMatrix*p;}`,fragmentShader:`
 varying vec3 N,V;uniform vec3 tint;
 void main(){vec3 n=normalize(N),v=normalize(V);float f=pow(1.-abs(dot(n,v)),2.);
 float s=pow(max(0.,dot(reflect(-v,n),normalize(vec3(-.6,.7,.3)))),28.);
 gl_FragColor=vec4(tint*(.52+f)+vec3(f*.85+s),.23+.73*f+.68*s);
 #include <colorspace_fragment>
 }`});M(Dt,Qt,ze);const Je=M(Dt,new li(.084+gt()*.04,0),new Ud({color:pt,emissive:pt,emissiveIntensity:.65,flatShading:!0})),$e=I(Dt,.177,0,.005);$e.rotation.z=gt()*3,$e.rotation.x=gt()*2,P(Dt,85,Ht*.74,.34,16777215,.026,gt).position.y=-.18,X(Dt,pt,1.6,0,.48),X(Dt,pt,.68,0,.95);const Pe=.39*Pt;for(const We of[Pe,Pe-.085])I(Dt,.104,We,.019);M(Dt,new De(.083,.07,.112,20),S,0,Pe+.052),M(Dt,new pe(.058),w({color:pt}),0,Pe+.15),I(Dt,.161,-.298*Pt,.014);const Ie=M(Dt,new Ge(.43,12,8),w({visible:!1}));Ie.userData.i=j,ht.push({base:Gt,body:Dt,core:Je,hit:Ie,phase:gt()*Qn})}const nt=Math.floor(d/12)*12;t.slice(nt,nt+12).forEach(mt);const ft=new Le;c.add(ft);for(let O=0;O<36;O++){const j=Qn*O/36,gt=2.5+Math.sin(7*j)*1.3,wt=M(ft,new pe(.06),w({color:O%2?16768161:10091263}),Math.sin(j)*gt,3.4+Math.cos(j*5)*.64,Math.cos(j)*gt);wt.scale.y=1.8,X(wt,wt.material.color,.78,0,.7)}const At=Ue("#help"),Q=Ue("#focusDream"),ot=Ue("#stick"),K=new Set,xt=new qt,q=new Il,$=getComputedStyle(ot).display!=="none";function vt(O){if(d=(O+t.length)%t.length,Math.floor(d/12)*12!==nt){o({idx:d,pos:new Z(0,1.56,0),yaw:-d%12*Qn/12,pitch:0});return}g=ht[d-nt].base.position.clone().multiplyScalar(.51),g.y=1.56,s(460+d%12*24)}let St=!1,Rt,it=null,Bt=null,Et,Ft=0;const Nt=Ue("#room"),yt=Ue("#back");let at=null;const bt=document.createElement("button");bt.id="gate",bt.textContent=me("✧ 伙伴家园");const U=i_(Nt,bt,t.length>0),Zt=pu(Ue("#tourBar"),ne),Kt=$x(Ue("#tourBar"),t,O=>{const j=O%12*Qn/12;o({idx:O,yaw:-j,pitch:0,pos:new Z(Math.sin(j)*2,1.56,-Math.cos(j)*2),direct:!0})}),Wt=document.createElement("button");Wt.id="sail",Wt.textContent=A("✧ 每周探险","✧ Weekly quest"),Ue("#tourBar").append(Wt),Wt.onclick=()=>{at||it||Bt||(Ct(),U.close(),Nt.classList.add("visiting"),Tt(!1))};function Tt(O,j=0,gt=!1){at==null||at.dispose(),Ct(),at=(O?Kx:Yx)({reset:Ct,joy:xt,chart:()=>Tt(!O,j,gt),id:j,hard:gt,swap:(wt,Gt=gt)=>Tt(!1,wt,Gt),room:Nt,renderer:a,glow:X,sparks:P,keys:K,exit:Lt,still:n,ping:s})}function ne(O,j){var Gt;if(["home","plant","wish","decor"].includes(O)&&U.invite()){at&&Lt();return}if(O==="dream"){at&&Lt(),U.close(),Q.click();return}at||bt.click();const gt=Ue("#haven");if(!gt)return;const wt={expand:"expand",plant:"tab1",decor:"tab2",home:"tab0"}[O];wt&&!(O==="home"&&gt.querySelector("#starterTask:not([hidden])"))&&((Gt=gt.querySelector('[data-action="'+wt+'"]'))==null||Gt.click()),(O==="gather"||O==="wish")&&(gt.querySelector('[data-life="open"]').click(),O==="wish"&&Ue("#islandLife [data-life=tab4]").click()),gt.querySelector("section p").textContent=j}function Lt(){try{Zt(Mn()),Kt()}catch{}Ct(),at==null||at.dispose(),at=null,Nt.classList.remove("visiting")}bt.onclick=()=>{it||at||Bt||(Ct(),U.close(),Nt.classList.add("visiting"),at=f_(Nt,a,X,P,n,s,Lt,K,xt,Ct,ne))};function $t(O){U.close();const j=t[O],gt=ht[O-nt];Zx(j),Et={idx:O,pos:f.clone(),yaw:u,pitch:p},g=null,Ct(),dt=null,a.shadowMap.enabled=!h,a.shadowMap.type=Ys,it=A_(j,of(j.id+j.text),X,P,h),Rt=u_(Nt,it.quest,s,()=>St=!1);const wt=gt.body.getWorldPosition(new Z),Gt=new ln(68,l.aspect,.04,80);if(Gt.position.set(0,it.flying?5:1.6,l.aspect<.6?5.35:4),it.flying){const Pt=document.createElement("div");Pt.id="flight",Pt.innerHTML='<button aria-label="Up">↑</button><button aria-label="Down">↓</button>',Nt.append(Pt);for(const[Yt,re]of[...Pt.children].entries()){const Se=Yt?"lower":"raise";re.onpointerdown=Qt=>{re.setPointerCapture(Qt.pointerId),K.add(Se)},re.onlostpointercapture=()=>K.delete(Se)}}const pt=new Nn(h?384:640,h?384:640),Dt=M(c,new vs(1,64),w({map:pt.texture,transparent:!0,depthTest:!1,fog:!1}));Dt.renderOrder=100,Dt.position.copy(wt),Bt={begin:performance.now(),center:wt,view:Gt,rt:pt,portal:Dt,from:l.quaternion.clone(),to:null};const Ht=l.clone();Ht.lookAt(wt),Bt.to=Ht.quaternion,Nt.className="entering",yt.textContent="‹ Museum",yt.onclick=()=>o(Et),Ue("#add").textContent="Journal",Ue("#add").onclick=()=>r(j,Et),Ue(".heading").firstChild.textContent="✧　"+me(j.title)+"　✧",Ue(".heading div").textContent="",Q.textContent="Follow light",Q.onclick=()=>{if(j.id==="SKY"&&(it.passed>=7||!it.nearest))return o(Et);it.quest.stop(),St=!St},i.setAttribute("aria-label","Dream world")}function N(){if(!Bt)return;const{rt:O,portal:j}=Bt;c.remove(j),j.geometry.dispose(),j.material.dispose(),O.dispose(),Bt=null}function R(O){const{begin:j,center:gt,view:wt,rt:Gt,portal:pt,from:Dt,to:Ht}=Bt,Pt=n?1:Math.min(1,Math.max(0,(O-j)/2700)),Yt=Pt*Pt*(3-2*Pt);f.lerpVectors(Et.pos,gt,Yt*.982),l.quaternion.slerpQuaternions(Dt,Ht,Math.min(1,Yt*3)),pt.quaternion.copy(l.quaternion),pt.scale.setScalar(.105+.32*Yt),pt.material.opacity=Math.min(1,Pt*4);const re=l.aspect;wt.aspect=re,wt.updateProjectionMatrix();const Se=2*f.distanceTo(gt)*Math.tan(l.fov*Math.PI/360),Qt=pt.scale.x*2/Se;Gt.texture.repeat.set(Qt/re,Qt),Gt.texture.offset.set(.5-Qt/re/2,.5-Qt/2),it.update(n?0:Pt,wt.position,O,s),a.setRenderTarget(Gt),a.render(it.scene,wt),a.setRenderTarget(null),a.render(c,l),(Qt>Math.hypot(1,re)||Pt===1)&&(N(),u=p=0,f.copy(wt.position),Ft=n?0:Pt,Nt.className="dreaming",Ct(),s(1046))}function lt(O){if(it)return;const j=ht[O-nt];if(Math.hypot(f.x-j.base.position.x,f.z-j.base.position.z)>2.65){vt(O);return}s(880),$t(O)}Ue("#prev").onclick=()=>vt(d-1),Ue("#next").onclick=()=>vt(d+1),Q.onclick=()=>t.length?lt(d):Ue("#add").click();for(const O of["#prev","#next"])Ue(O).hidden=t.length<2;m(window,"keydown",O=>{if(!document.querySelector("#friends,#islandLife[open],#weekBook[open],#album[open]")){if(at){O.code==="Escape"?Lt():K.add(O.code);return}if(O.code==="KeyE"&&t.length&&!O.repeat){it&&!Bt?Rt.activate():lt(d);return}if(it&&O.code==="Escape"){o(Et);return}it!=null&&it.flying&&O.code==="Space"&&O.preventDefault(),K.add(O.code)}}),m(window,"keyup",O=>K.delete(O.code));function Ct(){K.clear(),xt.set(0,0),ot.firstChild.style.transform=""}m(window,"blur",Ct);function tt(O){const j=ot.getBoundingClientRect();xt.set(O.clientX-j.left-48,O.clientY-j.top-48).clampLength(0,34),ot.firstChild.style.transform="translate("+xt.x+"px,"+xt.y+"px)",xt.divideScalar(34)}ot.onpointerdown=O=>{ot.setPointerCapture(O.pointerId),tt(O)},ot.onpointermove=O=>{ot.hasPointerCapture(O.pointerId)&&tt(O)},ot.onlostpointercapture=()=>{xt.set(0,0),ot.firstChild.style.transform=""};let dt;i.onpointerdown=O=>{dt||(i.setPointerCapture(O.pointerId),at==null||at.start(O),dt={x:O.clientX,y:O.clientY,id:O.pointerId,total:0})},i.onpointermove=O=>{if((dt==null?void 0:dt.id)!==O.pointerId)return;const j=O.clientX-dt.x,gt=O.clientY-dt.y;if(dt.total+=Math.hypot(j,gt),dt.x=O.clientX,dt.y=O.clientY,at)return at.move(O,j,gt,dt.total);dt.total>5&&(g=null,u-=j*.005,p=gs.clamp(p-gt*.004,-1.18,1.4))},i.onpointercancel=O=>{O.pointerId===(dt==null?void 0:dt.id)&&(at==null||at.finish(!0),dt=null)},i.onpointerup=O=>{if((dt==null?void 0:dt.id)!==O.pointerId)return;const j=dt.total<6;if(dt=null,at==null||at.finish(j),!j||Bt)return;if(at)return at.tap(O);if(q.setFromCamera(new qt(2*O.clientX/innerWidth-1,1-2*O.clientY/innerHeight),l),it){it.touch(q,performance.now(),s);return}const gt=q.intersectObjects(ht.map(wt=>wt.hit),!1)[0];gt&&lt(nt+gt.object.userData.i)};let G=performance.now();const V=new Z,W=new Z,ct=new Z(0,1,0);let Mt=0,D=0;function et(O){var Se;const j=Math.min(.075,(O-G)/1e3);if(G=O,at)return at.frame(O);if(Bt){R(O);return}if(h&&!document.hidden&&(Mt++,D+=j,Mt===60)){const Qt=D>2.25?Math.max(.85,_-.2):D<1.25?Math.min(1.25,_+.1):_;Qt!==_&&(_=Qt,y()),Mt=D=0}const gt=n?0:O*.001;J.rotation.y=gt*.018,ft.rotation.y=gt*.038;const wt=Qt=>Number(K.has(Qt)),Gt=wt("ArrowLeft")-wt("ArrowRight");if(u+=Gt*j*1.8,V.set(wt("KeyD")-wt("KeyA")+xt.x,0,wt("KeyS")-wt("KeyW")+wt("ArrowDown")-wt("ArrowUp")+xt.y).clampLength(0,1),it!=null&&it.quest.talk.current){St=!1,Ct(),Rt.update();const Qt=f.clone(),ze=l.quaternion.clone();it.quest.frameSpeaker(l),a.render(it.scene,l),f.copy(Qt),l.quaternion.copy(ze);return}if(it){const Qt=it.flying?Math.sign(wt("Space")+wt("raise")-wt("ShiftLeft")-wt("ShiftRight")-wt("lower")):0;(V.lengthSq()||Gt||dt||Qt)&&(St=!1,it.quest.stop());const ze=it.quest.destination||(St?it.nearest:null);if(ze){V.subVectors(ze,f),it.flying||(V.y=0);const Qe=Math.atan2(-V.x,-V.z)-u;u+=Math.atan2(Math.sin(Qe),Math.cos(Qe))*(n?1:1-Math.exp(-j*5)),p*=Math.exp(-j*5);const Sn=V.length(),dn=it.quest.destination?it.quest.stopDistance:.6;f.addScaledVector(V.normalize(),n?Math.max(0,Sn-dn):Math.min(Sn,j*4.4*it.quest.boost))}else it.flying&&(V.applyAxisAngle(new Z(1,0,0),p),Qt&&(V.y=Qt)),f.addScaledVector(V.applyAxisAngle(ct,u),j*(it.flying?6.4:4.2));l.rotation.set(p,u,0,"YXZ"),Ft+=n?0:j;const[Je,$e]=it.update(Ft,f,O,s,u);Rt.update(),(Je.startsWith("「")||!it.nearest)&&(St=!1);const Pe=((Se=t[d])==null?void 0:Se.id)==="SKY"&&(it.passed>=7||!it.nearest);Q.hidden=!Pe&&(!it.nearest||Je.startsWith("「"));const Ie=Pe?"✧ My museum":St?"Stop":"Follow light";Q.textContent!==Ie&&(Q.textContent=Ie),At.textContent!==Je&&(At.textContent=Je);const We=it.flying?($?"Hold ↑ ↓ to fly":"Space up · Shift down")+"　"+f.y.toFixed(1)+" m　✦ "+$e+"　◎ "+it.passed+"/7":"Fragments　"+$e;Ue(".heading div").textContent!==We&&(Ue(".heading div").textContent=We),a.render(it.scene,l);return}if((V.lengthSq()||Gt)&&(g=null),g){const Qt=n?1:1-Math.exp(-j*5);f.lerp(g,Qt);const ze=Math.atan2(-g.x,-g.z)-u;u+=Math.atan2(Math.sin(ze),Math.cos(ze))*Qt,p*=1-Qt,f.distanceTo(g)<.01&&Math.cos(ze)>.999&&(g=null)}else f.addScaledVector(V.applyAxisAngle(ct,u),j*2.9);f.y=0,f.clampLength(0,7.35);for(const Qt of ht)V.subVectors(f,Qt.base.position),V.length()<.83&&f.copy(Qt.base.position).add(V.setLength(.83));f.y=1.56,l.rotation.set(p,u,0,"YXZ"),l.getWorldDirection(W);let pt=.86;ht.forEach(({body:Qt,base:ze,core:Je,phase:$e},Pe)=>{Qt.position.y=1.56+.053*Math.sin(gt*1.45+$e),Qt.rotation.y=gt*.47+$e,Je.rotation.x=gt+$e,V.subVectors(ze.position,f),V.y=0;const Ie=V.normalize().dot(W);!g&&Ie>pt&&(pt=Ie,d=nt+Pe)});const Dt=ht[d-nt],Ht=Dt&&Math.hypot(f.x-Dt.base.position.x,f.z-Dt.base.position.z)<=2.65,Pt=Dt?(Ht?"Visit":"Approach")+" · "+me(t[d].title):"Write a dream",Yt=t[d],re=Yt?(t.length>12?"Room "+(nt/12+1)+" · ":"")+Yt.date+"　·　"+Yt.symbols.split(" · ")[0]+"　·　"+(d+1)+" / "+t.length:"Write a dream to light a bottle";Ue(".heading div").textContent!==re&&(Ue(".heading div").textContent=re),Q.textContent!==Pt&&(Q.textContent=Pt,At.textContent=$?"Move with joystick · Drag to look · Tap a bottle":"WASD to move · Drag to look · Press E"),a.render(c,l)}return e!=null&&e.direct&&(l.rotation.set(p,u,0,"YXZ"),$t(d)),e!=null&&e.direct||U.start(),a.setAnimationLoop(et),()=>{N(),Lt(),it==null||it.dispose(),v.abort(),a.setAnimationLoop(null),c.traverse(O=>{var j,gt;(j=O.geometry)==null||j.dispose(),(gt=O.material)==null||gt.dispose()}),L.forEach(O=>O.dispose()),H.dispose(),a.dispose(),a.forceContextLoss()}}export{L_ as explore};
