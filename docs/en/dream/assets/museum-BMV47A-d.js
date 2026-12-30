import{s as q,l as Gn,j as Fr,c as ii,f as Yi,t as ye,a as Uo,p as Hn,i as vs,b as Oa,d as kc,e as Tr,g as Or,r as Ju,h as ea,k as $u,m as wi,n as ui,o as Qu,q as ju,u as Sl,v as tf,w as Ar,x as ef,y as Ba,z as nf,A as na,B as sf,C as ys,D as rf,E as za,F as af,G as of}from"./index-C-VuYqbH.js";const zn={fish:["银鳞鱼","Silverscale",4,2],ore:["星矿","Star ore",5,3],wood:["星木","Wood",4,2],dew:["月露","Dew",3,1],dust:["星砂","Dust",6,3],stew:["月露鱼汤","Moon soup",0,8],grill:["星火烤鱼","Star roast",0,12],tank:["星海鱼缸","Star aquarium",0,17],clock:["潮汐钟","Tide clock",0,21],spring:["樱花灯","Bloom lantern"],summer:["珊瑚灯","Coral lantern"],fall:["枫叶灯","Maple lantern"],winter:["冰晶灯","Frost lantern"],coin:["月币","Coins"]},ka={stew:{fish:1,dew:1},grill:{fish:2,dust:1},tank:{fish:1,ore:2,wood:1},clock:{ore:3,wood:2,dust:1}},lf=[["winter","冰湖星祭","Frozen Lake Festival",{ore:3,stew:1}],["spring","花朝集会","Blossom Fair",{wood:2,fish:2}],["summer","潮汐夜市","Summer Tides",{fish:3,dew:1}],["fall","丰收晚宴","Harvest Feast",{grill:1,wood:2}]],rn=i=>q(...zn[i]),_i=(i,t)=>{var n;const e=["wood","dew","dust"].indexOf(t);return e>=0?i.bag[e]:((n=i.life)==null?void 0:n.stock[t])||0},Ga=(i,t)=>Object.entries(t).every(([e,n])=>_i(i,e)>=n);function xi(i,t,e){if(["tank","clock","spring","summer","fall","winter"].includes(t)&&(e>0||_i(i,t)>0)){const s=i.keepsakes??(i.keepsakes=[]);s.includes(t)||s.push(t)}const n=["wood","dew","dust"].indexOf(t);n>=0?i.bag[n]+=e:i.life.stock[t]=_i(i,t)+e}function Ji(i){const t=new Date(i),e=t.getMonth(),n=t.getFullYear(),s=Math.floor(Date.UTC(n,e,t.getDate())/864e5),r=lf[Math.floor((e+1)%12/3)];return{serial:s,season:r,festival:r[0]+(n+(e===11?1:0)),tasks:["fish","ore",["cook","sell","craft"][s%3]]}}function ks(i,t){const e=i.life??(i.life={stock:{coin:10},jobs:{},festivals:[],thanks:{},boost:0}),{serial:n}=Ji(t);return(!e.day||e.day.serial!==n)&&(e.day={serial:n,progress:{},claimed:[],wishes:[]}),e}function Gc(i){return Array.from(i).reduce((t,e)=>t+e.codePointAt(0),0)}const Hc=(i,t)=>["fish","ore","stew","grill"][(Gc(i)+t)%4],bs=(i,t)=>["fish","ore","wood"][(Gc(i)+t)%3];function cf(i,t,e){var r;const n=ks(i,e),s=[];for(const a of t){const o=(r=n.jobs)[a]??(r[a]={since:e}),l=Math.max(0,Math.floor((e-o.since)/9e4));if(!l)continue;const c=bs(a,Ji(o.since).serial),u=Math.min(l,6)*(1+Math.min(2,Math.floor((n.thanks[a]||0)/3)));xi(i,c,u),s.push({who:a,id:c,n:u}),o.since+=l*9e4}return s}function uf(i,t,e,n=[],s=Date.now()){var m,_;const r=ks(i,s),a=r.day,{festival:o,season:l,tasks:c}=Ji(s);let u={},f={},d=t;if(t==="catch"&&["fish","ore"].includes(e)){i.gathers=Math.min(2,(i.gathers||0)+1);const v=n.some(p=>bs(p,a.serial)===e);f[e]=1+Number(v)+ +(r.boost>0),r.boost&&r.boost--,d=e}else if(t==="make"&&Object.hasOwn(ka,e))u=ka[e],f[e]=1,d=["stew","grill"].includes(e)?"cook":"craft";else if(t==="eat"&&["stew","grill"].includes(e)){if(r.boost||!_i(i,e))return;u[e]=1,r.boost=e==="stew"?3:5}else if(t==="buy"&&((m=zn[e])!=null&&m[2]))u.coin=zn[e][2],f[e]=1;else if(t==="sell"&&((_=zn[e])!=null&&_[3]))u[e]=1,f.coin=zn[e][3];else if(t==="wish"&&n.includes(e)){if(a.wishes.includes(e))return;u[Hc(e,a.serial)]=1,f={coin:12,dust:1}}else if(t==="daily"&&c.includes(e)){if(a.claimed.includes(e)||!a.progress[e])return;f={coin:6,wood:1}}else if(t==="season"&&e===o){if(r.festivals.includes(o))return;u=l[3],f={[l[0]]:1,coin:15}}else return;if(Ga(i,u)){t==="wish"&&(a.wishes.push(e),r.thanks[e]=(r.thanks[e]||0)+1),t==="daily"&&a.claimed.push(e),t==="season"&&r.festivals.push(o),a.progress[d]=(a.progress[d]||0)+1;for(const[v,p]of Object.entries(u))xi(i,v,-p);for(const[v,p]of Object.entries(f))xi(i,v,p);return f}}const Vc=[["#48dbff","潮汐来信","海浪","Waves"],["#63f6bc","林间秘语","森林","Forest"],["#c4a1ff","失重漫游","飞翔","Flight"],["#909cff","午夜迷宫","迷路","Getting lost"],["#ff9dbb","旧日放映厅","家人","Family"],["#ffcc72","奇遇手记","沙漠","Desert"],["#ffa7d0","樱雨回廊","樱花","Cherry blossoms"],["#a3eaff","雪灯夜话","雪村","Snow village"],["#64dcff","守灯人的海","灯塔","Lighthouse"],["#ff995f","风的信笺","风车","Windmill"]],Br=["tank","clock","spring","summer","fall","winter"],os={aqua:["潮光羽","Tide wings"],rose:["绯樱冠","Petal crown"],star:["星环斗篷","Orbit mantle"]};function ff(i){!i.id||i.id==="SKY"||ii(t=>{const e=t.album??(t.album={}),n=e.seen??(e.seen=[]);return n.includes(i.id)?!1:(n.push(i.id),!0)})}function Ha(i,t,e){var m,_;const n=i.album||{},s=Object.keys(e.friends).map(v=>Hn(v,e)),r=new Set([...n.seen||[],...Object.keys(i.claims||{}).map(v=>v.split(".")[0]),...s.flatMap(v=>v.memories.map(p=>p.id)),...t.filter(v=>v.adventure).map(v=>v.id)]),a=i.plots[0].flatMap(v=>(v==null?void 0:v.room)||[]).filter(Boolean),o=Br.filter(v=>{var p,h,x,w,M;return((p=i.life)==null?void 0:p.stock[v])>0||a.some(b=>b.id===v)||((h=i.keepsakes)==null?void 0:h.includes(v))||((w=(x=i.life)==null?void 0:x.festivals)==null?void 0:w.some(b=>b.startsWith(v)))||v==="clock"&&((M=i.week)==null?void 0:M.paid.includes(6))}),l=t.filter(v=>r.has(v.id)),c=new Set(l.map(v=>v.hue)),u=Vc.filter(([v])=>c.has(v)).length,f=s.reduce((v,p)=>v+p.score,0),d=[["first","点灯人","Lamplighter","探索梦境","Explore dreams",l.length,1],["sea","逐浪者","Wave rider","探索不同主题","Explore themes",u,3,"aqua"],["week","月湾居民","Bay resident","领取七日成长奖励","Claim journey rewards",((m=i.week)==null?void 0:m.paid.length)||0,7,"orrery"],["friends","知心旅伴","Kindred soul","累计伙伴好感","Earn hearts",f,15,"rose"],["tales","藏星人","Star keeper","解锁小岛奇遇","Discover island tales",i.events.length,3,"tree"],["rare","寻宝家","Treasure hunter","集齐不同珍藏","Collect rare items",o.length,3,"star"],["worlds","梦境绘图师","Dream cartographer","探索不同主题","Explore themes",u,10],["evolve","星契导师","Spirit mentor","进化伙伴","Evolve spirits",s.filter(v=>v.form).length,3],["library","百梦馆长","Grand archivist","探索不同梦瓶","Explore bottles",l.length,100],["master","星灵守护者","Spirit guardian","培养大师伙伴","Master spirits",s.filter(v=>v.master).length,3],["seasons","四季拾光者","Season collector","集齐四季灯","Collect seasonal lamps",o.filter(v=>Br.indexOf(v)>1).length,4],["month","守夜人","Night watch","累计签到","Check in",((_=i.week)==null?void 0:_.count)||0,30]];return{a:n,friends:s,visited:r,found:o,tasks:d,n:u}}function hf(i,t,e,n){const s=Ha(i,t,e).tasks.find(o=>o[0]===n);if(!s||s[5]<s[6])return!1;const r=i.album??(i.album={}),a=r.paid??(r.paid=[]);return a.includes(n)?!1:(a.push(n),r.title=n,Yi[s[7]]&&(ks(i,Date.now()),xi(i,s[7],1)),!0)}function df(i,t,e){const n=(o,l,c,u)=>{const f=document.createElement(l);return f.textContent=c,u&&(f.onclick=u),o.append(f),f},s=n(i,"button","",a);s.id="albumOpen";function r(){try{const{a:o,tasks:l}=Ha(Gn(),t,Fr()),c=l.find(f=>f[0]===o.title),u=l.filter(f=>{var d;return f[5]>=f[6]&&!((d=o.paid)!=null&&d.includes(f[0]))}).length;s.textContent=(c?"✧ "+q(c[1],c[2])+" · ":"")+q("成就与图鉴","Collections")+(u?"  ✦ "+u:"")}catch{s.hidden=!0}}r();function a(){const o=n(document.body,"dialog","");o.id="album",o.ariaLabel=q("成就与图鉴","Collections");const l=n(o,"div","");l.className="albumTop";const c=n(l,"strong","");n(l,"button","×",()=>o.close()).ariaLabel=q("关闭","Close");const u=n(o,"div","");u.className="albumTabs";const f=n(o,"small","");f.setAttribute("role","status");const d=n(o,"div","");d.className="albumGrid";let m=0;const _=[q("成就","Awards"),q("梦境","Dreams"),q("伙伴","Friends"),q("珍藏","Rare")].map((p,h)=>n(u,"button",p,()=>{m=h,v(),d.scrollTop=0}));function v(p=""){var C;const h=d.scrollTop,x=Fr(),w=Gn(),{tasks:M,visited:b,found:y,friends:g,a:T,n:N}=Ha(w,t,x),E=T.paid||[],D=(O,P)=>{const F=n(d,"div","");return n(F,"strong",O),n(F,"small",P),F};function U(O,P){const F=ii(O);r(),v(F?P:q("未保存，请重试","Could not save. Try again."))}if(_.forEach((O,P)=>O.setAttribute("aria-pressed",String(m===P))),d.replaceChildren(),c.textContent=[q("终身成就","Lifetime awards")+" · "+E.length+"/"+M.length,q("梦境图鉴","Dream atlas")+" · "+N+"/10",q("伙伴收藏册","Companions")+" · "+g.length,q("珍藏","Rare finds")+" · "+y.length+"/6"][m],f.textContent=p||[q("领奖后自动佩戴称号，可随时更换。","Claim a title to wear it. Switch anytime."),q("进入梦瓶点亮主题，试飞不计入。","Visit a personal dream to light its theme."),q("在梦里交谈结识伙伴。外观会随伙伴登岛、入梦。","Meet friends in dreams. Looks travel with them."),q("已获得的物品放置或出售后仍会留在图鉴。","Placed or sold items stay in your collection.")][m],m===0){const O=P=>E.includes(P[0])?2:P[5]>=P[6]?0:1;for(const[P,F,z,Z,I,K,ut,ht]of M.sort((St,et)=>O(St)-O(et))){const St=os[ht]?q("外观 · ","Look · ")+q(...os[ht]):ht?q("家具 · ","Decor · ")+q(...Yi[ht]):"",et=D("✧ "+q(F,z),q(Z,I)+"  "+Math.min(K,ut)+"/"+ut),at=n(et,"progress","");at.max=ut,at.value=K,St&&n(et,"small",St);const At=E.includes(P);if(At||K>=ut){const Q=n(et,"button",T.title===P?q("佩戴中","Wearing"):At?q("佩戴","Wear"):q("领取","Claim"),()=>U(st=>{var J;return At?(J=st.album)!=null&&J.paid.includes(P)?(st.album.title=P,!0):!1:hf(st,t,x,P)},q("已佩戴 · ","Wearing · ")+q(F,z)+(ht&&!At?os[ht]?q(" · 在伙伴页换装"," · Dress up in Friends"):q(" · 进屋摆放家具"," · Place inside a house"):"")));Q.disabled=T.title===P,Q.dataset.award=P}}}else if(m===1){const O=new Map;t.forEach((P,F)=>{O.has(P.hue)||O.set(P.hue,[]),O.get(P.hue).push(F)});for(const[P,F,z,Z]of Vc){const I=O.get(P)||[],K=I.filter(ht=>b.has(t[ht].id)).length,ut=D((K?"✦ ":"◇ ")+ye(F),I.length?q("已探索 ","Visited ")+K+"/"+I.length:q("线索 · ","Hint · ")+q(z,Z));if(ut.style.borderLeftColor=P,I.length){let ht=I.find(at=>!b.has(t[at].id))??I[0];const St=()=>b.has(t[ht].id)?q("重温","Replay"):q("探索","Explore");if(I.length>1){const at=n(ut,"select","");at.ariaLabel=ye(F);for(const At of I){const Q=t[At];n(at,"option",(b.has(Q.id)?"✦ ":"◇ ")+Q.date+" · "+Q.symbols).value=At}at.value=ht,at.onchange=()=>{ht=Number(at.value),et.textContent=St()}}else n(ut,"small",t[ht].date+" · "+t[ht].symbols);const et=n(ut,"button",St(),()=>{o.close(),e(ht)})}}}else if(m===2){const O=M.filter(P=>E.includes(P[0])&&os[P[7]]).map(P=>P[7]);for(const P of g){const F=D(ye(P.id)+(Uo(x).includes(P.id)?q(" · 在队"," · Team"):""),"♥ "+P.score+" · "+P.memories.length+q(" 场梦"," dreams")+" · "+ye(P.nature));if(n(F,"small",P.form?ye(P.form.name):P.unlocked?q("已结契","Bonded"):q("2 场梦和 5 ♥ 后可组队","Team up at 2 dreams and 5 ♥")),O.length)for(const z of["",...O]){const Z=n(F,"button",z?q(...os[z]):q("原貌","Original"),()=>U(I=>{var ut;const K=(ut=I.album).skins??(ut.skins={});return K[P.id]=z,!0},q("换装成功，下次见面生效","Equipped for your next meeting")));Z.disabled=(((C=T.skins)==null?void 0:C[P.id])||"")===z,Z.dataset.skin=z}}for(const P of["白狐狸","白鹿","猫头鹰","鲸鱼","兔子"])x.friends[P]||D("◇ "+ye(P),q("试着梦见它，再和它说说话。","Dream of this friend and say hello."))}else for(const O of Br)D((y.includes(O)?"✦ ":"◇ ")+rn(O),y.includes(O)?q("已收藏","Collected"):Br.indexOf(O)<2?q("在小岛「生活」制作","Craft in Island Life"):q("在对应季节的活动中兑换","Redeem at the seasonal festival"));d.scrollTop=h}v(),o.onclose=()=>o.remove(),o.showModal()}return r}const Va=[{wood:2},{dew:2},{dust:2},{wood:3,dew:2},{fish:2},{ore:3},{coin:30}],Wc=[{coin:8},{wood:3},{dust:3},{dew:4},{coin:15},{wood:4,dust:2},{clock:1,coin:50}],wn=[["窗边的信","Window Letter","用建房礼包建一间小屋，再邀我入住吧。","Build a lodge with your kit and invite me in.","home"],["瓶中寻星","Starlight","点梦瓶进入自己的梦，跟着光收集一枚碎片。没有梦瓶就先记梦吧。","Enter your own bottle and follow the light to a fragment. Write a dream first if needed.","dream"],["月湾采集","Gather","在「生活」钓鱼或采矿，成功两次就好。","Catch fish or mine twice in Life.","gather"],["新岸线","New shores","攒齐 4 星木、2 月露、2 星砂，和我扩建小岛。","Gather 4 wood, 2 dew and 2 dust to grow our island.","expand"],["花间访客","Garden Visitor","种花浇水，花开后别急着收，留在岛上等我带来萤火虫。","Water a flower. Leave it in bloom and stay on the island until I visit.","plant"],["小小心愿","Make a wish","去「生活」看看伙伴的心愿，送出一份礼物。","Visit Wishes in Life and give a friend a gift.","wish"],["月湾合奏","Moon Bay Duet","在两场梦中与另一位伙伴攒够 5 ♥。放一件装饰，留在岛上等两位居民相聚。","Earn 5 ♥ with another friend across two dreams. Place decor and stay for two residents to meet.","decor"]];function Es(i,t=Date.now()){var l;const e=i.week||{count:0,paid:[]},n=[0,1,2].map(c=>i.events.some(u=>u.which===c)),s=i.gathers||0,r=[n[0],Object.keys(i.claims||{}).some(c=>c.includes(".piece")),s>=2,!!i.level,n[1],Object.values(((l=i.life)==null?void 0:l.thanks)||{}).some(Boolean),n[2]],a=r.map((c,u)=>u<e.count&&c&&!e.paid.includes(u)),o=Ji(t).serial;return{w:e,today:o,can:e.last==null||o>e.last,done:r,ready:a,n:s}}function pf(i,t,e=Date.now()){const{w:n,today:s,can:r,ready:a}=Es(i,e);let o;if(t===-1){if(!r)return;o=Va[n.count%7],n.count++,n.last=s}else{if(!Number.isInteger(t)||!a[t])return;n.paid.push(t),o=Wc[t]}i.week=n,ks(i,e);for(const[l,c]of Object.entries(o))xi(i,l,c);return o}const Ys=i=>Object.entries(i).map(([t,e])=>rn(t)+" ×"+e).join(" · ");function Xc(i,t){return!i.starter&&[0,4,5,6].includes(t)?q("先领一位伙伴，带它登岛吧。","Adopt a companion and visit the island together."):q(wn[t][2],wn[t][3])}function mf(i){var o;if(!((o=i.starter)!=null&&o.paid))return"";const{w:t,ready:e,can:n,done:s}=Es(i),r=wn.findIndex((l,c)=>c<t.count&&!s[c]),a=e.some(Boolean)?q("礼物准备好啦，点领奖吧！","Your gift is ready. Tap Claim!"):r>=0?Xc(i,r):n?q("今天的签到礼物还在等你！","Your check-in gift is waiting!"):"";return a?ye(i.starter.name)+" · "+a:""}function qc(i,t,e=()=>{}){const n=document.createElement("button");n.className="weekBtn",i.prepend(n);function s(r){var o;const a=Es(r);if(n.textContent=a.can?q("✦ 签到","✦ Check in"):a.ready.some(Boolean)?q("✦ 领奖","✦ Claim"):q("七日成长","Journey"),i.tagName==="SECTION"&&((o=r.starter)!=null&&o.name)){const l=wn.findIndex((c,u)=>u<a.w.count&&!a.done[u]);n.textContent=ye(r.starter.name)+" · "+(!a.can&&!a.ready.some(Boolean)&&l>=0?q(wn[l][0],wn[l][1])+" ›":n.textContent)}}try{s(Gn())}catch{n.hidden=!0}return n.onclick=()=>{const r=document.createElement("dialog");r.id="weekBook",r.setAttribute("aria-label",q("七日成长","Seven-day journey")),document.body.append(r);const a=setInterval(()=>{var c;r.open&&Es(Gn()).can&&((c=r.querySelector("#dailyCheck"))!=null&&c.disabled)&&l()},3e4);r.onclose=()=>{clearInterval(a),r.remove()};const o=(c,u,f,d)=>{const m=document.createElement(u);return m.textContent=f,c.append(m),d&&(m.onclick=d),m};function l(c=""){var g,T;const u=Gn(),{w:f,can:d,done:m,ready:_,n:v}=Es(u);s(u),r.replaceChildren(),r.scrollTop=0;const p=o(r,"header","");o(p,"strong",q("七日成长","Seven-day journey")+" · "+Math.min(7,f.count)+"/7"),o(p,"button","×",()=>r.close()).ariaLabel=q("关闭","Close"),o(r,"small",c||q("每天签到解锁一项，漏签不重置。每签到七次循环发奖。","Check in to unlock a step. Missed days won’t reset progress. Gifts repeat every 7 visits.")).setAttribute("role","status");function x(N){let E;const D=ii(U=>!!(E=pf(U,N)));D&&e(D),l(D?"✦ +"+Ys(E):D===!1?q("存储空间不足","Check storage"):q("进度已更新","Progress updated"))}const w=o(r,"button",d?q("今日签到 · ","Check in · ")+Ys(Va[f.count%7]):q("✓ 已签到 · 明日 ","✓ Checked in · Next ")+Ys(Va[f.count%7]),()=>x(-1));w.disabled=!d,w.id="dailyCheck";const M=_.indexOf(!0)>=0?_.indexOf(!0):wn.findIndex((N,E)=>!f.paid.includes(E)&&!m[E]&&E<f.count),b=((g=u.starter)==null?void 0:g.name)||Object.keys(((T=u.life)==null?void 0:T.jobs)||{})[0],y=o(r,"p",(b?ye(b):q("守梦人","Dream keeper"))+" · "+(M<0?f.paid.length===7?q("七段旅程都完成了！明天再一起看海吧。","All seven complete! Meet me by the sea tomorrow."):q("明天再来找我吧。","See you tomorrow."):_[M]?q("做到了！快收下礼物吧。","You did it! Claim your gift."):Xc(u,M)));d&&M<0&&f.count<7&&(y.textContent=(b?ye(b):q("守梦人","Dream keeper"))+" · "+q("签到后和我一起出发吧！","Check in and join me!")),wn.forEach(([N,E,,,D],U)=>{const C=o(r,"div",""),O=o(C,"div",U+1+" · "+q(N,E)+(U===2?" "+Math.min(v,2)+"/2":""));o(O,"small",Ys(Wc[U]));const P=f.paid.includes(U),F=U>=f.count,z=o(C,"button",P?"✓":F?q("未解锁","Locked"):_[U]?q("领取","Claim"):q("前往","Go"),()=>{if(_[U])return x(U);r.close(),t(D,q(wn[U][2],wn[U][3]))});z.disabled=P||F,z.dataset.day=U+1,U===M&&(C.className="current")})}l(),r.showModal()},s}const Yc=["白狐狸","白鹿","猫头鹰"];function yl(){var i;try{return(i=Gn().starter)==null?void 0:i.name}catch{return null}}function gf(i,t){return i.starter||!Yc.includes(t)?!1:(i.starter={name:t},i.bag[1]+=2,!0)}function Rr(i){return!i.starter||i.starter.paid?-1:i.events.some(t=>t.which===0)?2:i.plots[0].some(Boolean)?1:0}function _f(i,t){return Rr(i)!==t?!1:t===0?(i.starter.kitUsed||(vs.cottage[3].forEach((e,n)=>i.bag[n]+=e),i.starter.kitUsed=!0),Oa(i,0,0,"cottage")):t===1?kc(i,0,[i.starter.name]):t!==2?!1:(i.starter.paid=!0,ks(i,Date.now()).stock.coin+=20,i.bag[2]+=3,!0)}function xf(i,t){var e;return[(e=t.starter)!=null&&e.kitUsed?q("重新放置松果屋","Restore lodge"):q("✦ 1/3  用礼包建松果屋","✦ 1/3  Build free lodge"),q("✦ 2/3  邀伙伴入住，找彩蛋","✦ 2/3  Welcome your friend"),q("✦ 3/3  拆信领 20 月币和 3 星砂","✦ 3/3  Read letter · +20 coins +3 dust")][i]}const bl="bublaxy:museum-tour:v1";function vf(i,t,e){const n=document.createElement("div");n.id="tourBar";const s=document.createElement("button");s.id="tourOpen",s.textContent=q("✧ 导览","✧ Guide");const r=document.createElement("div");r.id="tourCard",r.hidden=!0,r.innerHTML='<strong></strong><p aria-live="polite"></p><div><button id="tourSkip"></button><button id="tourGo"></button><button id="tourNext"></button></div>',n.append(t,s,r),i.append(n);const a=[[q("瓶中的梦","Dreams in bottles"),e?q("拖动环顾，轻点发光的梦瓶走近它，再点一次重温梦境。","Drag to look around. Tap a glowing bottle to approach, then tap again to enter."):q("记下一场梦，它就会变成发光的梦瓶。点梦瓶可以回到梦里。","Write a dream to light your first bottle. Tap it to return to that world."),e?q("找梦瓶","Find bottle"):q("记梦","Write"),()=>i.querySelector("#focusDream").click()],[q("伙伴家园 · 梦境小岛","Companion island"),q("从「伙伴家园」登岛，在「生活」里钓鱼、做饭。在两场梦里结识同一位伙伴，攒够 5 ♥ 就能邀它入住。","Open Spirit haven to visit your island. Tap Life to fish or cook. Meet a friend in two dreams and earn 5 ♥ to have them move in."),q("去小岛","Visit"),()=>t.click()],[q("隐藏彩蛋 · 窗边的信","Secret · Window Letter"),q("在岛上建一间小屋，等伙伴回来休息。打开「奇遇」还能找到另外两条线索。","Build a cottage and wait for a resident to rest. Open Tales for two more clues."),q("看奇遇","Tales"),()=>{var M;t.click(),(M=i.querySelector('[data-action="tab3"]'))==null||M.click()}]],o=Fr(),l=Yc.filter(M=>!Hn(M,o).unlocked),c=document.createElement("div");c.id="starterChoices",r.querySelector("p").after(c);let u=l[0];function f(M){u=M,Array.from(c.children).forEach((b,y)=>b.setAttribute("aria-pressed",String(l[y]===M)))}for(const M of l){const b=document.createElement("button");b.textContent=ye(M),b.onclick=()=>f(M),c.append(b)}f(u);const d=()=>u&&!yl();function m(){s.textContent=d()&&r.hidden?q("✦ 领伙伴","✦ Adopt"):q("✧ 导览","✧ Guide")}m();let _=0;const v=r.querySelector("#tourSkip"),p=r.querySelector("#tourNext"),h=r.querySelector("#tourGo");function x(){if(!r.hidden){r.hidden=!0,m(),s.setAttribute("aria-expanded","false");try{localStorage.setItem(bl,"1")}catch{}}}function w(M){_=M;const[b,y,g]=a[M];r.hidden=!1,m(),s.setAttribute("aria-expanded","true"),r.querySelector("strong").textContent="✦ "+(M+1)+" / 3　"+b,r.querySelector("p").textContent=y,v.textContent=M?q("上一步","Back"):q("跳过","Skip"),h.textContent=g,p.textContent=M===2?q("完成","Done"):q("下一步","Next"),c.hidden=!!M||!d(),c.hidden||(r.querySelector("strong").textContent=q("✦ 选择你的第一位伙伴","✦ Choose a companion"),r.querySelector("p").textContent=q("限选一只，陪你登岛。赠松果屋礼包和 2 月露。","Pick one for your island. Includes a free lodge kit and 2 dew."),h.textContent=q("领取并登岛","Adopt & visit")),r.scrollTop=0}return s.onclick=()=>r.hidden?w(0):x(),v.onclick=()=>_?w(_-1):x(),p.onclick=()=>_===2?x():w(_+1),h.onclick=()=>{if(!c.hidden){if(!ii(y=>gf(y,u))&&!yl()){r.querySelector("p").textContent=q("无法保存，请检查浏览器存储空间。","Check storage and try again.");return}x(),t.click();return}const M=a[_][3];x(),M()},{close:x,invite(){return d()?(w(0),!0):!1},start(){try{if(localStorage.getItem(bl))return}catch{}w(0)}}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fo="188",Mf=0,El=1,Sf=2,ws=1,yf=2,Ms=3,vi=0,Ye=1,mn=2,Ki=0,Ts=1,Ls=2,wl=3,Tl=4,bf=5,Xi=100,Ef=101,wf=102,Tf=103,Af=104,Rf=200,Cf=201,Pf=202,Lf=203,Kc=204,Zc=205,Df=206,If=207,Nf=208,Uf=209,Ff=210,Of=211,Bf=212,zf=213,kf=214,Wa=0,Xa=1,qa=2,Ds=3,Ya=4,Ka=5,Za=6,Ja=7,Oo=0,Gf=1,Hf=2,Vn=0,Jc=1,$c=2,Qc=3,jc=4,tu=5,eu=6,nu=7,iu=300,si=301,Mi=302,Cr=303,Pr=304,$a=1e3,kn=1001,Qa=1002,Ee=1003,ia=1004,Al=1005,Ze=1006,Vf=1007,$i=1008,en=1009,su=1010,ru=1011,Is=1012,Bo=1013,Cn=1014,nn=1015,Pn=1016,zo=1017,ko=1018,Qi=1020,au=35902,ou=35899,lu=1021,cu=1022,Rn=1023,qn=1026,On=1027,Go=1028,Ho=1029,Si=1030,Vo=1031,Wo=1033,Lr=33776,Dr=33777,Ir=33778,Nr=33779,ja=35840,to=35841,eo=35842,no=35843,io=36196,so=37492,ro=37496,ao=37488,oo=37489,zr=37490,lo=37491,co=37808,uo=37809,fo=37810,ho=37811,po=37812,mo=37813,go=37814,_o=37815,xo=37816,vo=37817,Mo=37818,So=37819,yo=37820,bo=37821,Eo=36492,wo=36494,To=36495,Ao=36283,Ro=36284,kr=36285,Co=36286,Wf=3200,Gr=0,Xf=1,ni="",tn="srgb",Hr="srgb-linear",Vr="linear",me="srgb",sa=7680,qf=519,Yf=512,Kf=513,Zf=514,uu=515,Jf=516,$f=517,fu=518,hu=519,du=35044,Rl="300 es",gn=2e3,Ns=2001;function Qf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Us(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jf(){const i=Us("canvas");return i.style.display="block",i}const Cl={};function Wr(...i){const t="THREE."+i.shift();console.log(t,...i)}function pu(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ee(...i){i=pu(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function he(...i){i=pu(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function _n(...i){const t=i.join(" ");t in Cl||(Cl[t]=!0,ee(...i))}function th(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const eh={[Wa]:Wa,[qa]:Za,[Ya]:Ya,[Ds]:Ka,[Xa]:Xa,[Za]:qa,[Ja]:Ja,[Ka]:Ds};class yi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Pl=1234567;const As=Math.PI/180,Fs=180/Math.PI;function ai(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function Xo(i,t){return(i%t+t)%t}function nh(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function ih(i,t,e){return i!==t?(e-i)/(t-i):0}function Rs(i,t,e){return(1-e)*i+e*t}function sh(i,t,e,n){return Rs(i,t,1-Math.exp(-e*n))}function rh(i,t=1){return t-Math.abs(Xo(i,t*2)-t)}function ah(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function oh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function lh(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ch(i,t){return i+Math.random()*(t-i)}function uh(i){return i*(.5-Math.random())}function fh(i){i!==void 0&&(Pl=i);let t=Pl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function hh(i){return i*As}function dh(i){return i*Fs}function ph(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function mh(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Xr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function gh(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),u=a((t+n)/2),f=r((t-n)/2),d=a((t-n)/2),m=r((n-t)/2),_=a((n-t)/2);switch(s){case"XYX":i.set(o*u,l*f,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*f,o*c);break;case"ZXZ":i.set(l*f,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*_,l*m,o*c);break;case"YXY":i.set(l*m,o*u,l*_,o*c);break;case"ZYZ":i.set(l*_,l*m,o*u,o*c);break;default:ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qr(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qo(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=Qr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Yo(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=Qr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const Os={DEG2RAD:As,RAD2DEG:Fs,generateUUID:ai,clamp:ie,euclideanModulo:Xo,mapLinear:nh,inverseLerp:ih,lerp:Rs,damp:sh,pingpong:rh,smoothstep:ah,smootherstep:oh,randInt:lh,randFloat:ch,randFloatSpread:uh,seededRandom:fh,degToRad:hh,radToDeg:dh,isPowerOfTwo:ph,ceilPowerOfTwo:mh,floorPowerOfTwo:Xr,setQuaternionFromProperEuler:gh,normalize:Yo,denormalize:qo},fl=class fl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fl.prototype.isVector2=!0;let Bt=fl;class ns{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],d=r[a+0],m=r[a+1],_=r[a+2],v=r[a+3];if(f!==v||l!==d||c!==m||u!==_){let p=l*d+c*m+u*_+f*v;p<0&&(d=-d,m=-m,_=-_,v=-v,p=-p);let h=1-o;if(p<.9995){const x=Math.acos(p),w=Math.sin(x);h=Math.sin(h*x)/w,o=Math.sin(o*x)/w,l=l*h+d*o,c=c*h+m*o,u=u*h+_*o,f=f*h+v*o}else{l=l*h+d*o,c=c*h+m*o,u=u*h+_*o,f=f*h+v*o;const x=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=x,c*=x,u*=x,f*=x}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],d=r[a+1],m=r[a+2],_=r[a+3];return t[e]=o*_+u*f+l*m-c*d,t[e+1]=l*_+u*d+c*f-o*m,t[e+2]=c*_+u*m+o*d-l*f,t[e+3]=u*_-o*f-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),d=l(n/2),m=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=d*u*f+c*m*_,this._y=c*m*f-d*u*_,this._z=c*u*_+d*m*f,this._w=c*u*f-d*m*_;break;case"YXZ":this._x=d*u*f+c*m*_,this._y=c*m*f-d*u*_,this._z=c*u*_-d*m*f,this._w=c*u*f+d*m*_;break;case"ZXY":this._x=d*u*f-c*m*_,this._y=c*m*f+d*u*_,this._z=c*u*_+d*m*f,this._w=c*u*f-d*m*_;break;case"ZYX":this._x=d*u*f-c*m*_,this._y=c*m*f+d*u*_,this._z=c*u*_-d*m*f,this._w=c*u*f+d*m*_;break;case"YZX":this._x=d*u*f+c*m*_,this._y=c*m*f+d*u*_,this._z=c*u*_-d*m*f,this._w=c*u*f-d*m*_;break;case"XZY":this._x=d*u*f-c*m*_,this._y=c*m*f-d*u*_,this._z=c*u*_+d*m*f,this._w=c*u*f+d*m*_;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],d=n+o+f;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>f){const m=2*Math.sqrt(1+n-o-f);this._w=(u-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>f){const m=2*Math.sqrt(1+o-n-f);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const hl=class hl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ll.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ll.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ra.copy(this).projectOnVector(t),this.sub(ra)}reflect(t){return this.sub(ra.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hl.prototype.isVector3=!0;let X=hl;const ra=new X,Ll=new ns,dl=class dl{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],m=n[5],_=n[8],v=s[0],p=s[3],h=s[6],x=s[1],w=s[4],M=s[7],b=s[2],y=s[5],g=s[8];return r[0]=a*v+o*x+l*b,r[3]=a*p+o*w+l*y,r[6]=a*h+o*M+l*g,r[1]=c*v+u*x+f*b,r[4]=c*p+u*w+f*y,r[7]=c*h+u*M+f*g,r[2]=d*v+m*x+_*b,r[5]=d*p+m*w+_*y,r[8]=d*h+m*M+_*g,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,d=o*l-u*r,m=c*r-a*l,_=e*f+n*d+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return t[0]=f*v,t[1]=(s*c-u*n)*v,t[2]=(o*n-s*a)*v,t[3]=d*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=m*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return _n("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(aa.makeScale(t,e)),this}rotate(t){return _n("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(aa.makeRotation(-t)),this}translate(t,e){return _n("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(aa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};dl.prototype.isMatrix3=!0;let ne=dl;const aa=new ne,Dl=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Il=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _h(){const i={enabled:!0,workingColorSpace:Hr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===me&&(s.r=Wn(s.r),s.g=Wn(s.g),s.b=Wn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===me&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ni?Vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Hr]:{primaries:t,whitePoint:n,transfer:Vr,toXYZ:Dl,fromXYZ:Il,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:t,whitePoint:n,transfer:me,toXYZ:Dl,fromXYZ:Il,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}const ce=_h();function Wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ti;class xh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ti===void 0&&(Ti=Us("canvas")),Ti.width=t.width,Ti.height=t.height;const s=Ti.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ti}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Us("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wn(e[n]/255)*255):e[n]=Wn(e[n]);return{data:e,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let vh=0;class Ko{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vh++}),this.uuid=ai(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(oa(s[a].image)):r.push(oa(s[a]))}else r=oa(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function oa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}let Mh=0;const la=new X;class Fe extends yi{constructor(t=Fe.DEFAULT_IMAGE,e=Fe.DEFAULT_MAPPING,n=kn,s=kn,r=Ze,a=$i,o=Rn,l=en,c=Fe.DEFAULT_ANISOTROPY,u=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mh++}),this.uuid=ai(),this.name="",this.source=new Ko(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(la).x}get height(){return this.source.getSize(la).y}get depth(){return this.source.getSize(la).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){ee(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==iu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $a:t.x=t.x-Math.floor(t.x);break;case kn:t.x=t.x<0?0:1;break;case Qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $a:t.y=t.y-Math.floor(t.y);break;case kn:t.y=t.y<0?0:1;break;case Qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=iu;Fe.DEFAULT_ANISOTROPY=1;const pl=class pl{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=ie(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],u=l[4],f=l[8],d=l[1],m=l[5],_=l[9],v=l[2],p=l[6],h=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-v)<.01&&Math.abs(_-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+v)<.1&&Math.abs(_+p)<.1&&Math.abs(c+m+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,M=(m+1)/2,b=(h+1)/2,y=(u+d)/4,g=(f+v)/4,T=(_+p)/4;return w>M&&w>b?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=y/n,r=g/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=y/s,r=T/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=g/r,s=T/r),this.set(n,s,r,e),this}let x=Math.sqrt((p-_)*(p-_)+(f-v)*(f-v)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(p-_)/x,this.y=(f-v)/x,this.z=(d-u)/x,this.w=Math.acos((c+m+h-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};pl.prototype.isVector4=!0;let Me=pl;class Sh extends yi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ze,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Fe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ko(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xn extends Sh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class mu extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class yh extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const $r=class $r{constructor(t,e,n,s,r,a,o,l,c,u,f,d,m,_,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,f,d,m,_,v,p)}set(t,e,n,s,r,a,o,l,c,u,f,d,m,_,v,p){const h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=u,h[10]=f,h[14]=d,h[3]=m,h[7]=_,h[11]=v,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $r().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/Ai.setFromMatrixColumn(t,0).length(),r=1/Ai.setFromMatrixColumn(t,1).length(),a=1/Ai.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const d=a*u,m=a*f,_=o*u,v=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=m+_*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=_+m*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*u,m=l*f,_=c*u,v=c*f;e[0]=d+v*o,e[4]=_*o-m,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=m*o-_,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*u,m=l*f,_=c*u,v=c*f;e[0]=d-v*o,e[4]=-a*f,e[8]=_+m*o,e[1]=m+_*o,e[5]=a*u,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*u,m=a*f,_=o*u,v=o*f;e[0]=l*u,e[4]=_*c-m,e[8]=d*c+v,e[1]=l*f,e[5]=v*c+d,e[9]=m*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,m=a*c,_=o*l,v=o*c;e[0]=l*u,e[4]=v-d*f,e[8]=_*f+m,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=m*f+_,e[10]=d-v*f}else if(t.order==="XZY"){const d=a*l,m=a*c,_=o*l,v=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=d*f+v,e[5]=a*u,e[9]=m*f-_,e[2]=_*f-m,e[6]=o*u,e[10]=v*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bh,t,Eh)}lookAt(t,e,n){const s=this.elements;return Qe.subVectors(t,e),Qe.lengthSq()===0&&(Qe.z=1),Qe.normalize(),Qn.crossVectors(n,Qe),Qn.lengthSq()===0&&(Math.abs(n.z)===1?Qe.x+=1e-4:Qe.z+=1e-4,Qe.normalize(),Qn.crossVectors(n,Qe)),Qn.normalize(),Ks.crossVectors(Qe,Qn),s[0]=Qn.x,s[4]=Ks.x,s[8]=Qe.x,s[1]=Qn.y,s[5]=Ks.y,s[9]=Qe.y,s[2]=Qn.z,s[6]=Ks.z,s[10]=Qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],m=n[13],_=n[2],v=n[6],p=n[10],h=n[14],x=n[3],w=n[7],M=n[11],b=n[15],y=s[0],g=s[4],T=s[8],N=s[12],E=s[1],D=s[5],U=s[9],C=s[13],O=s[2],P=s[6],F=s[10],z=s[14],Z=s[3],I=s[7],K=s[11],ut=s[15];return r[0]=a*y+o*E+l*O+c*Z,r[4]=a*g+o*D+l*P+c*I,r[8]=a*T+o*U+l*F+c*K,r[12]=a*N+o*C+l*z+c*ut,r[1]=u*y+f*E+d*O+m*Z,r[5]=u*g+f*D+d*P+m*I,r[9]=u*T+f*U+d*F+m*K,r[13]=u*N+f*C+d*z+m*ut,r[2]=_*y+v*E+p*O+h*Z,r[6]=_*g+v*D+p*P+h*I,r[10]=_*T+v*U+p*F+h*K,r[14]=_*N+v*C+p*z+h*ut,r[3]=x*y+w*E+M*O+b*Z,r[7]=x*g+w*D+M*P+b*I,r[11]=x*T+w*U+M*F+b*K,r[15]=x*N+w*C+M*z+b*ut,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],d=t[10],m=t[14],_=t[3],v=t[7],p=t[11],h=t[15],x=l*m-c*d,w=o*m-c*f,M=o*d-l*f,b=a*m-c*u,y=a*d-l*u,g=a*f-o*u;return e*(v*x-p*w+h*M)-n*(_*x-p*b+h*y)+s*(_*w-v*b+h*g)-r*(_*M-v*y+p*g)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],d=t[10],m=t[11],_=t[12],v=t[13],p=t[14],h=t[15],x=e*o-n*a,w=e*l-s*a,M=e*c-r*a,b=n*l-s*o,y=n*c-r*o,g=s*c-r*l,T=u*v-f*_,N=u*p-d*_,E=u*h-m*_,D=f*p-d*v,U=f*h-m*v,C=d*h-m*p,O=x*C-w*U+M*D+b*E-y*N+g*T;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/O;return t[0]=(o*C-l*U+c*D)*P,t[1]=(s*U-n*C-r*D)*P,t[2]=(v*g-p*y+h*b)*P,t[3]=(d*y-f*g-m*b)*P,t[4]=(l*E-a*C-c*N)*P,t[5]=(e*C-s*E+r*N)*P,t[6]=(p*M-_*g-h*w)*P,t[7]=(u*g-d*M+m*w)*P,t[8]=(a*U-o*E+c*T)*P,t[9]=(n*E-e*U-r*T)*P,t[10]=(_*y-v*M+h*x)*P,t[11]=(f*M-u*y-m*x)*P,t[12]=(o*N-a*D-l*T)*P,t[13]=(e*D-n*N+s*T)*P,t[14]=(v*w-_*b-p*x)*P,t[15]=(u*b-f*w+d*x)*P,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,d=r*c,m=r*u,_=r*f,v=a*u,p=a*f,h=o*f,x=l*c,w=l*u,M=l*f,b=n.x,y=n.y,g=n.z;return s[0]=(1-(v+h))*b,s[1]=(m+M)*b,s[2]=(_-w)*b,s[3]=0,s[4]=(m-M)*y,s[5]=(1-(d+h))*y,s[6]=(p+x)*y,s[7]=0,s[8]=(_+w)*g,s[9]=(p-x)*g,s[10]=(1-(d+v))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ai.set(s[0],s[1],s[2]).length();const o=Ai.set(s[4],s[5],s[6]).length(),l=Ai.set(s[8],s[9],s[10]).length();r<0&&(a=-a),fn.copy(this);const c=1/a,u=1/o,f=1/l;return fn.elements[0]*=c,fn.elements[1]*=c,fn.elements[2]*=c,fn.elements[4]*=u,fn.elements[5]*=u,fn.elements[6]*=u,fn.elements[8]*=f,fn.elements[9]*=f,fn.elements[10]*=f,e.setFromRotationMatrix(fn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=gn,l=!1){const c=this.elements,u=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),m=(n+s)/(n-s);let _,v;if(l)_=r/(a-r),v=a*r/(a-r);else if(o===gn)_=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ns)_=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=gn,l=!1){const c=this.elements,u=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),m=-(n+s)/(n-s);let _,v;if(l)_=1/(a-r),v=a/(a-r);else if(o===gn)_=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ns)_=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};$r.prototype.isMatrix4=!0;let de=$r;const Ai=new X,fn=new de,bh=new X(0,0,0),Eh=new X(1,1,1),Qn=new X,Ks=new X,Qe=new X,Nl=new de,Ul=new ns;class Yn{constructor(t=0,e=0,n=0,s=Yn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Nl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ul.setFromEuler(this),this.setFromQuaternion(Ul,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yn.DEFAULT_ORDER="XYZ";class Zo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let wh=0;const Fl=new X,Ri=new ns,Ln=new de,Zs=new X,ls=new X,Th=new X,Ah=new ns,Ol=new X(1,0,0),Bl=new X(0,1,0),zl=new X(0,0,1),kl={type:"added"},Rh={type:"removed"},Ci={type:"childadded",child:null},ca={type:"childremoved",child:null};let ua=!0,fa=!0;class Oe extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wh++}),this.uuid=ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Oe.DEFAULT_UP.clone();const t=new X,e=new Yn,n=new ns,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new ne}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=ua,this.matrixWorldAutoUpdate=fa,this.matrixWorldNeedsUpdate=!1,this.layers=new Zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ri.setFromAxisAngle(t,e),this.quaternion.multiply(Ri),this}rotateOnWorldAxis(t,e){return Ri.setFromAxisAngle(t,e),this.quaternion.premultiply(Ri),this}rotateX(t){return this.rotateOnAxis(Ol,t)}rotateY(t){return this.rotateOnAxis(Bl,t)}rotateZ(t){return this.rotateOnAxis(zl,t)}translateOnAxis(t,e){return Fl.copy(t).applyQuaternion(this.quaternion),this.position.add(Fl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ol,t)}translateY(t){return this.translateOnAxis(Bl,t)}translateZ(t){return this.translateOnAxis(zl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Zs.copy(t):Zs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(ls,Zs,this.up):Ln.lookAt(Zs,ls,this.up),this.quaternion.setFromRotationMatrix(Ln),s&&(Ln.extractRotation(s.matrixWorld),Ri.setFromRotationMatrix(Ln),this.quaternion.premultiply(Ri.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(he("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(kl),Ci.child=t,this.dispatchEvent(Ci),Ci.child=null):he("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rh),ca.child=t,this.dispatchEvent(ca),ca.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(kl),Ci.child=t,this.dispatchEvent(Ci),Ci.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,t,Th),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,Ah,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),d=a(t.skeletons),m=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ua}static set DEFAULT_MATRIX_AUTO_UPDATE(t){_n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ua=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fa}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){_n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fa=t}}Oe.DEFAULT_UP=new X(0,1,0);class Ne extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ch={type:"move"};class ha{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),h=this._getHandJoint(c,v);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),m=.02,_=.005;c.inputState.pinching&&d>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ch)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ne;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hn={h:0,s:0,l:0},fi={h:0,s:0,l:0};function da(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Jt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=Xo(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=da(a,r,t+1/3),this.g=da(a,r,t),this.b=da(a,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=tn){function n(r){r!==void 0&&parseFloat(r)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){const n=gu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wn(t.r),this.g=Wn(t.g),this.b=Wn(t.b),this}copyLinearToSRGB(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return ce.workingToColorSpace(He.copy(this),t),Math.round(ie(He.r*255,0,255))*65536+Math.round(ie(He.g*255,0,255))*256+Math.round(ie(He.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(He.copy(this),e);const n=He.r,s=He.g,r=He.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=tn){ce.workingToColorSpace(He.copy(this),t);const e=He.r,n=He.g,s=He.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(hn),this.setHSL(hn.h+t,hn.s+e,hn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hn),t.getHSL(fi),hn.s===0&&(hn.h=fi.h),fi.s===0&&(fi.h=hn.h);const n=Rs(hn.h,fi.h,e),s=Rs(hn.s,fi.s,e),r=Rs(hn.l,fi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const He=new Jt;Jt.NAMES=gu;class Gs{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Jt(t),this.density=e}clone(){return new Gs(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Jo extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const dn=new X,Dn=new X,pa=new X,In=new X,Pi=new X,Li=new X,Gl=new X,ma=new X,ga=new X,_a=new X,xa=new Me,va=new Me,Ma=new Me;class Bn{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),dn.subVectors(t,e),s.cross(dn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){dn.subVectors(s,e),Dn.subVectors(n,e),pa.subVectors(t,e);const a=dn.dot(dn),o=dn.dot(Dn),l=dn.dot(pa),c=Dn.dot(Dn),u=Dn.dot(pa),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const d=1/f,m=(c*l-o*u)*d,_=(a*u-o*l)*d;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,In)===null?!1:In.x>=0&&In.y>=0&&In.x+In.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,In)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,In.x),l.addScaledVector(a,In.y),l.addScaledVector(o,In.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return xa.setScalar(0),va.setScalar(0),Ma.setScalar(0),xa.fromBufferAttribute(t,e),va.fromBufferAttribute(t,n),Ma.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(xa,r.x),a.addScaledVector(va,r.y),a.addScaledVector(Ma,r.z),a}static isFrontFacing(t,e,n,s){return dn.subVectors(n,e),Dn.subVectors(t,e),dn.cross(Dn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return dn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),dn.cross(Dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Bn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Bn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Bn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Bn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Bn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Pi.subVectors(s,n),Li.subVectors(r,n),ma.subVectors(t,n);const l=Pi.dot(ma),c=Li.dot(ma);if(l<=0&&c<=0)return e.copy(n);ga.subVectors(t,s);const u=Pi.dot(ga),f=Li.dot(ga);if(u>=0&&f<=u)return e.copy(s);const d=l*f-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(Pi,a);_a.subVectors(t,r);const m=Pi.dot(_a),_=Li.dot(_a);if(_>=0&&m<=_)return e.copy(r);const v=m*c-l*_;if(v<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Li,o);const p=u*_-m*f;if(p<=0&&f-u>=0&&m-_>=0)return Gl.subVectors(r,s),o=(f-u)/(f-u+(m-_)),e.copy(s).addScaledVector(Gl,o);const h=1/(p+v+d);return a=v*h,o=d*h,e.copy(n).addScaledVector(Pi,a).addScaledVector(Li,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class bi{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,pn):pn.fromBufferAttribute(r,a),pn.applyMatrix4(t.matrixWorld),this.expandByPoint(pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Js.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Js.copy(n.boundingBox)),Js.applyMatrix4(t.matrixWorld),this.union(Js)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,pn),pn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(cs),$s.subVectors(this.max,cs),Di.subVectors(t.a,cs),Ii.subVectors(t.b,cs),Ni.subVectors(t.c,cs),!Sa(Ph,Di,Ii,Ni,$s)))return!1;jn.subVectors(Ii,Di),ti.subVectors(Ni,Ii),hi.subVectors(Di,Ni);let e=[0,-jn.z,jn.y,0,-ti.z,ti.y,0,-hi.z,hi.y,jn.z,0,-jn.x,ti.z,0,-ti.x,hi.z,0,-hi.x,-jn.y,jn.x,0,-ti.y,ti.x,0,-hi.y,hi.x,0];return Sa(e,Di,Ii,Ni,$s)?(Qs.crossVectors(jn,ti),e=[Qs.x,Qs.y,Qs.z],Sa(e,Di,Ii,Ni,$s)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Nn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Nn=[new X,new X,new X,new X,new X,new X,new X,new X],pn=new X,Js=new bi,Di=new X,Ii=new X,Ni=new X,jn=new X,ti=new X,hi=new X,cs=new X,$s=new X,Qs=new X,di=new X,Ph=[1,0,0,0,1,0,0,0,1];function Sa(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){di.fromArray(i,r);const o=s.x*Math.abs(di.x)+s.y*Math.abs(di.y)+s.z*Math.abs(di.z),l=t.dot(di),c=e.dot(di),u=n.dot(di);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Ae=new X,js=new Bt;let Lh=0;class vn extends yi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=du,this.updateRanges=[],this.gpuType=nn,this.version=0,this._normalizationScale=t!==void 0?Qr(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)js.fromBufferAttribute(this,e),js.applyMatrix3(t),this.setXY(e,js.x,js.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):qo(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Yo(t,this.array)}}class _u extends vn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class xu extends vn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class oe extends vn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Dh=new bi,us=new X,ya=new X;class is{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Dh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;us.subVectors(t,this.center);const e=us.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(us,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ya.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(us.copy(t.center).add(ya)),this.expandByPoint(us.copy(t.center).sub(ya))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Ih=0;const sn=new de,ba=new Oe,Ui=new X,je=new bi,fs=new bi,yn=new X,tr=new X,er=new X;class we extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ih++}),this.uuid=ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qf(t)?xu:_u)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return sn.makeRotationFromQuaternion(t),this.applyMatrix4(sn),this}rotateX(t){return sn.makeRotationX(t),this.applyMatrix4(sn),this}rotateY(t){return sn.makeRotationY(t),this.applyMatrix4(sn),this}rotateZ(t){return sn.makeRotationZ(t),this.applyMatrix4(sn),this}translate(t,e,n){return sn.makeTranslation(t,e,n),this.applyMatrix4(sn),this}scale(t,e,n){return sn.makeScale(t,e,n),this.applyMatrix4(sn),this}lookAt(t){return ba.lookAt(t),ba.updateMatrix(),this.applyMatrix4(ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ui).negate(),this.translate(Ui.x,Ui.y,Ui.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new oe(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];je.setFromBufferAttribute(r),this.morphTargetsRelative?(tr.addVectors(this.boundingBox.min,je.min),er.addVectors(this.boundingBox.max,je.max),this.boundingBox.expandByPoint(tr),this.boundingBox.expandByPoint(er)):(this.boundingBox.expandByPoint(je.min),this.boundingBox.expandByPoint(je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&he('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){const n=this.boundingSphere.center;if(je.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];fs.setFromBufferAttribute(o),this.morphTargetsRelative?(tr.addVectors(je.min,fs.min),er.addVectors(je.max,fs.max),je.expandByPoint(tr),je.expandByPoint(er)):(je.expandByPoint(fs.min),je.expandByPoint(fs.max))}je.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)yn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(yn));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)yn.fromBufferAttribute(o,c),l&&(Ui.fromBufferAttribute(t,c),yn.add(Ui)),s=Math.max(s,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&he('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){he("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new vn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new X,l[N]=new X;const u=new X,f=new X,d=new X,m=new Bt,_=new Bt,v=new Bt,p=new X,h=new X;function x(N,E,D){c[N]=c[E]=c[D]=1,u.fromBufferAttribute(n,N),f.fromBufferAttribute(n,E),d.fromBufferAttribute(n,D),m.fromBufferAttribute(r,N),_.fromBufferAttribute(r,E),v.fromBufferAttribute(r,D),f.sub(u),d.sub(u),_.sub(m),v.sub(m);const U=1/(_.x*v.y-v.x*_.y);isFinite(U)&&(p.copy(f).multiplyScalar(v.y).addScaledVector(d,-_.y).multiplyScalar(U),h.copy(d).multiplyScalar(_.x).addScaledVector(f,-v.x).multiplyScalar(U),o[N].add(p),o[E].add(p),o[D].add(p),l[N].add(h),l[E].add(h),l[D].add(h))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let N=0,E=w.length;N<E;++N){const D=w[N],U=D.start,C=D.count;for(let O=U,P=Math.min(t.count,U+C);O<P;O+=3)x(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const M=new X,b=new X,y=new X,g=new X;function T(N){y.fromBufferAttribute(s,N),g.copy(y);const E=o[N];M.copy(E),M.sub(y.multiplyScalar(y.dot(E))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),b.crossVectors(g,E);const U=b.dot(l[N])<0?-1:1;a.setXYZW(N,M.x,M.y,M.z,U)}for(let N=0,E=n.count;N<E;++N)c[N]&&T(N);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new vn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);const s=new X,r=new X,a=new X,o=new X,l=new X,c=new X,u=new X,f=new X;if(t)for(let d=0,m=t.count;d<m;d+=3){const _=t.getX(d+0),v=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)yn.fromBufferAttribute(t,e),yn.normalize(),t.setXYZ(e,yn.x,yn.y,yn.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,f=o.normalized,d=new c.constructor(l.length*u);let m=0,_=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*u;for(let h=0;h<u;h++)d[_++]=c[m++]}return new vn(d,u,f)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new we,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){const d=c[u],m=t(d,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){const m=c[f];u.push(m.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],f=r[c];for(let d=0,m=f.length;d<m;d++)u.push(f[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,u=a.length;c<u;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Nh{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=du,this.updateRanges=[],this.version=0,this.uuid=ai()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Hl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Hl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Hl(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ai()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const Xe=new X;class qr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Qr(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Wr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new vn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new qr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Wr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):qo(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Yo(t,this.data.array)}}const Ea=new X,Uh=new X,Fh=new ne;class Tn{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ea.subVectors(n,e).cross(Uh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(Ea),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Fh.getNormalMatrix(t),s=this.coplanarPoint(Ea).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Oh=0;class oi extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Oh++}),this.uuid=ai(),this.name="",this.type="Material",this.blending=Ts,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kc,this.blendDst=Zc,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sa,this.stencilZFail=sa,this.stencilZPass=sa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){ee(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Tn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class vu extends oi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Fi;const hs=new X,Oi=new X,Bi=new X,zi=new Bt,ds=new Bt,Mu=new de,nr=new X,ps=new X,ir=new X,Vl=new Bt,wa=new Bt,Wl=new Bt;class Bh extends Oe{constructor(t=new vu){if(super(),this.isSprite=!0,this.type="Sprite",Fi===void 0){Fi=new we;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Nh(e,5);Fi.setIndex([0,1,2,0,2,3]),Fi.setAttribute("position",new qr(n,3,0,!1)),Fi.setAttribute("uv",new qr(n,2,3,!1))}this.geometry=Fi,this.material=t,this.center=new Bt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&he('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Oi.setFromMatrixScale(this.matrixWorld),Mu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Bi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Oi.multiplyScalar(-Bi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;sr(nr.set(-.5,-.5,0),Bi,a,Oi,s,r),sr(ps.set(.5,-.5,0),Bi,a,Oi,s,r),sr(ir.set(.5,.5,0),Bi,a,Oi,s,r),Vl.set(0,0),wa.set(1,0),Wl.set(1,1);let o=t.ray.intersectTriangle(nr,ps,ir,!1,hs);if(o===null&&(sr(ps.set(-.5,.5,0),Bi,a,Oi,s,r),wa.set(0,1),o=t.ray.intersectTriangle(nr,ir,ps,!1,hs),o===null))return;const l=t.ray.origin.distanceTo(hs);l<t.near||l>t.far||e.push({distance:l,point:hs.clone(),uv:Bn.getInterpolation(hs,nr,ps,ir,Vl,wa,Wl,new Bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}}function sr(i,t,e,n,s,r){zi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ds.x=r*zi.x-s*zi.y,ds.y=s*zi.x+r*zi.y):ds.copy(zi),i.copy(t),i.x+=ds.x,i.y+=ds.y,i.applyMatrix4(Mu)}const Un=new X,Ta=new X,rr=new X,ar=new X;class $o{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Un.copy(this.origin).addScaledVector(this.direction,e),Un.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ta.copy(t).add(e).multiplyScalar(.5),rr.copy(e).sub(t).normalize(),ar.copy(this.origin).sub(Ta);const r=t.distanceTo(e)*.5,a=-this.direction.dot(rr),o=ar.dot(this.direction),l=-ar.dot(rr),c=ar.lengthSq(),u=Math.abs(1-a*a);let f,d,m,_;if(u>0)if(f=a*l-o,d=a*o-l,_=r*u,f>=0)if(d>=-_)if(d<=_){const v=1/u;f*=v,d*=v,m=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*l)+c;else d<=-_?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+d*(d+2*l)+c):d<=_?(f=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ta).addScaledVector(rr,d),m}intersectSphere(t,e){if(t.radius<0)return null;Un.subVectors(t.center,this.origin);const n=Un.dot(this.direction),s=Un.dot(Un)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Un)!==null}intersectTriangle(t,e,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=t.x-a.x,d=t.y-a.y,m=t.z-a.z,_=e.x-a.x,v=e.y-a.y,p=e.z-a.z,h=n.x-a.x,x=n.y-a.y,w=n.z-a.z,M=Math.abs(l),b=Math.abs(c),y=Math.abs(u);let g,T,N,E,D,U,C,O,P,F,z,Z;if(M>=b&&M>=y?(N=l,U=f,P=_,Z=h,l>=0?(g=c,T=u,E=d,D=m,C=v,O=p,F=x,z=w):(g=u,T=c,E=m,D=d,C=p,O=v,F=w,z=x)):b>=y?(N=c,U=d,P=v,Z=x,c>=0?(g=u,T=l,E=m,D=f,C=p,O=_,F=w,z=h):(g=l,T=u,E=f,D=m,C=_,O=p,F=h,z=w)):(N=u,U=m,P=p,Z=w,u>=0?(g=l,T=c,E=f,D=d,C=_,O=v,F=h,z=x):(g=c,T=l,E=d,D=f,C=v,O=_,F=x,z=h)),N===0)return null;const I=g/N,K=T/N,ut=1/N,ht=E-I*U,St=D-K*U,et=C-I*P,at=O-K*P,At=F-I*Z,Q=z-K*Z,st=At*at-Q*et,J=ht*Q-St*At,gt=et*St-at*ht;if(s){if(st<0||J<0||gt<0)return null}else if((st<0||J<0||gt<0)&&(st>0||J>0||gt>0))return null;const W=st+J+gt;if(W===0)return null;const Y=ut*(st*U+J*P+gt*Z);return(W>0?Y<0:Y>0)?null:this.at(Y/W,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Re extends oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Oo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Xl=new de,pi=new $o,or=new is,ql=new X,lr=new X,cr=new X,ur=new X,Yl=new X,Kl=new X,Zl=new X,fr=new Bt,hr=new Bt,dr=new Bt,Aa=new Me,pr=new Me,Jl=new X,mr=new X;class ue extends Oe{constructor(t=new we,e=new Re){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(a&&l){pr.setScalar(0);for(let c=0,u=a.length;c<u;c++){const f=l[c];f!==0&&(Aa.fromBufferAttribute(a[c],e),o?pr.addScaledVector(Aa,f):pr.addScaledVector(Aa.sub(n),f))}n.add(pr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),or.copy(n.boundingSphere),or.applyMatrix4(r),pi.copy(t.ray).recast(t.near),!(or.containsPoint(pi.origin)===!1&&(pi.intersectSphere(or,ql)===null||pi.origin.distanceToSquared(ql)>(t.far-t.near)**2))&&(Xl.copy(r).invert(),pi.copy(t.ray).applyMatrix4(Xl),!(n.boundingBox!==null&&pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,pi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,v=d.length;_<v;_++){const p=d[_],h=a[p.materialIndex],x=Math.max(p.start,m.start),w=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let M=x,b=w;M<b;M+=3){const y=o.getX(M),g=o.getX(M+1),T=o.getX(M+2);s=gr(this,h,t,n,c,u,f,y,g,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let p=_,h=v;p<h;p+=3){const x=o.getX(p),w=o.getX(p+1),M=o.getX(p+2);s=gr(this,a,t,n,c,u,f,x,w,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,v=d.length;_<v;_++){const p=d[_],h=a[p.materialIndex],x=Math.max(p.start,m.start),w=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let M=x,b=w;M<b;M+=3){const y=M,g=M+1,T=M+2;s=gr(this,h,t,n,c,u,f,y,g,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let p=_,h=v;p<h;p+=3){const x=p,w=p+1,M=p+2;s=gr(this,a,t,n,c,u,f,x,w,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function zh(i,t,e,n,s,r,a,o){let l;if(t.side===Ye?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===vi,o),l===null)return null;mr.copy(o),mr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(mr);return c<e.near||c>e.far?null:{distance:c,point:mr.clone(),object:i}}function gr(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,lr),i.getVertexAttribute("position",l,cr),i.getVertexAttribute("position",c,ur);const u=zh(i,t,e,n,lr,cr,ur,Jl);if(u){const f=new X;Bn.getBarycoord(Jl,lr,cr,ur,f),s&&(i.getVertexAttribute("uv",o,fr),i.getVertexAttribute("uv",l,hr),i.getVertexAttribute("uv",c,dr),u.uv=new Bt().addScaledVector(fr,f.x).addScaledVector(hr,f.y).addScaledVector(dr,f.z)),r&&(i.getVertexAttribute("uv1",o,fr),i.getVertexAttribute("uv1",l,hr),i.getVertexAttribute("uv1",c,dr),u.uv1=new Bt().addScaledVector(fr,f.x).addScaledVector(hr,f.y).addScaledVector(dr,f.z)),a&&(i.getVertexAttribute("normal",o,Yl),i.getVertexAttribute("normal",l,Kl),i.getVertexAttribute("normal",c,Zl),u.normal=new X().addScaledVector(Yl,f.x).addScaledVector(Kl,f.y).addScaledVector(Zl,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new X,materialIndex:0};Bn.getNormal(lr,cr,ur,d.normal),u.face=d,u.barycoord=f}return u}class Su extends Fe{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ee,u=Ee,f,d){super(null,a,o,l,c,u,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $l extends vn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ki=new de,Ql=new de,_r=[],jl=new bi,kh=new de,ms=new ue,gs=new is;class Yr extends ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $l(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,kh)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ki),jl.copy(t.boundingBox).applyMatrix4(ki),this.boundingBox.union(jl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new is),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ki),gs.copy(t.boundingSphere).applyMatrix4(ki),this.boundingSphere.union(gs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ms.geometry=this.geometry,ms.material=this.material,ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gs.copy(this.boundingSphere),gs.applyMatrix4(n),t.ray.intersectsSphere(gs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ki),Ql.multiplyMatrices(n,ki),ms.matrixWorld=Ql,ms.raycast(t,_r);for(let a=0,o=_r.length;a<o;a++){const l=_r[a];l.instanceId=r,l.object=this,e.push(l)}_r.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new $l(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Su(new Float32Array(s*this.count),s,this.count,Go,nn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const mi=new is,Gh=new Bt(.5,.5),xr=new X;class Bs{constructor(t=new Tn,e=new Tn,n=new Tn,s=new Tn,r=new Tn,a=new Tn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],d=r[6],m=r[7],_=r[8],v=r[9],p=r[10],h=r[11],x=r[12],w=r[13],M=r[14],b=r[15];if(s[0].setComponents(c-a,m-u,h-_,b-x).normalize(),s[1].setComponents(c+a,m+u,h+_,b+x).normalize(),s[2].setComponents(c+o,m+f,h+v,b+w).normalize(),s[3].setComponents(c-o,m-f,h-v,b-w).normalize(),n)s[4].setComponents(l,d,p,M).normalize(),s[5].setComponents(c-l,m-d,h-p,b-M).normalize();else if(s[4].setComponents(c-l,m-d,h-p,b-M).normalize(),e===gn)s[5].setComponents(c+l,m+d,h+p,b+M).normalize();else if(e===Ns)s[5].setComponents(l,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(t){mi.center.set(0,0,0);const e=Gh.distanceTo(t.center);return mi.radius=.7071067811865476+e,mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(xr.x=s.normal.x>0?t.max.x:t.min.x,xr.y=s.normal.y>0?t.max.y:t.min.y,xr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const tc=new de;class Qo{constructor(){this.coordinateSystem=gn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];tc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Bs),n[s].setFromProjectionMatrix(tc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Bs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new Qo().copy(this)}}class jo extends oi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ec=new de,Po=new $o,vr=new is,Mr=new X;class yu extends Oe{constructor(t=new we,e=new jo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(s),vr.radius+=r,t.ray.intersectsSphere(vr)===!1)return;ec.copy(s).invert(),Po.copy(t.ray).applyMatrix4(ec);const o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let _=d,v=m;_<v;_++){const p=c.getX(_);Mr.fromBufferAttribute(f,p),nc(Mr,p,l,s,t,e,this)}}else{const d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let _=d,v=m;_<v;_++)Mr.fromBufferAttribute(f,_),nc(Mr,_,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function nc(i,t,e,n,s,r,a){const o=Po.distanceSqToPoint(i);if(o<e){const l=new X;Po.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class bu extends Fe{constructor(t=[],e=si,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Hh extends Fe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ji extends Fe{constructor(t,e,n=Cn,s,r,a,o=Ee,l=Ee,c,u=qn,f=1){if(u!==qn&&u!==On)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:f};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ko(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Eu extends ji{constructor(t,e=Cn,n=si,s,r,a=Ee,o=Ee,l,c=qn){const u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class wu extends Fe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Kn extends we{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],f=[];let d=0,m=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(f,2));function _(v,p,h,x,w,M,b,y,g,T,N){const E=M/g,D=b/T,U=M/2,C=b/2,O=y/2,P=g+1,F=T+1;let z=0,Z=0;const I=new X;for(let K=0;K<F;K++){const ut=K*D-C;for(let ht=0;ht<P;ht++){const St=ht*E-U;I[v]=St*x,I[p]=ut*w,I[h]=O,c.push(I.x,I.y,I.z),I[v]=0,I[p]=0,I[h]=y>0?1:-1,u.push(I.x,I.y,I.z),f.push(ht/g),f.push(1-K/T),z+=1}}for(let K=0;K<T;K++)for(let ut=0;ut<g;ut++){const ht=d+ut+P*K,St=d+ut+P*(K+1),et=d+(ut+1)+P*(K+1),at=d+(ut+1)+P*K;l.push(ht,St,at),l.push(St,et,at),Z+=6}o.addGroup(m,Z,N),m+=Z,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class tl extends we{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],u=e/2,f=Math.PI/2*t,d=e,m=2*f+d,_=n*2+r,v=s+1,p=new X,h=new X;for(let x=0;x<=_;x++){let w=0,M=0,b=0,y=0;if(x<=n){const N=x/n,E=N*Math.PI/2;M=-u-t*Math.cos(E),b=t*Math.sin(E),y=-t*Math.cos(E),w=N*f}else if(x<=n+r){const N=(x-n)/r;M=-u+N*e,b=t,y=0,w=f+N*d}else{const N=(x-n-r)/n,E=N*Math.PI/2;M=u+t*Math.sin(E),b=t*Math.cos(E),y=t*Math.sin(E),w=f+d+N*f}const g=Math.max(0,Math.min(1,w/m));let T=0;x===0?T=-.5/s:x===_&&(T=.5/s);for(let N=0;N<=s;N++){const E=N/s,D=E*Math.PI*2,U=Math.sin(D),C=Math.cos(D);h.x=-b*C,h.y=M,h.z=b*U,o.push(h.x,h.y,h.z),p.set(-b*C,y,b*U),p.normalize(),l.push(p.x,p.y,p.z),c.push(E+T,g)}if(x>0){const N=(x-1)*v;for(let E=0;E<s;E++){const D=N+E,U=N+E+1,C=x*v+E,O=x*v+E+1;a.push(D,U,C),a.push(U,O,C)}}}this.setIndex(a),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tl(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class ts extends we{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new X,u=new Bt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){const m=n+f/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/t+1)/2,u.y=(a[d+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(o,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ts(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ue extends we{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],f=[],d=[],m=[];let _=0;const v=[],p=n/2;let h=0;x(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new oe(f,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(m,2));function x(){const M=new X,b=new X;let y=0;const g=(e-t)/n;for(let T=0;T<=r;T++){const N=[],E=T/r,D=E*(e-t)+t;for(let U=0;U<=s;U++){const C=U/s,O=C*l+o,P=Math.sin(O),F=Math.cos(O);b.x=D*P,b.y=-E*n+p,b.z=D*F,f.push(b.x,b.y,b.z),M.set(P,g,F).normalize(),d.push(M.x,M.y,M.z),m.push(C,1-E),N.push(_++)}v.push(N)}for(let T=0;T<s;T++)for(let N=0;N<r;N++){const E=v[N][T],D=v[N+1][T],U=v[N+1][T+1],C=v[N][T+1];(t>0||N!==0)&&(u.push(E,D,C),y+=3),(e>0||N!==r-1)&&(u.push(D,U,C),y+=3)}c.addGroup(h,y,0),h+=y}function w(M){const b=_,y=new Bt,g=new X;let T=0;const N=M===!0?t:e,E=M===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,p*E,0),d.push(0,E,0),m.push(.5,.5),_++;const D=_;for(let U=0;U<=s;U++){const O=U/s*l+o,P=Math.cos(O),F=Math.sin(O);g.x=N*F,g.y=p*E,g.z=N*P,f.push(g.x,g.y,g.z),d.push(0,E,0),y.x=P*.5+.5,y.y=F*.5*E+.5,m.push(y.x,y.y),_++}for(let U=0;U<s;U++){const C=b+U,O=D+U;M===!0?u.push(O,O+1,C):u.push(O+1,O,C),T+=3}c.addGroup(h,T,M===!0?1:2),h+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ue(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xn extends Ue{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Xn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Hs extends we{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(r.slice(),3)),this.setAttribute("uv",new oe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const w=new X,M=new X,b=new X;for(let y=0;y<e.length;y+=3)m(e[y+0],w),m(e[y+1],M),m(e[y+2],b),l(w,M,b,x)}function l(x,w,M,b){const y=b+1,g=[];for(let T=0;T<=y;T++){g[T]=[];const N=x.clone().lerp(M,T/y),E=w.clone().lerp(M,T/y),D=y-T;for(let U=0;U<=D;U++)U===0&&T===y?g[T][U]=N:g[T][U]=N.clone().lerp(E,U/D)}for(let T=0;T<y;T++)for(let N=0;N<2*(y-T)-1;N++){const E=Math.floor(N/2);N%2===0?(d(g[T][E+1]),d(g[T+1][E]),d(g[T][E])):(d(g[T][E+1]),d(g[T+1][E+1]),d(g[T+1][E]))}}function c(x){const w=new X;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(x),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function u(){const x=new X;for(let w=0;w<r.length;w+=3){x.x=r[w+0],x.y=r[w+1],x.z=r[w+2];const M=p(x)/2/Math.PI+.5,b=h(x)/Math.PI+.5;a.push(M,1-b)}_(),f()}function f(){for(let x=0;x<a.length;x+=6){const w=a[x+0],M=a[x+2],b=a[x+4],y=Math.max(w,M,b),g=Math.min(w,M,b);y>.9&&g<.1&&(w<.2&&(a[x+0]+=1),M<.2&&(a[x+2]+=1),b<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function m(x,w){const M=x*3;w.x=t[M+0],w.y=t[M+1],w.z=t[M+2]}function _(){const x=new X,w=new X,M=new X,b=new X,y=new Bt,g=new Bt,T=new Bt;for(let N=0,E=0;N<r.length;N+=9,E+=6){x.set(r[N+0],r[N+1],r[N+2]),w.set(r[N+3],r[N+4],r[N+5]),M.set(r[N+6],r[N+7],r[N+8]),y.set(a[E+0],a[E+1]),g.set(a[E+2],a[E+3]),T.set(a[E+4],a[E+5]),b.copy(x).add(w).add(M).divideScalar(3);const D=p(b);v(y,E+0,x,D),v(g,E+2,w,D),v(T,E+4,M,D)}}function v(x,w,M,b){b<0&&x.x===1&&(a[w]=x.x-1),M.x===0&&M.z===0&&(a[w]=b/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function h(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hs(t.vertices,t.indices,t.radius,t.detail)}}class zs extends Hs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new zs(t.radius,t.detail)}}class Zn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const u=n[s],d=n[s+1]-u,m=(a-u)/d;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Bt:new X);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new X,s=[],r=[],a=[],o=new X,l=new de;for(let m=0;m<=t;m++){const _=m/t;s[m]=this.getTangentAt(_,new X)}r[0]=new X,a[0]=new X;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();const _=Math.acos(ie(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,_))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(ie(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],m*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Tu extends Zn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Bt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,m=c-this.aY;l=d*u-m*f+this.aX,c=d*f+m*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Vh extends Tu{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function el(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,m=(o-a)/u-(l-a)/(u+f)+(l-o)/f;d*=u,m*=u,s(a,o,d,m)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const ic=new X,sc=new X,Ra=new el,Ca=new el,Pa=new el;class Au extends Zn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new X){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(sc.subVectors(s[0],s[1]).add(s[0]),c=sc);const f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(ic.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ic),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(f),m),v=Math.pow(f.distanceToSquared(d),m),p=Math.pow(d.distanceToSquared(u),m);v<1e-4&&(v=1),_<1e-4&&(_=v),p<1e-4&&(p=v),Ra.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,_,v,p),Ca.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,_,v,p),Pa.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,_,v,p)}else this.curveType==="catmullrom"&&(Ra.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),Ca.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),Pa.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return n.set(Ra.calc(l),Ca.calc(l),Pa.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function rc(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Wh(i,t){const e=1-i;return e*e*t}function Xh(i,t){return 2*(1-i)*i*t}function qh(i,t){return i*i*t}function Cs(i,t,e,n){return Wh(i,t)+Xh(i,e)+qh(i,n)}function Yh(i,t){const e=1-i;return e*e*e*t}function Kh(i,t){const e=1-i;return 3*e*e*i*t}function Zh(i,t){return 3*(1-i)*i*i*t}function Jh(i,t){return i*i*i*t}function Ps(i,t,e,n,s){return Yh(i,t)+Kh(i,e)+Zh(i,n)+Jh(i,s)}class $h extends Zn{constructor(t=new Bt,e=new Bt,n=new Bt,s=new Bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Bt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ps(t,s.x,r.x,a.x,o.x),Ps(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Qh extends Zn{constructor(t=new X,e=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new X){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ps(t,s.x,r.x,a.x,o.x),Ps(t,s.y,r.y,a.y,o.y),Ps(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class jh extends Zn{constructor(t=new Bt,e=new Bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Bt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class td extends Zn{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ed extends Zn{constructor(t=new Bt,e=new Bt,n=new Bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Bt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Cs(t,s.x,r.x,a.x),Cs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ru extends Zn{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Cs(t,s.x,r.x,a.x),Cs(t,s.y,r.y,a.y),Cs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nl extends Zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Bt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(rc(o,l.x,c.x,u.x,f.x),rc(o,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Bt().fromArray(s))}return this}}var nd=Object.freeze({__proto__:null,ArcCurve:Vh,CatmullRomCurve3:Au,CubicBezierCurve:$h,CubicBezierCurve3:Qh,EllipseCurve:Tu,LineCurve:jh,LineCurve3:td,QuadraticBezierCurve:ed,QuadraticBezierCurve3:Ru,SplineCurve:nl});class Vs extends Hs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Vs(t.radius,t.detail)}}class il extends we{constructor(t=[new Bt(0,-.5),new Bt(.5,0),new Bt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ie(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],u=1/e,f=new X,d=new Bt,m=new X,_=new X,v=new X;let p=0,h=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,h=t[x+1].y-t[x].y,m.x=h*1,m.y=-p,m.z=h*0,v.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:p=t[x+1].x-t[x].x,h=t[x+1].y-t[x].y,m.x=h*1,m.y=-p,m.z=h*0,_.copy(m),m.x+=v.x,m.y+=v.y,m.z+=v.z,m.normalize(),l.push(m.x,m.y,m.z),v.copy(_)}for(let x=0;x<=e;x++){const w=n+x*u*s,M=Math.sin(w),b=Math.cos(w);for(let y=0;y<=t.length-1;y++){f.x=t[y].x*M,f.y=t[y].y,f.z=t[y].x*b,a.push(f.x,f.y,f.z),d.x=x/e,d.y=y/(t.length-1),o.push(d.x,d.y);const g=l[3*y+0]*M,T=l[3*y+1],N=l[3*y+0]*b;c.push(g,T,N)}}for(let x=0;x<e;x++)for(let w=0;w<t.length-1;w++){const M=w+x*t.length,b=M,y=M+t.length,g=M+t.length+1,T=M+1;r.push(b,y,T),r.push(g,T,y)}this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("uv",new oe(o,2)),this.setAttribute("normal",new oe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new il(t.points,t.segments,t.phiStart,t.phiLength)}}class xe extends Hs{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new xe(t.radius,t.detail)}}class ri extends we{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=t/o,d=e/l,m=[],_=[],v=[],p=[];for(let h=0;h<u;h++){const x=h*d-a;for(let w=0;w<c;w++){const M=w*f-r;_.push(M,-x,0),v.push(0,0,1),p.push(w/o),p.push(1-h/l)}}for(let h=0;h<l;h++)for(let x=0;x<o;x++){const w=x+c*h,M=x+c*(h+1),b=x+1+c*(h+1),y=x+1+c*h;m.push(w,M,y),m.push(M,b,y)}this.setIndex(m),this.setAttribute("position",new oe(_,3)),this.setAttribute("normal",new oe(v,3)),this.setAttribute("uv",new oe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ri(t.width,t.height,t.widthSegments,t.heightSegments)}}class sl extends we{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let f=t;const d=(e-t)/s,m=new X,_=new Bt;for(let v=0;v<=s;v++){for(let p=0;p<=n;p++){const h=r+p/n*a;m.x=f*Math.cos(h),m.y=f*Math.sin(h),l.push(m.x,m.y,m.z),c.push(0,0,1),_.x=(m.x/e+1)/2,_.y=(m.y/e+1)/2,u.push(_.x,_.y)}f+=d}for(let v=0;v<s;v++){const p=v*(n+1);for(let h=0;h<n;h++){const x=h+p,w=x,M=x+n+1,b=x+n+2,y=x+1;o.push(w,M,y),o.push(M,b,y)}}this.setIndex(o),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ve extends we{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],f=new X,d=new X,m=[],_=[],v=[],p=[];for(let h=0;h<=n;h++){const x=[],w=h/n,M=a+w*o,b=t*Math.cos(M),y=Math.sqrt(t*t-b*b);let g=0;h===0&&a===0?g=.5/e:h===n&&l===Math.PI&&(g=-.5/e);for(let T=0;T<=e;T++){const N=T/e,E=s+N*r;f.x=-y*Math.cos(E),f.y=b,f.z=y*Math.sin(E),_.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),p.push(N+g,1-w),x.push(c++)}u.push(x)}for(let h=0;h<n;h++)for(let x=0;x<e;x++){const w=u[h][x+1],M=u[h][x],b=u[h+1][x],y=u[h+1][x+1];(h!==0||a>0)&&m.push(w,M,y),(h!==n-1||l<Math.PI)&&m.push(M,b,y)}this.setIndex(m),this.setAttribute("position",new oe(_,3)),this.setAttribute("normal",new oe(v,3)),this.setAttribute("uv",new oe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ve(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Pe extends we{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],u=[],f=[],d=new X,m=new X,_=new X;for(let v=0;v<=n;v++){const p=a+v/n*o;for(let h=0;h<=s;h++){const x=h/s*r;m.x=(t+e*Math.cos(p))*Math.cos(x),m.y=(t+e*Math.cos(p))*Math.sin(x),m.z=e*Math.sin(p),c.push(m.x,m.y,m.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),_.subVectors(m,d).normalize(),u.push(_.x,_.y,_.z),f.push(h/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=s;p++){const h=(s+1)*v+p-1,x=(s+1)*(v-1)+p-1,w=(s+1)*(v-1)+p,M=(s+1)*v+p;l.push(h,x,M),l.push(x,w,M)}this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pe(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class rl extends we{constructor(t=new Ru(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new X,l=new X,c=new Bt;let u=new X;const f=[],d=[],m=[],_=[];v(),this.setIndex(_),this.setAttribute("position",new oe(f,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(m,2));function v(){for(let w=0;w<e;w++)p(w);p(r===!1?e:0),x(),h()}function p(w){u=t.getPointAt(w/e,u);const M=a.normals[w],b=a.binormals[w];for(let y=0;y<=s;y++){const g=y/s*Math.PI*2,T=Math.sin(g),N=-Math.cos(g);l.x=N*M.x+T*b.x,l.y=N*M.y+T*b.y,l.z=N*M.z+T*b.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,f.push(o.x,o.y,o.z)}}function h(){for(let w=1;w<=e;w++)for(let M=1;M<=s;M++){const b=(s+1)*(w-1)+(M-1),y=(s+1)*w+(M-1),g=(s+1)*w+M,T=(s+1)*(w-1)+M;_.push(b,y,T),_.push(y,g,T)}}function x(){for(let w=0;w<=e;w++)for(let M=0;M<=s;M++)c.x=w/e,c.y=M/s,m.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new rl(new nd[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function es(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(ac(s))s.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ac(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function qe(i){const t={};for(let e=0;e<i.length;e++){const n=es(i[e]);for(const s in n)t[s]=n[s]}return t}function ac(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function id(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Cu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const sd={clone:es,merge:qe};var rd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ad=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mn extends oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rd,this.fragmentShader=ad,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=es(t.uniforms),this.uniformsGroups=id(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[n].value=new de().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class od extends Mn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class an extends oi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gr,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ld extends an{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Bt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Jt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Jt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Jt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ie(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return _n('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){_n('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class cd extends oi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Jt(16777215),this.specular=new Jt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gr,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Oo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ud extends oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class fd extends oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const La={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(oc(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!oc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function oc(i){try{const t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class hd{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){const f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){const m=c[f],_=c[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const dd=new hd;class al{constructor(t){this.manager=t!==void 0?t:dd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}al.DEFAULT_MATERIAL_NAME="__DEFAULT";const Gi=new WeakMap;class pd extends al{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=La.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=Gi.get(a);f===void 0&&(f=[],Gi.set(a,f)),f.push({onLoad:e,onError:s})}return a}const o=Us("img");function l(){u(),e&&e(this);const f=Gi.get(this)||[];for(let d=0;d<f.length;d++){const m=f[d];m.onLoad&&m.onLoad(this)}Gi.delete(this),r.manager.itemEnd(t)}function c(f){u(),s&&s(f),La.remove(`image:${t}`);const d=Gi.get(this)||[];for(let m=0;m<d.length;m++){const _=d[m];_.onError&&_.onError(f)}Gi.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),La.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}}class md extends al{constructor(t){super(t)}load(t,e,n,s){const r=new Fe,a=new pd(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class ol extends Oe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class ll extends ol{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Da=new de,lc=new X,cc=new X;class Pu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.mapType=en,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bs,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;lc.setFromMatrixPosition(t.matrixWorld),e.position.copy(lc),cc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Da.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Da,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ns||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Da)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Sr=new X,yr=new ns,bn=new X;class Lu extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Sr,yr,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sr,yr,bn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Sr,yr,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sr,yr,bn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const ei=new X,uc=new Bt,fc=new Bt;class Ke extends Lu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Fs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(As*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(As*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ei.x,ei.y).multiplyScalar(-t/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ei.x,ei.y).multiplyScalar(-t/ei.z)}getViewSize(t,e){return this.getViewBounds(t,uc,fc),e.subVectors(fc,uc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(As*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class gd extends Pu{constructor(){super(new Ke(90,1,.5,500)),this.isPointLightShadow=!0}}class _d extends ol{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new gd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Du extends Lu{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class xd extends Pu{constructor(){super(new Du(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Kr extends ol{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new xd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Hi=-90,Vi=1;class cl extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ke(Hi,Vi,t,e);s.layers=this.layers,this.add(s);const r=new Ke(Hi,Vi,t,e);r.layers=this.layers,this.add(r);const a=new Ke(Hi,Vi,t,e);a.layers=this.layers,this.add(a);const o=new Ke(Hi,Vi,t,e);o.layers=this.layers,this.add(o);const l=new Ke(Hi,Vi,t,e);l.layers=this.layers,this.add(l);const c=new Ke(Hi,Vi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ns)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,d,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class vd extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const hc=new de;class Iu{constructor(t,e,n=0,s=1/0){this.ray=new $o(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Zo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):he("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return hc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hc),this}intersectObject(t,e=!0,n=[]){return Lo(t,this,n,e),n.sort(dc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Lo(t[s],this,n,e);return n.sort(dc),n}}function dc(i,t){return i.distance-t.distance}function Lo(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Lo(r[a],t,e,!0)}}function pc(i,t,e,n){const s=Md(n);switch(e){case lu:return i*t;case Go:return i*t/s.components*s.byteLength;case Ho:return i*t/s.components*s.byteLength;case Si:return i*t*2/s.components*s.byteLength;case Vo:return i*t*2/s.components*s.byteLength;case cu:return i*t*3/s.components*s.byteLength;case Rn:return i*t*4/s.components*s.byteLength;case Wo:return i*t*4/s.components*s.byteLength;case Lr:case Dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ir:case Nr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case to:case no:return Math.max(i,16)*Math.max(t,8)/4;case ja:case eo:return Math.max(i,8)*Math.max(t,8)/2;case io:case so:case ao:case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ro:case zr:case lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case fo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ho:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case po:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case mo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case go:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case _o:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case xo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case vo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case So:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case yo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case bo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Eo:case wo:case To:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ao:case Ro:return Math.ceil(i/4)*Math.ceil(t/4)*8;case kr:case Co:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Md(i){switch(i){case en:case su:return{byteLength:1,components:1};case Is:case ru:case Pn:return{byteLength:2,components:1};case zo:case ko:return{byteLength:2,components:4};case Cn:case Bo:case nn:return{byteLength:4,components:1};case au:case ou:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fo}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fo);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Nu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Sd(i){const t=new WeakMap;function e(l,c){const u=l.array,f=l.usage,d=u.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,u,f),l.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)_=i.HALF_FLOAT;else if(u instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,u){const f=c.array,d=c.updateRanges;if(i.bindBuffer(u,l),d.length===0)i.bufferSubData(u,0,f);else{d.sort(s);let m=0;for(let _=1;_<d.length;_++){const v=d[m],p=d[_];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++m,d[m]=p)}d.length=m+1;for(let _=0,v=d.length;_<v;_++){const p=d[_];i.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var yd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bd=`#ifdef USE_ALPHAHASH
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
#endif`,Ed=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Td=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ad=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rd=`#ifdef USE_AOMAP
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
#endif`,Cd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pd=`#ifdef USE_BATCHING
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
#endif`,Ld=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Id=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ud=`#ifdef USE_IRIDESCENCE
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
#endif`,Fd=`#ifdef USE_BUMPMAP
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
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xd=`#define PI 3.141592653589793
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
} // validated`,qd=`vec3 transformedNormal = objectNormal;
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
#endif`,Yd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$d="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jd=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ep=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ap=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,op=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lp=`#ifdef USE_GRADIENTMAP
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
}`,cp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,up=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,dp=`#ifdef USE_ANISOTROPY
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
#endif`,pp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xp=`PhysicalMaterial material;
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
#endif`,vp=`uniform sampler2D dfgLUT;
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
}`,Mp=`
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
#endif`,Sp=`#if defined( RE_IndirectDiffuse )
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
#endif`,yp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ep=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ap=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lp=`#if defined( USE_POINTS_UV )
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
#endif`,Dp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ip=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Np=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Up=`#if defined( USE_MORPHCOLORS )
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
#endif`,Fp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Op=`#ifdef USE_MORPHTARGETS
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
#endif`,Bp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Wp=`#ifdef USE_NORMALMAP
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
#endif`,Xp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$p=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,a0=`float getShadowMask() {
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
}`,o0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,l0=`#ifdef USE_SKINNING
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
#endif`,c0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,u0=`#ifdef USE_SKINNING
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
#endif`,f0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,h0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,m0=`#ifdef USE_TRANSMISSION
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
#endif`,g0=`#ifdef USE_TRANSMISSION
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const S0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,y0=`uniform sampler2D t2D;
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`uniform float backgroundBlurriness;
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A0=`#include <common>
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
}`,R0=`#if DEPTH_PACKING == 3200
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
}`,C0=`#define DISTANCE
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
}`,P0=`#define DISTANCE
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
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,D0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I0=`uniform float scale;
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
}`,N0=`uniform vec3 diffuse;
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
}`,U0=`#include <common>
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
}`,F0=`uniform vec3 diffuse;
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
}`,O0=`#define LAMBERT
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
}`,B0=`#define LAMBERT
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
}`,z0=`#define MATCAP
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
}`,k0=`#define MATCAP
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
}`,G0=`#define NORMAL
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
}`,H0=`#define NORMAL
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
}`,V0=`#define PHONG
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
}`,W0=`#define PHONG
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
}`,X0=`#define STANDARD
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
}`,q0=`#define STANDARD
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
}`,Y0=`#define TOON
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
}`,K0=`#define TOON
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
}`,Z0=`uniform float size;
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
}`,J0=`uniform vec3 diffuse;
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
}`,$0=`#include <common>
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
}`,Q0=`uniform vec3 color;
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
}`,j0=`uniform float rotation;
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
}`,tm=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:yd,alphahash_pars_fragment:bd,alphamap_fragment:Ed,alphamap_pars_fragment:wd,alphatest_fragment:Td,alphatest_pars_fragment:Ad,aomap_fragment:Rd,aomap_pars_fragment:Cd,batching_pars_vertex:Pd,batching_vertex:Ld,begin_vertex:Dd,beginnormal_vertex:Id,bsdfs:Nd,iridescence_fragment:Ud,bumpmap_pars_fragment:Fd,clipping_planes_fragment:Od,clipping_planes_pars_fragment:Bd,clipping_planes_pars_vertex:zd,clipping_planes_vertex:kd,color_fragment:Gd,color_pars_fragment:Hd,color_pars_vertex:Vd,color_vertex:Wd,common:Xd,defaultnormal_vertex:qd,displacementmap_pars_vertex:Yd,displacementmap_vertex:Kd,emissivemap_fragment:Zd,emissivemap_pars_fragment:Jd,colorspace_fragment:$d,colorspace_pars_fragment:Qd,envmap_fragment:jd,envmap_common_pars_fragment:tp,envmap_pars_fragment:ep,envmap_pars_vertex:np,envmap_physical_pars_fragment:dp,envmap_vertex:ip,fog_vertex:sp,fog_pars_vertex:rp,fog_fragment:ap,fog_pars_fragment:op,gradientmap_pars_fragment:lp,lightmap_pars_fragment:cp,lights_lambert_fragment:up,lights_lambert_pars_fragment:fp,lights_pars_begin:hp,lights_toon_fragment:pp,lights_toon_pars_fragment:mp,lights_phong_fragment:gp,lights_phong_pars_fragment:_p,lights_physical_fragment:xp,lights_physical_pars_fragment:vp,lights_fragment_begin:Mp,lights_fragment_maps:Sp,lights_fragment_end:yp,lightprobes_pars_fragment:bp,logdepthbuf_fragment:Ep,logdepthbuf_pars_fragment:wp,logdepthbuf_pars_vertex:Tp,logdepthbuf_vertex:Ap,map_fragment:Rp,map_pars_fragment:Cp,map_particle_fragment:Pp,map_particle_pars_fragment:Lp,metalnessmap_fragment:Dp,metalnessmap_pars_fragment:Ip,morphinstance_vertex:Np,morphcolor_vertex:Up,morphnormal_vertex:Fp,morphtarget_pars_vertex:Op,morphtarget_vertex:Bp,normal_fragment_begin:zp,normal_fragment_maps:kp,normal_pars_fragment:Gp,normal_pars_vertex:Hp,normal_vertex:Vp,normalmap_pars_fragment:Wp,clearcoat_normal_fragment_begin:Xp,clearcoat_normal_fragment_maps:qp,clearcoat_pars_fragment:Yp,iridescence_pars_fragment:Kp,opaque_fragment:Zp,packing:Jp,premultiplied_alpha_fragment:$p,project_vertex:Qp,dithering_fragment:jp,dithering_pars_fragment:t0,roughnessmap_fragment:e0,roughnessmap_pars_fragment:n0,shadowmap_pars_fragment:i0,shadowmap_pars_vertex:s0,shadowmap_vertex:r0,shadowmask_pars_fragment:a0,skinbase_vertex:o0,skinning_pars_vertex:l0,skinning_vertex:c0,skinnormal_vertex:u0,specularmap_fragment:f0,specularmap_pars_fragment:h0,tonemapping_fragment:d0,tonemapping_pars_fragment:p0,transmission_fragment:m0,transmission_pars_fragment:g0,uv_pars_fragment:_0,uv_pars_vertex:x0,uv_vertex:v0,worldpos_vertex:M0,background_vert:S0,background_frag:y0,backgroundCube_vert:b0,backgroundCube_frag:E0,cube_vert:w0,cube_frag:T0,depth_vert:A0,depth_frag:R0,distance_vert:C0,distance_frag:P0,equirect_vert:L0,equirect_frag:D0,linedashed_vert:I0,linedashed_frag:N0,meshbasic_vert:U0,meshbasic_frag:F0,meshlambert_vert:O0,meshlambert_frag:B0,meshmatcap_vert:z0,meshmatcap_frag:k0,meshnormal_vert:G0,meshnormal_frag:H0,meshphong_vert:V0,meshphong_frag:W0,meshphysical_vert:X0,meshphysical_frag:q0,meshtoon_vert:Y0,meshtoon_frag:K0,points_vert:Z0,points_frag:J0,shadow_vert:$0,shadow_frag:Q0,sprite_vert:j0,sprite_frag:tm};class ul extends xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new bu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Kn(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:Ki});r.uniforms.tEquirect.value=e;const a=new ue(s,r),o=e.minFilter;return e.minFilter===$i&&(e.minFilter=Ze),new cl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class Uu{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new cl(1,10,null),this._boxMesh=new ue(new Kn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===si||t.mapping===Mi?(this._cubemapMaterial===null&&(this._cubemapMaterial=gc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Zr(i,t,e){return new ul(i,{minFilter:$i,generateMipmaps:t,type:Pn,colorSpace:Hr,depthBuffer:e})}function ss(i,t,e){return new Mn({name:i,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:Ye,blending:Ki,depthTest:!1,depthWrite:!1})}function mc(i){return ss(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gc(i){return ss(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const em=256,_c=256,nm=512;class im{constructor(t){this._cubeMapGenerator=new Uu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Xr(6/r),16),em),o=Math.min(2*a,_c),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Zr(a,!1,!1),n.texture.minFilter=Ze);const f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=sm());const d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===si||t.mapping===Mi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Xr(s),_c),nm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Zr(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function sm(){return ss("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const zt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},An={basic:{uniforms:qe([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:qe([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:qe([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:qe([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:qe([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:qe([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:qe([zt.points,zt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:qe([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:qe([zt.common,zt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:qe([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:qe([zt.sprite,zt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:qe([zt.common,zt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:qe([zt.lights,zt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};An.physical={uniforms:qe([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};const br={r:0,b:0,g:0},rm=new de,Fu=new ne;Fu.set(-1,0,0,0,1,0,0,0,1);function am(i,t,e,n,s,r){const a=new Jt(0);let o=s===!0?0:1,l,c,u=null,f=0,d=null,m=new WeakMap,_=null;function v(b){let y=b.isScene===!0?b.background:null;if(y&&y.isTexture){const g=y.mapping;(g===si||g===Mi||g===Cr||g===Pr)&&b.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=p(b):y=t.get(y)}return y}function p(b){const y=b.background;let g=m.get(b);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(b,g));const T=b.backgroundBlurriness;if(g.texture!==y||g.version!==y.pmremVersion||g.blurriness!==T){const N=y.image;if(!(N&&(y.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;_===null&&(_=new im(i)),g.renderTarget=_.fromTexture(y,T,g.renderTarget),g.texture!==y&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),y.addEventListener("dispose",g.onTextureDispose),g.texture=y),g.version=y.pmremVersion,g.blurriness=T}return g.renderTarget.texture}function h(b){let y=!1;const g=v(b);g===null?w(a,o):g&&g.isColor&&(w(g,1),y=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(b,y){const g=v(y);g&&g.isCubeTexture?(c===void 0&&(c=new ue(new Kn(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:es(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,N,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(rm.makeRotationFromEuler(y.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Fu),c.material.toneMapped=ce.getTransfer(g.colorSpace)!==me,(u!==g||f!==g.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=g,f=g.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new ue(new ri(2,2),new Mn({name:"BackgroundMaterial",uniforms:es(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ce.getTransfer(g.colorSpace)!==me,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||f!==g.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=g,f=g.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function w(b,y){b.getRGB(br,Cu(i)),e.buffers.color.setClear(br.r,br.g,br.b,y,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),o=y,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,w(a,o)},render:h,addToRenderList:x,dispose:M}}function om(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(D,U,C,O,P){let F=!1;const z=f(D,O,C,U);r!==z&&(r=z,c(r.object)),F=m(D,O,C,P),F&&_(D,O,C,P),P!==null&&t.update(P,i.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,M(D,U,C,O),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function f(D,U,C,O){const P=O.wireframe===!0;let F=n[U.id];F===void 0&&(F={},n[U.id]=F);const z=D.isInstancedMesh===!0?D.id:0;let Z=F[z];Z===void 0&&(Z={},F[z]=Z);let I=Z[C.id];I===void 0&&(I={},Z[C.id]=I);let K=I[P];return K===void 0&&(K=d(l()),I[P]=K),K}function d(D){const U=[],C=[],O=[];for(let P=0;P<e;P++)U[P]=0,C[P]=0,O[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:C,attributeDivisors:O,object:D,attributes:{},index:null}}function m(D,U,C,O){const P=r.attributes,F=U.attributes;let z=0;const Z=C.getAttributes();for(const I in Z)if(Z[I].location>=0){const ut=P[I];let ht=F[I];if(ht===void 0&&(I==="instanceMatrix"&&D.instanceMatrix&&(ht=D.instanceMatrix),I==="instanceColor"&&D.instanceColor&&(ht=D.instanceColor)),ut===void 0||ut.attribute!==ht||ht&&ut.data!==ht.data)return!0;z++}return r.attributesNum!==z||r.index!==O}function _(D,U,C,O){const P={},F=U.attributes;let z=0;const Z=C.getAttributes();for(const I in Z)if(Z[I].location>=0){let ut=F[I];ut===void 0&&(I==="instanceMatrix"&&D.instanceMatrix&&(ut=D.instanceMatrix),I==="instanceColor"&&D.instanceColor&&(ut=D.instanceColor));const ht={};ht.attribute=ut,ut&&ut.data&&(ht.data=ut.data),P[I]=ht,z++}r.attributes=P,r.attributesNum=z,r.index=O}function v(){const D=r.newAttributes;for(let U=0,C=D.length;U<C;U++)D[U]=0}function p(D){h(D,0)}function h(D,U){const C=r.newAttributes,O=r.enabledAttributes,P=r.attributeDivisors;C[D]=1,O[D]===0&&(i.enableVertexAttribArray(D),O[D]=1),P[D]!==U&&(i.vertexAttribDivisor(D,U),P[D]=U)}function x(){const D=r.newAttributes,U=r.enabledAttributes;for(let C=0,O=U.length;C<O;C++)U[C]!==D[C]&&(i.disableVertexAttribArray(C),U[C]=0)}function w(D,U,C,O,P,F,z){z===!0?i.vertexAttribIPointer(D,U,C,P,F):i.vertexAttribPointer(D,U,C,O,P,F)}function M(D,U,C,O){v();const P=O.attributes,F=C.getAttributes(),z=U.defaultAttributeValues;for(const Z in F){const I=F[Z];if(I.location>=0){let K=P[Z];if(K===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(K=D.instanceColor)),K!==void 0){const ut=K.normalized,ht=K.itemSize,St=t.get(K);if(St===void 0)continue;const et=St.buffer,at=St.type,At=St.bytesPerElement,Q=at===i.INT||at===i.UNSIGNED_INT||K.gpuType===Bo;if(K.isInterleavedBufferAttribute){const st=K.data,J=st.isInterleavedBuffer===!0?st.stride:st.itemSize,gt=K.offset;if(st.isInstancedInterleavedBuffer||st.isInstancedBufferAttribute){for(let W=0;W<I.locationSize;W++)h(I.location+W,st.meshPerAttribute);D.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let W=0;W<I.locationSize;W++)p(I.location+W);i.bindBuffer(i.ARRAY_BUFFER,et);for(let W=0;W<I.locationSize;W++)w(I.location+W,ht/I.locationSize,at,ut,J*At,(gt+ht/I.locationSize*W)*At,Q)}else{if(K.isInstancedBufferAttribute){for(let st=0;st<I.locationSize;st++)h(I.location+st,K.meshPerAttribute);D.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let st=0;st<I.locationSize;st++)p(I.location+st);i.bindBuffer(i.ARRAY_BUFFER,et);for(let st=0;st<I.locationSize;st++)w(I.location+st,ht/I.locationSize,at,ut,ht*At,ht/I.locationSize*st*At,Q)}}else if(z!==void 0){const ut=z[Z];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(I.location,ut);break;case 3:i.vertexAttrib3fv(I.location,ut);break;case 4:i.vertexAttrib4fv(I.location,ut);break;default:i.vertexAttrib1fv(I.location,ut)}}}}x()}function b(){N();for(const D in n){const U=n[D];for(const C in U){const O=U[C];for(const P in O){const F=O[P];for(const z in F)u(F[z].object),delete F[z];delete O[P]}}delete n[D]}}function y(D){if(n[D.id]===void 0)return;const U=n[D.id];for(const C in U){const O=U[C];for(const P in O){const F=O[P];for(const z in F)u(F[z].object),delete F[z];delete O[P]}}delete n[D.id]}function g(D){for(const U in n){const C=n[U];for(const O in C){const P=C[O];if(P[D.id]===void 0)continue;const F=P[D.id];for(const z in F)u(F[z].object),delete F[z];delete P[D.id]}}}function T(D){for(const U in n){const C=n[U],O=D.isInstancedMesh===!0?D.id:0,P=C[O];if(P!==void 0){for(const F in P){const z=P[F];for(const Z in z)u(z[Z].object),delete z[Z];delete P[F]}delete C[O],Object.keys(C).length===0&&delete n[U]}}}function N(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:y,releaseStatesOfObject:T,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function lm(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let m=0;m<u;m++)d+=c[m];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function cm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Rn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const T=g===Pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==en&&g!==nn&&!T&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(ee("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:x,maxVaryings:w,maxFragmentUniforms:M,maxSamples:b,samples:y}}function um(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Tn,o=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const m=f.length!==0||d||n!==0||s;return s=d,n=f.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,m){const _=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,h=i.get(f);if(!s||_===null||_.length===0||r&&!p)r?u(null):c();else{const x=r?0:n,w=x*4;let M=h.clippingState||null;l.value=M,M=u(_,d,w,m);for(let b=0;b!==w;++b)M[b]=e[b];h.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,d,m,_){const v=f!==null?f.length:0;let p=null;if(v!==0){if(p=l.value,_!==!0||p===null){const h=m+v*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<h)&&(p=new Float32Array(h));for(let w=0,M=m;w!==v;++w,M+=4)a.copy(f[w]).applyMatrix4(x,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}const xc=256,fm=3,hm=20,Ou=256,Bu=16,dm=3,pm=new X,mm=new Jt;class Jr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Uu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=pm}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,d=l.autoClearColor,m=l.autoClearDepth,_=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(mm));const p=new cl(n,s,u);return p.position.copy(o),p.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=m,l.autoClearStencil=_,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(xc,Xr(t))}_fromTexture(t,e){t.mapping===si||t.mapping===Mi?this._setSize(t.image.length===0?xc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Zr(t,!1,!1),n=Math.log2(t)-fm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Zr(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gm(),this._integrationMaterial=_m());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Bu);for(let a=0;a<=n;a++){const o=Jr.lodToRoughness(a,n);if(a>n-dm)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(Ou*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=xm());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}}function gm(){return ss("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ou}u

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
	`)}function _m(){return ss("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bu}},`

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
	`)}function xm(){return ss("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hm}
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
	`)}function vm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,m=!1){return d==null?null:m?a(d):r(d)}function r(d){if(d&&d.isTexture){const m=d.mapping;if(m===Cr||m===Pr)if(t.has(d)){const _=t.get(d).texture;return o(_,d.mapping)}else{const _=d.image;if(_&&_.height>0){const v=new ul(_.height);return v.fromEquirectangularTexture(i,d),t.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const m=d.mapping,_=m===Cr||m===Pr,v=m===si||m===Mi;if(_||v){let p=e.get(d);const h=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==h)return n===null&&(n=new Jr(i)),p=_?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{const x=d.image;return _&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new Jr(i)),p=_?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function o(d,m){return m===Cr?d.mapping=si:m===Pr&&(d.mapping=Mi),d}function l(d){let m=0;const _=6;for(let v=0;v<_;v++)d[v]!==void 0&&m++;return m===_}function c(d){const m=d.target;m.removeEventListener("dispose",c);const _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function u(d){const m=d.target;m.removeEventListener("dispose",u);const _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Mm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&_n("WebGLRenderer: "+n+" extension not supported."),s}}}function Sm(i,t,e,n){const s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(const p in _.attributes)t.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);const v=r.get(_);v&&(t.remove(v),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function u(_){const v=_.attributes;for(const p in v)t.update(v[p],i.ARRAY_BUFFER)}function f(_){const v=_.index,p=_.attributes.position;let h=0;if(p===void 0)return;const x=v!==null?v.count:p.count-1,w=p.count>=65535?xu:_u,M=new w(Math.ceil(x/3)*6,1),b=M.array;if(v!==null){const g=v.array;h=v.version;for(let T=0,N=0;T<x;T+=3){const E=g[T+0],D=g[T+1],U=g[T+2];b[N++]=E,b[N++]=D,b[N++]=D,b[N++]=U,b[N++]=U,b[N++]=E}}else{h=p.version;for(let g=0,T=0;g<x;g+=3){const N=g+0,E=g+1,D=g+2;b[T++]=N,b[T++]=E,b[T++]=E,b[T++]=D,b[T++]=D,b[T++]=N}}M.version=h;const y=r.get(_);y&&t.remove(y),r.set(_,M)}function d(_){const v=r.get(_);if(v){const p=_.index;p!==null&&v.version<p.version&&f(_)}else f(_);return r.get(_)}function m(){for(const _ in s){const v=s[_].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:d,dispose:m}}function ym(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*a,m),e.update(d,n,m))}function u(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let v=0;for(let p=0;p<m;p++)v+=d[p];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function bm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:he("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Em(i,t,e){const n=new WeakMap,s=new Me;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==f){let N=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();const m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let w=0;m===!0&&(w=1),_===!0&&(w=2),v===!0&&(w=3);let M=o.attributes.position.count*w,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const y=new Float32Array(M*b*4*f),g=new mu(y,M,b,f);g.type=nn,g.needsUpdate=!0;const T=w*4;for(let E=0;E<f;E++){const D=p[E],U=h[E],C=x[E],O=M*b*4*E;for(let P=0;P<D.count;P++){const F=P*T;m===!0&&(s.fromBufferAttribute(D,P),y[O+F+0]=s.x,y[O+F+1]=s.y,y[O+F+2]=s.z,y[O+F+3]=0),_===!0&&(s.fromBufferAttribute(U,P),y[O+F+4]=s.x,y[O+F+5]=s.y,y[O+F+6]=s.z,y[O+F+7]=0),v===!0&&(s.fromBufferAttribute(C,P),y[O+F+8]=s.x,y[O+F+9]=s.y,y[O+F+10]=s.z,y[O+F+11]=C.itemSize===4?s.w:1)}}d={count:f,texture:g,size:new Bt(M,b)},n.set(o,d),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];const _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function wm(i,t,e,n,s){let r=new WeakMap;function a(c){const u=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const m=c.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return d}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}const Tm={[Jc]:"LINEAR_TONE_MAPPING",[$c]:"REINHARD_TONE_MAPPING",[Qc]:"CINEON_TONE_MAPPING",[jc]:"ACES_FILMIC_TONE_MAPPING",[eu]:"AGX_TONE_MAPPING",[nu]:"NEUTRAL_TONE_MAPPING",[tu]:"CUSTOM_TONE_MAPPING"};function Am(i,t,e,n,s,r){const a=new xn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new we;u.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new oe([0,2,0,0,2,0],2));const f=new od({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ue(u,f),m=new Du(-1,1,1,-1,0,1);let _=null,v=null,p=!1,h,x=null,w=[],M=!1,b=performance.now();this.setSize=function(y,g){a.setSize(y,g),o!==null&&o.setSize(y,g),l!==null&&l.setSize(y,g);for(let T=0;T<w.length;T++){const N=w[T];N.setSize&&N.setSize(y,g)}},this.setEffects=function(y){w=y,M=w.length>0&&w[0].isRenderPass===!0;const g=a.width,T=a.height;w.length>0&&o===null&&(o=new xn(g,T,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),l=new xn(g,T,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));const N=s===!0&&w.some(E=>E.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new ji(g,T),r===!0&&(c.format=On,c.type=Qi)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let E=0;E<w.length;E++){const D=w[E];D.setSize&&D.setSize(g,T),N&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(y,g){if(p||y.toneMapping===Vn&&w.length===0)return!1;if(x=g,g!==null){const T=g.width,N=g.height;(a.width!==T||a.height!==N)&&this.setSize(T,N)}return M===!1&&y.setRenderTarget(a),h=y.toneMapping,y.toneMapping=Vn,!0},this.hasRenderPass=function(){return M},this.end=function(y){y.toneMapping=h,p=!0;const g=performance.now(),T=(g-b)/1e3;b=g;let N=a,E=o;for(let D=0;D<w.length;D++){const U=w[D];U.enabled!==!1&&(U.render(y,E,N,T),U.needsSwap!==!1&&(N=E,E=E===o?l:o))}if(_!==y.outputColorSpace||v!==y.toneMapping){_=y.outputColorSpace,v=y.toneMapping,f.defines={},ce.getTransfer(_)===me&&(f.defines.SRGB_TRANSFER="");const D=Tm[v];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=N.texture,y.setRenderTarget(x),y.render(d,m),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}const zu=new Fe,ku=new ji(1,1),Gu=new Eu(1),Hu=new mu,Vu=new yh,Wu=new bu,vc=[],Mc=[],Sc=new Float32Array(16),yc=new Float32Array(9),bc=new Float32Array(4);function rs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=vc[s];if(r===void 0&&(r=new Float32Array(s),vc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Le(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function De(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function jr(i,t){let e=Mc[t];e===void 0&&(e=new Int32Array(t),Mc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Rm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Cm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2fv(this.addr,t),De(e,t)}}function Pm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;i.uniform3fv(this.addr,t),De(e,t)}}function Lm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4fv(this.addr,t),De(e,t)}}function Dm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;bc.set(n),i.uniformMatrix2fv(this.addr,!1,bc),De(e,n)}}function Im(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;yc.set(n),i.uniformMatrix3fv(this.addr,!1,yc),De(e,n)}}function Nm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;Sc.set(n),i.uniformMatrix4fv(this.addr,!1,Sc),De(e,n)}}function Um(i,t){const e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Fm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2iv(this.addr,t),De(e,t)}}function Om(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3iv(this.addr,t),De(e,t)}}function Bm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4iv(this.addr,t),De(e,t)}}function zm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function km(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2uiv(this.addr,t),De(e,t)}}function Gm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3uiv(this.addr,t),De(e,t)}}function Hm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4uiv(this.addr,t),De(e,t)}}function ta(i){return i.version===0&&(i.compareFunction=hu,i.needsUpdate=!0),i}function Vm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ta(ku):r=zu,e.setTexture2D(t||r,s)}function Wm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Vu,s)}function Xm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ta(Gu):r=Wu,e.setTextureCube(t||r,s)}function qm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hu,s)}function Ym(i){switch(i){case 5126:return Rm;case 35664:return Cm;case 35665:return Pm;case 35666:return Lm;case 35674:return Dm;case 35675:return Im;case 35676:return Nm;case 5124:case 35670:return Um;case 35667:case 35671:return Fm;case 35668:case 35672:return Om;case 35669:case 35673:return Bm;case 5125:return zm;case 36294:return km;case 36295:return Gm;case 36296:return Hm;case 35678:case 36198:case 36298:case 36306:case 35682:return Vm;case 35679:case 36299:case 36307:return Wm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return qm}}function Km(i,t){i.uniform1fv(this.addr,t)}function Zm(i,t){const e=rs(t,this.size,2);i.uniform2fv(this.addr,e)}function Jm(i,t){const e=rs(t,this.size,3);i.uniform3fv(this.addr,e)}function $m(i,t){const e=rs(t,this.size,4);i.uniform4fv(this.addr,e)}function Qm(i,t){const e=rs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function jm(i,t){const e=rs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function tg(i,t){const e=rs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function eg(i,t){i.uniform1iv(this.addr,t)}function ng(i,t){i.uniform2iv(this.addr,t)}function ig(i,t){i.uniform3iv(this.addr,t)}function sg(i,t){i.uniform4iv(this.addr,t)}function rg(i,t){i.uniform1uiv(this.addr,t)}function ag(i,t){i.uniform2uiv(this.addr,t)}function og(i,t){i.uniform3uiv(this.addr,t)}function lg(i,t){i.uniform4uiv(this.addr,t)}function cg(i,t,e){const n=this.cache,s=t.length,r=jr(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ta(ku):a=zu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function ug(i,t,e){const n=this.cache,s=t.length,r=jr(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Vu,r[a])}function fg(i,t,e){const n=this.cache,s=t.length,r=jr(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ta(Gu):a=Wu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function hg(i,t,e){const n=this.cache,s=t.length,r=jr(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Hu,r[a])}function dg(i){switch(i){case 5126:return Km;case 35664:return Zm;case 35665:return Jm;case 35666:return $m;case 35674:return Qm;case 35675:return jm;case 35676:return tg;case 5124:case 35670:return eg;case 35667:case 35671:return ng;case 35668:case 35672:return ig;case 35669:case 35673:return sg;case 5125:return rg;case 36294:return ag;case 36295:return og;case 36296:return lg;case 35678:case 36198:case 36298:case 36306:case 35682:return cg;case 35679:case 36299:case 36307:return ug;case 35680:case 36300:case 36308:case 36293:return fg;case 36289:case 36303:case 36311:case 36292:return hg}}class pg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ym(e.type)}}class mg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=dg(e.type)}}class gg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Ia=/(\w+)(\])?(\[|\.)?/g;function Ec(i,t){i.seq.push(t),i.map[t.id]=t}function _g(i,t,e){const n=i.name,s=n.length;for(Ia.lastIndex=0;;){const r=Ia.exec(n),a=Ia.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ec(e,c===void 0?new pg(o,i,t):new mg(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new gg(o),Ec(e,f)),e=f}}}class Ur{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);_g(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function wc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const xg=37297;let vg=0;function Mg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Tc=new ne;function Sg(i){ce._getMatrix(Tc,ce.workingColorSpace,i);const t=`mat3( ${Tc.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case Vr:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ac(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Mg(i.getShaderSource(t),o)}else return r}function yg(i,t){const e=Sg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const bg={[Jc]:"Linear",[$c]:"Reinhard",[Qc]:"Cineon",[jc]:"ACESFilmic",[eu]:"AgX",[nu]:"Neutral",[tu]:"Custom"};function Eg(i,t){const e=bg[t];return e===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Er=new X;function wg(){ce.getLuminanceCoefficients(Er);const i=Er.x.toFixed(4),t=Er.y.toFixed(4),e=Er.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ss).join(`
`)}function Ag(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Rg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ss(i){return i!==""}function Rc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Cc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Cg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Do(i){return i.replace(Cg,Pg)}function Pg(i,t){const e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Do(e)}const Lg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pc(i){return i.replace(Lg,Dg)}function Dg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const Ig={[ws]:"SHADOWMAP_TYPE_PCF",[Ms]:"SHADOWMAP_TYPE_VSM"};function Ng(i){return Ig[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Ug={[Mi]:"ENVMAP_MODE_REFRACTION"};function Fg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ug[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Og={[Oo]:"ENVMAP_BLENDING_MULTIPLY",[Gf]:"ENVMAP_BLENDING_MIX",[Hf]:"ENVMAP_BLENDING_ADD"};function Bg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Og[i.combine]||"ENVMAP_BLENDING_NONE"}function zg(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Ng(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Fg(e),f=Bg(e),d=Tg(e),m=Ag(r),_=s.createProgram();let v,p,h=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ss).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ss).join(`
`),p.length>0&&(p+=`
`)):(v=[Lc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ss).join(`
`),p=[Lc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vn?"#define TONE_MAPPING":"",e.toneMapping!==Vn?se.tonemapping_pars_fragment:"",e.toneMapping!==Vn?Eg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,yg("linearToOutputTexel",e.outputColorSpace),wg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ss).join(`
`)),a=Do(a),a=Rc(a,e),a=Cc(a,e),o=Do(o),o=Rc(o,e),o=Cc(o,e),a=Pc(a),o=Pc(o),e.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===Rl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=h+v+a,w=h+p+o,M=wc(s,s.VERTEX_SHADER,x),b=wc(s,s.FRAGMENT_SHADER,w);s.attachShader(_,M),s.attachShader(_,b),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function y(E){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(_)||"",U=s.getShaderInfoLog(M)||"",C=s.getShaderInfoLog(b)||"",O=D.trim(),P=U.trim(),F=C.trim();let z=!0,Z=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,M,b);else{const I=Ac(s,M,"vertex"),K=Ac(s,b,"fragment");he("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+O+`
`+I+`
`+K)}else O!==""?ee("WebGLProgram: Program Info Log:",O):(P===""||F==="")&&(Z=!1);Z&&(E.diagnostics={runnable:z,programLog:O,vertexShader:{log:P,prefix:v},fragmentShader:{log:F,prefix:p}})}s.deleteShader(M),s.deleteShader(b),g=new Ur(s,_),T=Rg(s,_)}let g;this.getUniforms=function(){return g===void 0&&y(this),g};let T;this.getAttributes=function(){return T===void 0&&y(this),T};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(_,xg)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=b,this}let kg=0;class Gg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Hg(t),e.set(t,n)),n}}class Hg{constructor(t){this.id=kg++,this.code=t,this.usedTimes=0}}function Vg(i){return i===Si||i===zr||i===kr}function Wg(i,t,e,n,s,r){const a=new Zo,o=new Gg,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,T,N,E,D,U){const C=E.fog,O=D.geometry,P=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?E.environment:null,F=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,z=t.get(g.envMap||P,F),Z=d[g.type];let I=n.precision;g.precision!==null&&(I=n.getMaxPrecision(g.precision),I!==g.precision&&ee("WebGLProgram.getParameters:",g.precision,"not supported, using",I,"instead."));const K=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ut=K!==void 0?K.length:0;let ht=0;O.morphAttributes.position!==void 0&&(ht=1),O.morphAttributes.normal!==void 0&&(ht=2),O.morphAttributes.color!==void 0&&(ht=3);let St,et,at,At;if(Z){const Pt=An[Z];St=Pt.vertexShader,et=Pt.fragmentShader}else{St=g.vertexShader,et=g.fragmentShader;const Pt=o.getVertexShaderStage(g),$t=o.getFragmentShaderStage(g);o.update(g,Pt,$t),at=Pt.id,At=$t.id}const Q=i.getRenderTarget(),st=i.state.buffers.depth.getReversed(),J=D.isInstancedMesh===!0,gt=D.isBatchedMesh===!0,W=!!g.map,Y=!!g.matcap,pt=!!z,xt=pt&&z.isPMREMTexture===!0,wt=!!g.aoMap,ct=!!g.lightMap,Dt=!!g.bumpMap&&g.wireframe===!1,Mt=!!g.normalMap,Rt=!!g.displacementMap,Ct=!!g.emissiveMap,Zt=!!g.metalnessMap,Tt=!!g.roughnessMap,Lt=g.anisotropy>0,H=g.clearcoat>0,re=g.diffuseRoughness>0,Wt=g.dispersion>0,Kt=g.retroreflectivity>0,bt=g.iridescence>0,jt=g.sheen>0,Gt=g.transmission>0,qt=Lt&&!!g.anisotropyMap,L=H&&!!g.clearcoatMap,A=H&&!!g.clearcoatNormalMap,rt=H&&!!g.clearcoatRoughnessMap,vt=re&&!!g.diffuseRoughnessMap,j=bt&&!!g.iridescenceMap,ot=bt&&!!g.iridescenceThicknessMap,k=jt&&!!g.sheenColorMap,V=jt&&!!g.sheenRoughnessMap,G=!!g.specularMap,nt=!!g.specularColorMap,dt=!!g.specularIntensityMap,S=Gt&&!!g.transmissionMap,B=Gt&&!!g.thicknessMap,$=!!g.gradientMap,it=!!g.alphaMap,yt=g.alphaTest>0,Et=!!g.alphaHash,It=!!g.extensions;let mt=Vn;g.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(mt=i.toneMapping);const Ot=xt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Nt={shaderID:Z,shaderType:g.type,shaderName:g.name,vertexShader:St,fragmentShader:et,defines:g.defines,customVertexShaderID:at,customFragmentShaderID:At,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:I,batching:gt,batchingColor:gt&&D._colorsTexture!==null,instancing:J,instancingColor:J&&D.instanceColor!==null,instancingMorph:J&&D.morphTexture!==null,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:W,matcap:Y,envMap:pt,envMapMode:pt&&z.mapping,envMapPMREM:xt,envMapMaxLod:xt?Ot.length-1:null,envMapSize:xt?Ot[0].width:null,aoMap:wt,lightMap:ct,bumpMap:Dt,normalMap:Mt,displacementMap:Rt,emissiveMap:Ct,normalMapObjectSpace:Mt&&g.normalMapType===Xf,normalMapTangentSpace:Mt&&g.normalMapType===Gr,packedNormalMap:Mt&&g.normalMapType===Gr&&Vg(g.normalMap.format),metalnessMap:Zt,roughnessMap:Tt,anisotropy:Lt,anisotropyMap:qt,clearcoat:H,clearcoatMap:L,clearcoatNormalMap:A,clearcoatRoughnessMap:rt,diffuseRoughness:re,diffuseRoughnessMap:vt,dispersion:Wt,retroreflection:Kt,iridescence:bt,iridescenceMap:j,iridescenceThicknessMap:ot,sheen:jt,sheenColorMap:k,sheenRoughnessMap:V,specularMap:G,specularColorMap:nt,specularIntensityMap:dt,transmission:Gt,transmissionMap:S,thicknessMap:B,gradientMap:$,opaque:g.transparent===!1&&g.blending===Ts&&g.alphaToCoverage===!1,alphaMap:it,alphaTest:yt,alphaHash:Et,combine:g.combine,mapUv:W&&m(g.map.channel),aoMapUv:wt&&m(g.aoMap.channel),lightMapUv:ct&&m(g.lightMap.channel),bumpMapUv:Dt&&m(g.bumpMap.channel),normalMapUv:Mt&&m(g.normalMap.channel),displacementMapUv:Rt&&m(g.displacementMap.channel),emissiveMapUv:Ct&&m(g.emissiveMap.channel),metalnessMapUv:Zt&&m(g.metalnessMap.channel),roughnessMapUv:Tt&&m(g.roughnessMap.channel),anisotropyMapUv:qt&&m(g.anisotropyMap.channel),clearcoatMapUv:L&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:A&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:vt&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:j&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:k&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:V&&m(g.sheenRoughnessMap.channel),specularMapUv:G&&m(g.specularMap.channel),specularColorMapUv:nt&&m(g.specularColorMap.channel),specularIntensityMapUv:dt&&m(g.specularIntensityMap.channel),transmissionMapUv:S&&m(g.transmissionMap.channel),thicknessMapUv:B&&m(g.thicknessMap.channel),alphaMapUv:it&&m(g.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Mt||Lt),vertexNormals:!!O.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!O.attributes.uv&&(W||it),fog:!!C,useFog:g.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||O.attributes.normal===void 0&&Mt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:st,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:ht,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,decodeVideoTexture:W&&g.map.isVideoTexture===!0&&ce.getTransfer(g.map.colorSpace)===me,decodeVideoTextureEmissive:Ct&&g.emissiveMap.isVideoTexture===!0&&ce.getTransfer(g.emissiveMap.colorSpace)===me,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===mn,flipSided:g.side===Ye,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:It&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&g.extensions.multiDraw===!0||gt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function v(g){const T=[];if(g.shaderID?T.push(g.shaderID):(T.push(g.customVertexShaderID),T.push(g.customFragmentShaderID)),g.defines!==void 0)for(const N in g.defines)T.push(N),T.push(g.defines[N]);return g.isRawShaderMaterial===!1&&(p(T,g),h(T,g)),T.push(g.customProgramCacheKey),T.join()}function p(g,T){g.push(T.precision),g.push(T.outputColorSpace),g.push(T.envMapMode),g.push(T.envMapPMREM),g.push(T.envMapMaxLod),g.push(T.envMapSize),g.push(T.mapUv),g.push(T.alphaMapUv),g.push(T.lightMapUv),g.push(T.aoMapUv),g.push(T.bumpMapUv),g.push(T.normalMapUv),g.push(T.displacementMapUv),g.push(T.emissiveMapUv),g.push(T.metalnessMapUv),g.push(T.roughnessMapUv),g.push(T.anisotropyMapUv),g.push(T.clearcoatMapUv),g.push(T.clearcoatNormalMapUv),g.push(T.clearcoatRoughnessMapUv),g.push(T.diffuseRoughnessMapUv),g.push(T.iridescenceMapUv),g.push(T.iridescenceThicknessMapUv),g.push(T.sheenColorMapUv),g.push(T.sheenRoughnessMapUv),g.push(T.specularMapUv),g.push(T.specularColorMapUv),g.push(T.specularIntensityMapUv),g.push(T.transmissionMapUv),g.push(T.thicknessMapUv),g.push(T.combine),g.push(T.fogExp2),g.push(T.sizeAttenuation),g.push(T.morphTargetsCount),g.push(T.numSunLights),g.push(T.numDirLights),g.push(T.numPointLights),g.push(T.numSpotLights),g.push(T.numSpotLightMaps),g.push(T.numHemiLights),g.push(T.numRectAreaLights),g.push(T.numSunLightShadows),g.push(T.numDirLightShadows),g.push(T.numPointLightShadows),g.push(T.numSpotLightShadows),g.push(T.numSpotLightShadowsWithMaps),g.push(T.numLightProbeGrids),g.push(T.shadowMapType),g.push(T.toneMapping),g.push(T.numClippingPlanes),g.push(T.numClipIntersection),g.push(T.depthPacking)}function h(g,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function x(g){const T=d[g.type];let N;if(T){const E=An[T];N=sd.clone(E.uniforms)}else N=g.uniforms;return N}function w(g,T){let N=u.get(T);return N!==void 0?++N.usedTimes:(N=new zg(i,T,g,s),c.push(N),u.set(T,N)),N}function M(g){if(--g.usedTimes===0){const T=c.indexOf(g);c[T]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function b(g){o.remove(g)}function y(){o.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:x,acquireProgram:w,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:y}}function Xg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function qg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Dc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ic(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function o(d,m,_,v,p,h){let x=i[t];return x===void 0?(x={id:d.id,object:d,geometry:m,material:_,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:p,group:h},i[t]=x):(x.id=d.id,x.object=d,x.geometry=m,x.material=_,x.materialVariant=a(d),x.groupOrder=v,x.renderOrder=d.renderOrder,x.z=p,x.group=h),t++,x}function l(d,m,_,v,p,h,x){x.reversedDepth===!0&&(p=-p);const w=o(d,m,_,v,p,h);_.transmission>0?n.push(w):_.transparent===!0?s.push(w):e.push(w)}function c(d,m,_,v,p,h){const x=o(d,m,_,v,p,h);_.transmission>0?n.unshift(x):_.transparent===!0?s.unshift(x):e.unshift(x)}function u(d,m){e.length>1&&e.sort(d||qg),n.length>1&&n.sort(m||Dc),s.length>1&&s.sort(m||Dc)}function f(){for(let d=t,m=i.length;d<m;d++){const _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function Yg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Ic,i.set(n,[a])):s>=r.length?(a=new Ic,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Kg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new Jt};break;case"SpotLight":e={position:new X,direction:new X,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function Zg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Jg=0;function $g(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Qg(i){const t=new Kg,e=Zg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new de,a=new de;function o(c){let u=0,f=0,d=0,m=0,_=0,v=0,p=0,h=0,x=0,w=0,M=0,b=0,y=0,g=0,T=0,N=0;c.sort($g);for(let D=0,U=c.length;D<U;D++){const C=c[D],O=C.color,P=C.intensity,F=C.distance;let z=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Si?z=C.shadow.map.texture:z=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=O.r*P,f+=O.g*P,d+=O.b*P;else if(C.isSunLight){const Z=t.get(C);if(Z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const I=C.shadow,K=e.get(C);K.shadowIntensity=I.intensity,K.shadowBias=I.bias,K.shadowNormalBias=I.normalBias,K.shadowRadius=I.radius,K.shadowMapSize.copy(I.mapSize).multiply(I.getFrameExtents()),n.sunShadow[_]=K,n.sunShadowMap[_]=z;const ut=I.getViewportCount();for(let ht=0;ht<ut;ht++)n.sunShadowMatrix[v+ht]=I.getMatrix(ht),n.sunShadowCascade[v+ht]=I._cascadeData[ht];v+=ut,_++}n.sun[m]=Z,m++}else if(C.isDirectionalLight){const Z=t.get(C);if(Z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const I=C.shadow,K=e.get(C);K.shadowIntensity=I.intensity,K.shadowBias=I.bias,K.shadowNormalBias=I.normalBias,K.shadowRadius=I.radius,K.shadowMapSize=I.mapSize,n.directionalShadow[p]=K,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=C.shadow.matrix,b++}n.directional[p]=Z,p++}else if(C.isSpotLight){const Z=t.get(C);Z.position.setFromMatrixPosition(C.matrixWorld),Z.color.copy(O).multiplyScalar(P),Z.distance=F,Z.coneCos=Math.cos(C.angle),Z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Z.decay=C.decay,n.spot[x]=Z;const I=C.shadow;if(C.map&&(n.spotLightMap[T]=C.map,T++,I.updateMatrices(C),C.castShadow&&N++),n.spotLightMatrix[x]=I.matrix,C.castShadow){const K=e.get(C);K.shadowIntensity=I.intensity,K.shadowBias=I.bias,K.shadowNormalBias=I.normalBias,K.shadowRadius=I.radius,K.shadowMapSize=I.mapSize,n.spotShadow[x]=K,n.spotShadowMap[x]=z,g++}x++}else if(C.isRectAreaLight){const Z=t.get(C);Z.color.copy(O).multiplyScalar(P),Z.halfWidth.set(C.width*.5,0,0),Z.halfHeight.set(0,C.height*.5,0),n.rectArea[w]=Z,w++}else if(C.isPointLight){const Z=t.get(C);if(Z.color.copy(C.color).multiplyScalar(C.intensity),Z.distance=C.distance,Z.decay=C.decay,C.castShadow){const I=C.shadow,K=e.get(C);K.shadowIntensity=I.intensity,K.shadowBias=I.bias,K.shadowNormalBias=I.normalBias,K.shadowRadius=I.radius,K.shadowMapSize=I.mapSize,K.shadowCameraNear=I.camera.near,K.shadowCameraFar=I.camera.far,n.pointShadow[h]=K,n.pointShadowMap[h]=z,n.pointShadowMatrix[h]=C.shadow.matrix,y++}n.point[h]=Z,h++}else if(C.isHemisphereLight){const Z=t.get(C);Z.skyColor.copy(C.color).multiplyScalar(P),Z.groundColor.copy(C.groundColor).multiplyScalar(P),n.hemi[M]=Z,M++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=zt.LTC_FLOAT_1,n.rectAreaLTC2=zt.LTC_FLOAT_2):(n.rectAreaLTC1=zt.LTC_HALF_1,n.rectAreaLTC2=zt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;const E=n.hash;(E.sunLength!==m||E.directionalLength!==p||E.pointLength!==h||E.spotLength!==x||E.rectAreaLength!==w||E.hemiLength!==M||E.numSunShadows!==_||E.numDirectionalShadows!==b||E.numPointShadows!==y||E.numSpotShadows!==g||E.numSpotMaps!==T)&&(n.sun.length=m,n.directional.length=p,n.spot.length=x,n.rectArea.length=w,n.point.length=h,n.hemi.length=M,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+T-N,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=N,E.sunLength=m,E.directionalLength=p,E.pointLength=h,E.spotLength=x,E.rectAreaLength=w,E.hemiLength=M,E.numSunShadows=_,E.numDirectionalShadows=b,E.numPointShadows=y,E.numSpotShadows=g,E.numSpotMaps=T,n.version=Jg++)}function l(c,u){let f=0,d=0,m=0,_=0,v=0,p=0;const h=u.matrixWorldInverse;for(let x=0,w=c.length;x<w;x++){const M=c[x];if(M.isSunLight){const b=n.sun[f];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(h),f++}else if(M.isDirectionalLight){const b=n.directional[d];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(h),d++}else if(M.isSpotLight){const b=n.spot[_];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(h),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(h),_++}else if(M.isRectAreaLight){const b=n.rectArea[v];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(h),a.identity(),r.copy(M.matrixWorld),r.premultiply(h),a.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){const b=n.point[m];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(h),m++}else if(M.isHemisphereLight){const b=n.hemi[p];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(h),p++}}}return{setup:o,setupView:l,state:n}}function Nc(i){const t=new Qg(i),e=[],n=[],s=[];function r(f){u.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}const u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function jg(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Nc(i),t.set(s,[o])):r>=a.length?(o=new Nc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const t_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e_=`uniform sampler2D shadow_pass;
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
}`,n_=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],i_=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Uc=new de,_s=new X,Na=new X;function s_(i,t,e){let n=new Bs;const s=new Bt,r=new Bt,a=new Me,o=new ud,l=new fd,c={},u=e.maxTextureSize,f={[vi]:Ye,[Ye]:vi,[mn]:mn},d=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:t_,fragmentShader:e_}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const _=new we;_.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ue(_,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ws;let h=this.type;this.render=function(y,g,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;this.type===yf&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ws);const N=i.getRenderTarget(),E=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Ki),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const C=h!==this.type;C&&g.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(P=>P.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,P=y.length;O<P;O++){const F=y[O],z=F.shadow;if(z===void 0){ee("WebGLShadowMap:",F,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const Z=z.getFrameExtents();s.multiply(Z),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Z.x),s.x=r.x*Z.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Z.y),s.y=r.y*Z.y,z.mapSize.y=r.y));const I=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=I,z.map===null||C===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Ms){if(F.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new xn(s.x,s.y,{format:Si,type:Pn,minFilter:Ze,magFilter:Ze,generateMipmaps:!1}),z.map.texture.name=F.name+".shadowMap",z.map.depthTexture=new ji(s.x,s.y,nn),z.map.depthTexture.name=F.name+".shadowMapDepth",z.map.depthTexture.format=qn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ee,z.map.depthTexture.magFilter=Ee}else F.isPointLight?(z.map=new ul(s.x),z.map.depthTexture=new Eu(s.x,Cn)):(z.map=new xn(s.x,s.y),z.map.depthTexture=new ji(s.x,s.y,Cn)),z.map.depthTexture.name=F.name+".shadowMap",z.map.depthTexture.format=qn,this.type===ws?(z.map.depthTexture.compareFunction=I?fu:uu,z.map.depthTexture.minFilter=Ze,z.map.depthTexture.magFilter=Ze):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ee,z.map.depthTexture.magFilter=Ee);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);const K=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();F.isPointLight!==!0&&z.updateMatrices(F,T);const ut=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:T.layers;for(let ht=0;ht<K;ht++){const St=z.getCamera(ht);if(F.isPointLight){const et=z.camera,at=z.matrix,At=F.distance||et.far;At!==et.far&&(et.far=At,et.updateProjectionMatrix()),_s.setFromMatrixPosition(F.matrixWorld),et.position.copy(_s),Na.copy(et.position),Na.add(n_[ht]),et.up.copy(i_[ht]),et.lookAt(Na),et.updateMatrixWorld(),at.makeTranslation(-_s.x,-_s.y,-_s.z),Uc.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Uc,et.coordinateSystem,et.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,ht),i.clear();else{ht===0&&(i.setRenderTarget(z.map),i.clear());const et=z.getViewport(ht);a.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),U.viewport(a)}n=z.getFrustum(ht),M(g,T,St,F,ut,this.type)}z.isPointLightShadow!==!0&&this.type===Ms&&x(z,T),z.needsUpdate=!1}h=this.type,p.needsUpdate=!1,i.setRenderTarget(N,E,D)};function x(y,g){const T=t.update(v);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,m.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),y.mapPass===null?y.mapPass=new xn(s.x,s.y,{format:Si,type:Pn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(g,null,T,d,v,null),m.uniforms.shadow_pass.value=y.mapPass.texture,m.uniforms.resolution.value.set(y.map.width,y.map.height),m.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(g,null,T,m,v,null)}function w(y,g,T,N){let E=null;const D=T.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(D!==void 0)E=D;else if(E=T.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const U=E.uuid,C=g.uuid;let O=c[U];O===void 0&&(O={},c[U]=O);let P=O[C];P===void 0&&(P=E.clone(),O[C]=P,g.addEventListener("dispose",b)),E=P}if(E.visible=g.visible,E.wireframe=g.wireframe,N===Ms?E.side=g.shadowSide!==null?g.shadowSide:g.side:E.side=g.shadowSide!==null?g.shadowSide:f[g.side],E.alphaMap=g.alphaMap,E.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,E.map=g.map,E.clipShadows=g.clipShadows,E.clippingPlanes=g.clippingPlanes,E.clipIntersection=g.clipIntersection,E.displacementMap=g.displacementMap,E.displacementScale=g.displacementScale,E.displacementBias=g.displacementBias,E.wireframeLinewidth=g.wireframeLinewidth,E.linewidth=g.linewidth,T.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const U=i.properties.get(E);U.light=T}return E}function M(y,g,T,N,E,D){if(y.visible===!1)return;if(y.layers.test(E)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&D===Ms)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,y.matrixWorld);const O=t.update(y),P=y.material;if(Array.isArray(P)){const F=O.groups;for(let z=0,Z=F.length;z<Z;z++){const I=F[z],K=P[I.materialIndex];if(K&&K.visible){const ut=w(y,K,N,D);y.onBeforeShadow(i,y,g,T,O,ut,I),i.renderBufferDirect(T,null,O,ut,y,I),y.onAfterShadow(i,y,g,T,O,ut,I)}}}else if(P.visible){const F=w(y,P,N,D);y.onBeforeShadow(i,y,g,T,O,F,null),i.renderBufferDirect(T,null,O,F,y,null),y.onAfterShadow(i,y,g,T,O,F,null)}}const C=y.children;for(let O=0,P=C.length;O<P;O++)M(C[O],g,T,N,E,D)}function b(y){y.target.removeEventListener("dispose",b);for(const T in c){const N=c[T],E=y.target.uuid;E in N&&(N[E].dispose(),delete N[E])}}}function r_(i,t){function e(){let S=!1;const B=new Me;let $=null;const it=new Me(0,0,0,0);return{setMask:function(yt){$!==yt&&!S&&(i.colorMask(yt,yt,yt,yt),$=yt)},setLocked:function(yt){S=yt},setClear:function(yt,Et,It,mt,Ot){Ot===!0&&(yt*=mt,Et*=mt,It*=mt),B.set(yt,Et,It,mt),it.equals(B)===!1&&(i.clearColor(yt,Et,It,mt),it.copy(B))},reset:function(){S=!1,$=null,it.set(-1,0,0,0)}}}function n(){let S=!1,B=!1,$=null,it=null,yt=null;return{setReversed:function(Et){if(B!==Et){const It=t.get("EXT_clip_control");Et?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),B=Et;const mt=yt;yt=null,this.setClear(mt)}},getReversed:function(){return B},setTest:function(Et){Et?st(i.DEPTH_TEST):J(i.DEPTH_TEST)},setMask:function(Et){$!==Et&&!S&&(i.depthMask(Et),$=Et)},setFunc:function(Et){if(B&&(Et=eh[Et]),it!==Et){switch(Et){case Wa:i.depthFunc(i.NEVER);break;case Xa:i.depthFunc(i.ALWAYS);break;case qa:i.depthFunc(i.LESS);break;case Ds:i.depthFunc(i.LEQUAL);break;case Ya:i.depthFunc(i.EQUAL);break;case Ka:i.depthFunc(i.GEQUAL);break;case Za:i.depthFunc(i.GREATER);break;case Ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=Et}},setLocked:function(Et){S=Et},setClear:function(Et){yt!==Et&&(yt=Et,B&&(Et=1-Et),i.clearDepth(Et))},reset:function(){S=!1,$=null,it=null,yt=null,B=!1}}}function s(){let S=!1,B=null,$=null,it=null,yt=null,Et=null,It=null,mt=null,Ot=null;return{setTest:function(Nt){S||(Nt?st(i.STENCIL_TEST):J(i.STENCIL_TEST))},setMask:function(Nt){B!==Nt&&!S&&(i.stencilMask(Nt),B=Nt)},setFunc:function(Nt,Pt,$t){($!==Nt||it!==Pt||yt!==$t)&&(i.stencilFunc(Nt,Pt,$t),$=Nt,it=Pt,yt=$t)},setOp:function(Nt,Pt,$t){(Et!==Nt||It!==Pt||mt!==$t)&&(i.stencilOp(Nt,Pt,$t),Et=Nt,It=Pt,mt=$t)},setLocked:function(Nt){S=Nt},setClear:function(Nt){Ot!==Nt&&(i.clearStencil(Nt),Ot=Nt)},reset:function(){S=!1,B=null,$=null,it=null,yt=null,Et=null,It=null,mt=null,Ot=null}}}const r=new e,a=new n,o=new s;let l={};const c=new WeakMap;let u={},f={},d={},m=new WeakMap,_=[],v=null,p=!1,h=null,x=null,w=null,M=null,b=null,y=null,g=null,T=new Jt(0,0,0),N=0,E=!1,D=null,U=null,C=null,O=null,P=null;const F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,Z=0;const I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(I)[1]),z=Z>=1):I.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),z=Z>=2);let K=null,ut={};const ht=i.getParameter(i.SCISSOR_BOX),St=i.getParameter(i.VIEWPORT),et=new Me().fromArray(ht),at=new Me().fromArray(St);function At(S,B,$,it){const yt=new Uint8Array(4),Et=i.createTexture();i.bindTexture(S,Et),i.texParameteri(S,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(S,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<$;It++)S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY?i.texImage3D(B,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(B+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return Et}const Q={};Q[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(i.DEPTH_TEST),a.setFunc(Ds),Mt(!1),Rt(El),st(i.CULL_FACE),ct(Ki);function st(S){u[S]!==!0&&(i.enable(S),u[S]=!0)}function J(S){u[S]!==!1&&(i.disable(S),u[S]=!1)}function gt(S,B){return S===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===B&&d[i.READ_FRAMEBUFFER]===B?!1:(i.bindFramebuffer(i.FRAMEBUFFER,B),d[i.DRAW_FRAMEBUFFER]=B,d[i.READ_FRAMEBUFFER]=B,!0):d[S]===B?!1:(i.bindFramebuffer(S,B),d[S]=B,!0)}function W(S){return S===i.FRAMEBUFFER&&(S=i.DRAW_FRAMEBUFFER),d[S]||null}function Y(S,B){let $=_,it=!1;if(S){$=m.get(B),$===void 0&&($=[],m.set(B,$));const yt=S.textures;if($.length!==yt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let Et=0,It=yt.length;Et<It;Et++)$[Et]=i.COLOR_ATTACHMENT0+Et;$.length=yt.length,it=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,it=!0);it&&i.drawBuffers($)}function pt(S){return v!==S?(i.useProgram(S),v=S,!0):!1}const xt={[Xi]:i.FUNC_ADD,[Ef]:i.FUNC_SUBTRACT,[wf]:i.FUNC_REVERSE_SUBTRACT};xt[Tf]=i.MIN,xt[Af]=i.MAX;const wt={[Rf]:i.ZERO,[Cf]:i.ONE,[Pf]:i.SRC_COLOR,[Kc]:i.SRC_ALPHA,[Ff]:i.SRC_ALPHA_SATURATE,[Nf]:i.DST_COLOR,[Df]:i.DST_ALPHA,[Lf]:i.ONE_MINUS_SRC_COLOR,[Zc]:i.ONE_MINUS_SRC_ALPHA,[Uf]:i.ONE_MINUS_DST_COLOR,[If]:i.ONE_MINUS_DST_ALPHA,[Of]:i.CONSTANT_COLOR,[Bf]:i.ONE_MINUS_CONSTANT_COLOR,[zf]:i.CONSTANT_ALPHA,[kf]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(S,B,$,it,yt,Et,It,mt,Ot,Nt){if(S===Ki){p===!0&&(J(i.BLEND),p=!1);return}if(p===!1&&(st(i.BLEND),p=!0),S!==bf){if(S!==h||Nt!==E){if((x!==Xi||b!==Xi)&&(i.blendEquation(i.FUNC_ADD),x=Xi,b=Xi),Nt)switch(S){case Ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ls:i.blendFunc(i.ONE,i.ONE);break;case wl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:he("WebGLState: Invalid blending: ",S);break}else switch(S){case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wl:he("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tl:he("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:he("WebGLState: Invalid blending: ",S);break}w=null,M=null,y=null,g=null,T.set(0,0,0),N=0,h=S,E=Nt}return}yt=yt||B,Et=Et||$,It=It||it,(B!==x||yt!==b)&&(i.blendEquationSeparate(xt[B],xt[yt]),x=B,b=yt),($!==w||it!==M||Et!==y||It!==g)&&(i.blendFuncSeparate(wt[$],wt[it],wt[Et],wt[It]),w=$,M=it,y=Et,g=It),(mt.equals(T)===!1||Ot!==N)&&(i.blendColor(mt.r,mt.g,mt.b,Ot),T.copy(mt),N=Ot),h=S,E=!1}function Dt(S,B){S.side===mn?J(i.CULL_FACE):st(i.CULL_FACE);let $=S.side===Ye;B&&($=!$),Mt($),S.blending===Ts&&S.transparent===!1?ct(Ki):ct(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),a.setFunc(S.depthFunc),a.setTest(S.depthTest),a.setMask(S.depthWrite),r.setMask(S.colorWrite);const it=S.stencilWrite;o.setTest(it),it&&(o.setMask(S.stencilWriteMask),o.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),o.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),Zt(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):J(i.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(S){D!==S&&(S?i.frontFace(i.CW):i.frontFace(i.CCW),D=S)}function Rt(S){S!==Mf?(st(i.CULL_FACE),S!==U&&(S===El?i.cullFace(i.BACK):S===Sf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):J(i.CULL_FACE),U=S}function Ct(S){S!==C&&(z&&i.lineWidth(S),C=S)}function Zt(S,B,$){S?(st(i.POLYGON_OFFSET_FILL),(O!==B||P!==$)&&(O=B,P=$,a.getReversed()&&(B=-B,$=-$),i.polygonOffset(B,$))):J(i.POLYGON_OFFSET_FILL)}function Tt(S){S?st(i.SCISSOR_TEST):J(i.SCISSOR_TEST)}function Lt(S){S===void 0&&(S=i.TEXTURE0+F-1),K!==S&&(i.activeTexture(S),K=S)}function H(S,B,$){$===void 0&&(K===null?$=i.TEXTURE0+F-1:$=K);let it=ut[$];it===void 0&&(it={type:void 0,texture:void 0},ut[$]=it),(it.type!==S||it.texture!==B)&&(K!==$&&(i.activeTexture($),K=$),i.bindTexture(S,B||Q[S]),it.type=S,it.texture=B)}function re(){const S=ut[K];S!==void 0&&S.type!==void 0&&(i.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)}function Wt(){try{i.compressedTexImage2D(...arguments)}catch(S){he("WebGLState:",S)}}function Kt(){try{i.compressedTexImage3D(...arguments)}catch(S){he("WebGLState:",S)}}function bt(){try{i.texSubImage2D(...arguments)}catch(S){he("WebGLState:",S)}}function jt(){try{i.texSubImage3D(...arguments)}catch(S){he("WebGLState:",S)}}function Gt(){try{i.compressedTexSubImage2D(...arguments)}catch(S){he("WebGLState:",S)}}function qt(){try{i.compressedTexSubImage3D(...arguments)}catch(S){he("WebGLState:",S)}}function L(){try{i.texStorage2D(...arguments)}catch(S){he("WebGLState:",S)}}function A(){try{i.texStorage3D(...arguments)}catch(S){he("WebGLState:",S)}}function rt(){try{i.texImage2D(...arguments)}catch(S){he("WebGLState:",S)}}function vt(){try{i.texImage3D(...arguments)}catch(S){he("WebGLState:",S)}}function j(S){return f[S]!==void 0?f[S]:i.getParameter(S)}function ot(S,B){f[S]!==B&&(i.pixelStorei(S,B),f[S]=B)}function k(S){et.equals(S)===!1&&(i.scissor(S.x,S.y,S.z,S.w),et.copy(S))}function V(S){at.equals(S)===!1&&(i.viewport(S.x,S.y,S.z,S.w),at.copy(S))}function G(S,B){let $=c.get(B);$===void 0&&($=new WeakMap,c.set(B,$));let it=$.get(S);it===void 0&&(it=i.getUniformBlockIndex(B,S.name),i.uniformBlockBinding(B,it,it),$.set(S,it))}function nt(S,B,$){const yt=c.get(B).get(S);l[yt]!==$&&(i.bindBufferBase(i.UNIFORM_BUFFER,yt,$),l[yt]=$)}function dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},K=null,ut={},d={},l={},m=new WeakMap,_=[],v=null,p=!1,h=null,x=null,w=null,M=null,b=null,y=null,g=null,T=new Jt(0,0,0),N=0,E=!1,D=null,U=null,C=null,O=null,P=null,et.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:J,bindFramebuffer:gt,getBoundFramebuffer:W,drawBuffers:Y,useProgram:pt,setBlending:ct,setMaterial:Dt,setFlipSided:Mt,setCullFace:Rt,setLineWidth:Ct,setPolygonOffset:Zt,setScissorTest:Tt,activeTexture:Lt,bindTexture:H,unbindTexture:re,compressedTexImage2D:Wt,compressedTexImage3D:Kt,texImage2D:rt,texImage3D:vt,pixelStorei:ot,getParameter:j,updateUBOMapping:G,uniformBlockBinding:nt,texStorage2D:L,texStorage3D:A,texSubImage2D:bt,texSubImage3D:jt,compressedTexSubImage2D:Gt,compressedTexSubImage3D:qt,scissor:k,viewport:V,reset:dt}}function a_(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,u=new WeakMap,f=new Set;let d;const m=new WeakMap,_=new Set,v=new FinalizationRegistry(L=>_.delete(L));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(L,A){return p?new OffscreenCanvas(L,A):Us("canvas")}function x(L,A,rt){let vt=1;const j=qt(L);if((j.width>rt||j.height>rt)&&(vt=rt/Math.max(j.width,j.height)),vt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const ot=Math.floor(vt*j.width),k=Math.floor(vt*j.height);d===void 0&&(d=h(ot,k));const V=A?h(ot,k):d;return V.width=ot,V.height=k,V.getContext("2d").drawImage(L,0,0,ot,k),ee("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ot+"x"+k+")."),V}else return"data"in L&&ee("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),L;return L}function w(L){return L.type===nn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function M(L){i.generateMipmap(L)}function b(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(L,A,rt,vt,j,ot=!1){if(L!==null){if(i[L]!==void 0)return i[L];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let k;vt&&(k=t.get("EXT_texture_norm16"),k||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let V=A;if(A===i.RED&&(rt===i.FLOAT&&(V=i.R32F),rt===i.HALF_FLOAT&&(V=i.R16F),rt===i.UNSIGNED_BYTE&&(V=i.R8),rt===i.UNSIGNED_SHORT&&k&&(V=k.R16_EXT),rt===i.SHORT&&k&&(V=k.R16_SNORM_EXT)),A===i.RED_INTEGER&&(rt===i.UNSIGNED_BYTE&&(V=i.R8UI),rt===i.UNSIGNED_SHORT&&(V=i.R16UI),rt===i.UNSIGNED_INT&&(V=i.R32UI),rt===i.BYTE&&(V=i.R8I),rt===i.SHORT&&(V=i.R16I),rt===i.INT&&(V=i.R32I)),A===i.RG&&(rt===i.FLOAT&&(V=i.RG32F),rt===i.HALF_FLOAT&&(V=i.RG16F),rt===i.UNSIGNED_BYTE&&(V=i.RG8),rt===i.UNSIGNED_SHORT&&k&&(V=k.RG16_EXT),rt===i.SHORT&&k&&(V=k.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(rt===i.UNSIGNED_BYTE&&(V=i.RG8UI),rt===i.UNSIGNED_SHORT&&(V=i.RG16UI),rt===i.UNSIGNED_INT&&(V=i.RG32UI),rt===i.BYTE&&(V=i.RG8I),rt===i.SHORT&&(V=i.RG16I),rt===i.INT&&(V=i.RG32I)),A===i.RGB_INTEGER&&(rt===i.UNSIGNED_BYTE&&(V=i.RGB8UI),rt===i.UNSIGNED_SHORT&&(V=i.RGB16UI),rt===i.UNSIGNED_INT&&(V=i.RGB32UI),rt===i.BYTE&&(V=i.RGB8I),rt===i.SHORT&&(V=i.RGB16I),rt===i.INT&&(V=i.RGB32I)),A===i.RGBA_INTEGER&&(rt===i.UNSIGNED_BYTE&&(V=i.RGBA8UI),rt===i.UNSIGNED_SHORT&&(V=i.RGBA16UI),rt===i.UNSIGNED_INT&&(V=i.RGBA32UI),rt===i.BYTE&&(V=i.RGBA8I),rt===i.SHORT&&(V=i.RGBA16I),rt===i.INT&&(V=i.RGBA32I)),A===i.RGB&&(rt===i.UNSIGNED_SHORT&&k&&(V=k.RGB16_EXT),rt===i.SHORT&&k&&(V=k.RGB16_SNORM_EXT),rt===i.UNSIGNED_INT_5_9_9_9_REV&&(V=i.RGB9_E5),rt===i.UNSIGNED_INT_10F_11F_11F_REV&&(V=i.R11F_G11F_B10F)),A===i.RGBA){const G=ot?Vr:ce.getTransfer(j);rt===i.FLOAT&&(V=i.RGBA32F),rt===i.HALF_FLOAT&&(V=i.RGBA16F),rt===i.UNSIGNED_BYTE&&(V=G===me?i.SRGB8_ALPHA8:i.RGBA8),rt===i.UNSIGNED_SHORT&&k&&(V=k.RGBA16_EXT),rt===i.SHORT&&k&&(V=k.RGBA16_SNORM_EXT),rt===i.UNSIGNED_SHORT_4_4_4_4&&(V=i.RGBA4),rt===i.UNSIGNED_SHORT_5_5_5_1&&(V=i.RGB5_A1)}return(V===i.R16F||V===i.R32F||V===i.RG16F||V===i.RG32F||V===i.RGBA16F||V===i.RGBA32F)&&t.get("EXT_color_buffer_float"),V}function g(L,A){let rt;return L?A===null||A===Cn||A===Qi?rt=i.DEPTH24_STENCIL8:A===nn?rt=i.DEPTH32F_STENCIL8:A===Is&&(rt=i.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Cn||A===Qi?rt=i.DEPTH_COMPONENT24:A===nn?rt=i.DEPTH_COMPONENT32F:A===Is&&(rt=i.DEPTH_COMPONENT16),rt}function T(L,A){return w(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ee&&L.minFilter!==Ze?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function N(L){const A=new WeakRef(L);n.get(L).__ref=A,_.add(A),v.register(L,A,A)}function E(L){const A=n.get(L).__ref;A!==void 0&&(_.delete(A),v.unregister(A))}function D(L){C(L.target)}function U(L){O(L.target)}function C(L){L.removeEventListener("dispose",D),E(L),F(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&f.delete(L)}function O(L){L.removeEventListener("dispose",U),E(L),Z(L)}function P(){for(const L of _){const A=L.deref();A!==void 0&&(A.isRenderTarget===!0?O(A):C(A))}_.clear(),f.clear()}function F(L){const A=n.get(L);if(A.__webglInit===void 0)return;const rt=L.source,vt=m.get(rt);if(vt){const j=vt[A.__cacheKey];j.usedTimes--,j.usedTimes===0&&z(L),Object.keys(vt).length===0&&m.delete(rt)}n.remove(L)}function z(L){const A=n.get(L);i.deleteTexture(A.__webglTexture);const rt=L.source,vt=m.get(rt);delete vt[A.__cacheKey],a.memory.textures--}function Z(L){const A=n.get(L);A.__depthDisposeCallback&&A.__depthDisposeCallback();const rt=L.depthTexture;if(rt&&rt.renderTarget===L&&C(rt),L.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(A.__webglFramebuffer[j]))for(let ot=0;ot<A.__webglFramebuffer[j].length;ot++)i.deleteFramebuffer(A.__webglFramebuffer[j][ot]);else i.deleteFramebuffer(A.__webglFramebuffer[j]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[j])}else{if(Array.isArray(A.__webglFramebuffer))for(let j=0;j<A.__webglFramebuffer.length;j++)i.deleteFramebuffer(A.__webglFramebuffer[j]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let j=0;j<A.__webglColorRenderbuffer.length;j++)A.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[j]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const vt=L.textures;for(let j=0,ot=vt.length;j<ot;j++){const k=n.get(vt[j]);k.__webglTexture&&(i.deleteTexture(k.__webglTexture),a.memory.textures--),n.remove(vt[j])}n.remove(L)}let I=0;function K(){I=0}function ut(){return I}function ht(L){I=L}function St(){const L=I;return L>=s.maxTextures&&ee("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),I+=1,L}function et(L){const A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.mipmapsAutoUpdate),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function at(L,A){const rt=n.get(L);if(L.isVideoTexture&&jt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&rt.__version!==L.version){const vt=L.image;if(vt===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(rt,L,A);return}}else L.isExternalTexture&&(rt.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture,i.TEXTURE0+A)}function At(L,A){const rt=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&rt.__version!==L.version){ct(rt,L,A);return}else L.isExternalTexture&&(rt.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,rt.__webglTexture,i.TEXTURE0+A)}function Q(L,A){const rt=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&rt.__version!==L.version){ct(rt,L,A);return}e.bindTexture(i.TEXTURE_3D,rt.__webglTexture,i.TEXTURE0+A)}function st(L,A){const rt=n.get(L);if(L.version>0&&rt.__version!==L.version){Dt(rt,L,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture,i.TEXTURE0+A)}const J={[$a]:i.REPEAT,[kn]:i.CLAMP_TO_EDGE,[Qa]:i.MIRRORED_REPEAT},gt={[Ee]:i.NEAREST,[ia]:i.NEAREST_MIPMAP_NEAREST,[Al]:i.NEAREST_MIPMAP_LINEAR,[Ze]:i.LINEAR,[Vf]:i.LINEAR_MIPMAP_NEAREST,[$i]:i.LINEAR_MIPMAP_LINEAR},W={[Yf]:i.NEVER,[hu]:i.ALWAYS,[Kf]:i.LESS,[uu]:i.LEQUAL,[Zf]:i.EQUAL,[fu]:i.GEQUAL,[Jf]:i.GREATER,[$f]:i.NOTEQUAL};function Y(L,A){let rt=A.magFilter,vt=A.minFilter;if(A.type===nn&&A.format!==qn&&A.format!==On&&t.has("OES_texture_float_linear")===!1&&((rt!==Ee||vt!==Ee&&vt!==ia)&&_n("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),rt=Ee,vt=vt!==Ee&&vt!==Ze&&A.mipmaps.length>0?ia:Ee),i.texParameteri(L,i.TEXTURE_WRAP_S,J[A.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,J[A.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,J[A.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,gt[rt]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,gt[vt]),A.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,W[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ee||A.minFilter!==Al&&A.minFilter!==$i||A.type===nn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function pt(L,A){let rt=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",D),N(A));const vt=A.source;let j=m.get(vt);j===void 0&&(j={},m.set(vt,j));const ot=et(A);if(ot!==L.__cacheKey){j[ot]===void 0&&(j[ot]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,rt=!0),j[ot].usedTimes++;const k=j[L.__cacheKey];k!==void 0&&(j[L.__cacheKey].usedTimes--,k.usedTimes===0&&z(A)),L.__cacheKey=ot,L.__webglTexture=j[ot].texture}return rt}function xt(L,A,rt){return Math.floor(Math.floor(L/rt)/A)}function wt(L,A,rt,vt){const ot=L.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,rt,vt,A.data);else{ot.sort((dt,S)=>dt.start-S.start);let k=0;for(let dt=1;dt<ot.length;dt++){const S=ot[k],B=ot[dt],$=S.start+S.count,it=xt(B.start,A.width,4),yt=xt(S.start,A.width,4);B.start<=$+1&&it===yt&&xt(B.start+B.count-1,A.width,4)===it?S.count=Math.max(S.count,B.start+B.count-S.start):(++k,ot[k]=B)}ot.length=k+1;const V=e.getParameter(i.UNPACK_ROW_LENGTH),G=e.getParameter(i.UNPACK_SKIP_PIXELS),nt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let dt=0,S=ot.length;dt<S;dt++){const B=ot[dt],$=Math.floor(B.start/4),it=Math.ceil(B.count/4),yt=$%A.width,Et=Math.floor($/A.width),It=it,mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et),e.texSubImage2D(i.TEXTURE_2D,0,yt,Et,It,mt,rt,vt,A.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,V),e.pixelStorei(i.UNPACK_SKIP_PIXELS,G),e.pixelStorei(i.UNPACK_SKIP_ROWS,nt)}}function ct(L,A,rt){let vt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(vt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(vt=i.TEXTURE_3D);const j=pt(L,A),ot=A.source;e.bindTexture(vt,L.__webglTexture,i.TEXTURE0+rt);const k=n.get(ot);if(ot.version!==k.__version||j===!0){if(e.activeTexture(i.TEXTURE0+rt),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const mt=ce.getPrimaries(ce.workingColorSpace),Ot=A.colorSpace===ni?null:ce.getPrimaries(A.colorSpace),Nt=A.colorSpace===ni||mt===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let G=x(A.image,!1,s.maxTextureSize);G=Gt(A,G);const nt=r.convert(A.format,A.colorSpace),dt=r.convert(A.type);let S=y(A.internalFormat,nt,dt,A.normalized,A.colorSpace,A.isVideoTexture);Y(vt,A);let B;const $=A.mipmaps,it=A.isVideoTexture!==!0,yt=k.__version===void 0||j===!0,Et=ot.dataReady,It=T(A,G);if(A.isDepthTexture)S=g(A.format===On,A.type),yt&&(it?e.texStorage2D(i.TEXTURE_2D,1,S,G.width,G.height):e.texImage2D(i.TEXTURE_2D,0,S,G.width,G.height,0,nt,dt,null));else if(A.isDataTexture)if($.length>0){it&&yt&&e.texStorage2D(i.TEXTURE_2D,It,S,$[0].width,$[0].height);for(let mt=0,Ot=$.length;mt<Ot;mt++)B=$[mt],it?Et&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,B.width,B.height,nt,dt,B.data):e.texImage2D(i.TEXTURE_2D,mt,S,B.width,B.height,0,nt,dt,B.data);A.generateMipmaps=!1}else it?(yt&&e.texStorage2D(i.TEXTURE_2D,It,S,G.width,G.height),Et&&wt(A,G,nt,dt)):e.texImage2D(i.TEXTURE_2D,0,S,G.width,G.height,0,nt,dt,G.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){it&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,S,$[0].width,$[0].height,G.depth);for(let mt=0,Ot=$.length;mt<Ot;mt++)if(B=$[mt],A.format!==Rn)if(nt!==null)if(it){if(Et)if(A.layerUpdates.size>0){const Nt=pc(B.width,B.height,A.format,A.type);for(const Pt of A.layerUpdates){const $t=B.data.subarray(Pt*Nt/B.data.BYTES_PER_ELEMENT,(Pt+1)*Nt/B.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,Pt,B.width,B.height,1,nt,$t)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,B.width,B.height,G.depth,nt,B.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,S,B.width,B.height,G.depth,0,B.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?Et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,B.width,B.height,G.depth,nt,dt,B.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,S,B.width,B.height,G.depth,0,nt,dt,B.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{it&&yt&&e.texStorage2D(i.TEXTURE_2D,It,S,$[0].width,$[0].height);for(let mt=0,Ot=$.length;mt<Ot;mt++)B=$[mt],A.format!==Rn?nt!==null?it?Et&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,B.width,B.height,nt,B.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,S,B.width,B.height,0,B.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?Et&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,B.width,B.height,nt,dt,B.data):e.texImage2D(i.TEXTURE_2D,mt,S,B.width,B.height,0,nt,dt,B.data)}else if(A.isDataArrayTexture)if(it){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,S,G.width,G.height,G.depth),Et)if(A.layerUpdates.size>0){const mt=pc(G.width,G.height,A.format,A.type);for(const Ot of A.layerUpdates){const Nt=G.data.subarray(Ot*mt/G.data.BYTES_PER_ELEMENT,(Ot+1)*mt/G.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ot,G.width,G.height,1,nt,dt,Nt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,G.width,G.height,G.depth,nt,dt,G.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,S,G.width,G.height,G.depth,0,nt,dt,G.data);else if(A.isData3DTexture)it?(yt&&e.texStorage3D(i.TEXTURE_3D,It,S,G.width,G.height,G.depth),Et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,G.width,G.height,G.depth,nt,dt,G.data)):e.texImage3D(i.TEXTURE_3D,0,S,G.width,G.height,G.depth,0,nt,dt,G.data);else if(A.isFramebufferTexture){if(yt)if(it)e.texStorage2D(i.TEXTURE_2D,It,S,G.width,G.height);else{let mt=G.width,Ot=G.height;for(let Nt=0;Nt<It;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,S,mt,Ot,0,nt,dt,null),mt>>=1,Ot>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const mt=i.canvas;if(mt.getAttribute("content")!=="drawable"&&mt.setAttribute("content","drawable"),G.hasAttribute("drawable")||G.setAttribute("drawable",""),G.parentNode!==mt){mt.appendChild(G),f.add(A),mt.onpaint=$t=>{const Yt=$t.changedElements;for(const Se of f)Yt.includes(Se.image)&&(Se.needsUpdate=!0)},mt.requestPaint();return}let Ot;try{Ot=mt.getElementImageDefaultSize(G)}catch($t){if($t.name!=="InvalidStateError")throw $t;mt.requestPaint();return}const Nt=Math.ceil(Ot.width),Pt=Math.ceil(Ot.height);if(Nt===0||Pt===0)return;(yt||L.__width!==Nt||L.__height!==Pt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Nt,Pt,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=Nt,L.__height=Pt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,G,{width:Nt,height:Pt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if($.length>0){if(it&&yt){const mt=qt($[0]);e.texStorage2D(i.TEXTURE_2D,It,S,mt.width,mt.height)}for(let mt=0,Ot=$.length;mt<Ot;mt++)B=$[mt],it?Et&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,nt,dt,B):e.texImage2D(i.TEXTURE_2D,mt,S,nt,dt,B);A.generateMipmaps=!1}else if(it){if(yt){const mt=qt(G);e.texStorage2D(i.TEXTURE_2D,It,S,mt.width,mt.height)}Et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,nt,dt,G)}else e.texImage2D(i.TEXTURE_2D,0,S,nt,dt,G);w(A)&&A.mipmapsAutoUpdate===!0&&M(vt),k.__version=ot.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Dt(L,A,rt){if(A.image.length!==6)return;const vt=pt(L,A),j=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+rt);const ot=n.get(j);if(j.version!==ot.__version||vt===!0){e.activeTexture(i.TEXTURE0+rt);const k=ce.getPrimaries(ce.workingColorSpace),V=A.colorSpace===ni?null:ce.getPrimaries(A.colorSpace),G=A.colorSpace===ni||k===V?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);const nt=A.isCompressedTexture||A.image[0].isCompressedTexture,dt=A.image[0]&&A.image[0].isDataTexture,S=[];for(let Pt=0;Pt<6;Pt++)!nt&&!dt?S[Pt]=x(A.image[Pt],!0,s.maxCubemapSize):S[Pt]=dt?A.image[Pt].image:A.image[Pt],S[Pt]=Gt(A,S[Pt]);const B=S[0],$=r.convert(A.format,A.colorSpace),it=r.convert(A.type);let yt=y(A.internalFormat,$,it,A.normalized,A.colorSpace);const Et=A.isVideoTexture!==!0,It=ot.__version===void 0||vt===!0,mt=j.dataReady;let Ot=T(A,B);Y(i.TEXTURE_CUBE_MAP,A);let Nt;if(A.isDepthTexture){if(yt=g(A.format===On,A.type),It)if(Et)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,yt,B.width,B.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,yt,B.width,B.height,0,$,it,null)}else if(nt){Et&&It&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,yt,B.width,B.height);for(let Pt=0;Pt<6;Pt++){Nt=S[Pt].mipmaps;for(let $t=0;$t<Nt.length;$t++){const Yt=Nt[$t];A.format!==Rn?$!==null?Et?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,$t,0,0,Yt.width,Yt.height,$,Yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,$t,yt,Yt.width,Yt.height,0,Yt.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,$t,0,0,Yt.width,Yt.height,$,it,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,$t,yt,Yt.width,Yt.height,0,$,it,Yt.data)}}}else{if(Nt=A.mipmaps,Et&&It){Nt.length>0&&Ot++;const Pt=qt(S[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,yt,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(dt){Et?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,S[Pt].width,S[Pt].height,$,it,S[Pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,yt,S[Pt].width,S[Pt].height,0,$,it,S[Pt].data);for(let $t=0;$t<Nt.length;$t++){const Se=Nt[$t].image[Pt].image;Et?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,$t+1,0,0,Se.width,Se.height,$,it,Se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,$t+1,yt,Se.width,Se.height,0,$,it,Se.data)}}else{Et?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,$,it,S[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,yt,$,it,S[Pt]);for(let $t=0;$t<Nt.length;$t++){const Yt=Nt[$t];Et?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,$t+1,0,0,$,it,Yt.image[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,$t+1,yt,$,it,Yt.image[Pt])}}}w(A)&&A.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ot.__version=j.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Mt(L,A,rt,vt,j,ot){const k=r.convert(rt.format,rt.colorSpace),V=r.convert(rt.type),G=y(rt.internalFormat,k,V,rt.normalized,rt.colorSpace),nt=n.get(A),dt=n.get(rt);if(dt.__renderTarget=A,!nt.__hasExternalTextures){const S=Math.max(1,A.width>>ot),B=Math.max(1,A.height>>ot);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,ot,G,S,B,A.depth,0,k,V,null):e.texImage2D(j,ot,G,S,B,0,k,V,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),bt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,j,dt.__webglTexture,0,Kt(A)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,vt,j,dt.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(L,A,rt){if(i.bindRenderbuffer(i.RENDERBUFFER,L),A.depthBuffer){const vt=A.depthTexture,j=vt&&vt.isDepthTexture?vt.type:null,ot=g(A.stencilBuffer,j),k=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;bt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt(A),ot,A.width,A.height):rt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt(A),ot,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ot,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,L)}else{const vt=A.textures;for(let j=0;j<vt.length;j++){const ot=vt[j],k=r.convert(ot.format,ot.colorSpace),V=r.convert(ot.type),G=y(ot.internalFormat,k,V,ot.normalized,ot.colorSpace);bt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt(A),G,A.width,A.height):rt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt(A),G,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,G,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(L,A,rt){const vt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=n.get(A.depthTexture);j.__renderTarget=A;const ot=vt?A.depthTexture.image[0]:A.depthTexture.image;(!j.__webglTexture||ot.width!==A.width||ot.height!==A.height)&&(ot.width=A.width,ot.height=A.height,A.depthTexture.needsUpdate=!0),vt?st(A.depthTexture,0):at(A.depthTexture,0);const k=j.__webglTexture,V=Kt(A),G=vt?i.TEXTURE_CUBE_MAP_POSITIVE_X+rt:i.TEXTURE_2D,nt=A.depthTexture.format===On?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===qn)bt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,G,k,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,nt,G,k,0);else if(A.depthTexture.format===On)bt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,G,k,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,nt,G,k,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Zt(L){const A=n.get(L),rt=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){const vt=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),vt){const j=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,vt.removeEventListener("dispose",j)};vt.addEventListener("dispose",j),A.__depthDisposeCallback=j}A.__boundDepthTexture=vt}if(L.depthTexture&&!A.__autoAllocateDepthBuffer)if(rt)for(let vt=0;vt<6;vt++)Ct(A.__webglFramebuffer[vt],L,vt);else L.texture.mipmaps.length>0?Ct(A.__webglFramebuffer[0],L,0):Ct(A.__webglFramebuffer,L,0);else if(rt){A.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[vt]),A.__webglDepthbuffer[vt]===void 0)A.__webglDepthbuffer[vt]=i.createRenderbuffer(),Rt(A.__webglDepthbuffer[vt],L,!1);else{const j=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=A.__webglDepthbuffer[vt];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ot)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Rt(A.__webglDepthbuffer,L,!1);else{const j=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(L,A,rt){const vt=n.get(L);A!==void 0&&Mt(vt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),rt!==void 0&&Zt(L)}function Lt(L){const A=L.texture,rt=n.get(L),vt=n.get(A);L.addEventListener("dispose",U),N(L);const j=L.textures,ot=L.isWebGLCubeRenderTarget===!0,k=j.length>1;if(k||(vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture()),vt.__version=A.version,a.memory.textures++),ot){rt.__webglFramebuffer=[];for(let V=0;V<6;V++)if(A.mipmaps.length>0){rt.__webglFramebuffer[V]=[];for(let G=0;G<A.mipmaps.length;G++)rt.__webglFramebuffer[V][G]=i.createFramebuffer()}else rt.__webglFramebuffer[V]=i.createFramebuffer()}else{if(A.mipmaps.length>0){rt.__webglFramebuffer=[];for(let V=0;V<A.mipmaps.length;V++)rt.__webglFramebuffer[V]=i.createFramebuffer()}else rt.__webglFramebuffer=i.createFramebuffer();if(k)for(let V=0,G=j.length;V<G;V++){const nt=n.get(j[V]);nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&bt(L)===!1){rt.__webglMultisampledFramebuffer=i.createFramebuffer(),rt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer);for(let V=0;V<j.length;V++){const G=j[V];rt.__webglColorRenderbuffer[V]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,rt.__webglColorRenderbuffer[V]);const nt=r.convert(G.format,G.colorSpace),dt=r.convert(G.type),S=y(G.internalFormat,nt,dt,G.normalized,G.colorSpace,L.isXRRenderTarget===!0),B=Kt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,B,S,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.RENDERBUFFER,rt.__webglColorRenderbuffer[V])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(rt.__webglDepthRenderbuffer=i.createRenderbuffer(),Rt(rt.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,vt.__webglTexture),Y(i.TEXTURE_CUBE_MAP,A);for(let V=0;V<6;V++)if(A.mipmaps.length>0)for(let G=0;G<A.mipmaps.length;G++)Mt(rt.__webglFramebuffer[V][G],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+V,G);else Mt(rt.__webglFramebuffer[V],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);w(A)?M(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(k){for(let V=0,G=j.length;V<G;V++){const nt=j[V],dt=n.get(nt);let S=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(S=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(S,dt.__webglTexture),Y(S,nt),Mt(rt.__webglFramebuffer,L,nt,i.COLOR_ATTACHMENT0+V,S,0),w(nt)&&M(S)}e.unbindTexture()}else{let V=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(V=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(V,vt.__webglTexture),Y(V,A),A.mipmaps.length>0)for(let G=0;G<A.mipmaps.length;G++)Mt(rt.__webglFramebuffer[G],L,A,i.COLOR_ATTACHMENT0,V,G);else Mt(rt.__webglFramebuffer,L,A,i.COLOR_ATTACHMENT0,V,0);w(A)?M(V):A.mipmaps.length>0&&i.texParameteri(V,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&Zt(L)}function H(L){const A=L.textures;for(let rt=0,vt=A.length;rt<vt;rt++){const j=A[rt];if(w(j)&&j.mipmapsAutoUpdate===!0){const ot=b(L),k=n.get(j).__webglTexture;e.bindTexture(ot,k),M(ot),e.unbindTexture()}}}const re=[];function Wt(L){if(L.samples>0){if(bt(L)===!1){const A=L.textures,rt=L.width,vt=L.height;let j=i.COLOR_BUFFER_BIT;const ot=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=n.get(L),V=A.length>1;if(V)for(let nt=0;nt<A.length;nt++)e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,k.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,k.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,k.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,k.__webglFramebuffer);for(let nt=0;nt<A.length;nt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),V){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,k.__webglColorRenderbuffer[nt]);const dt=n.get(A[nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,dt,0)}i.blitFramebuffer(0,0,rt,vt,0,0,rt,vt,j,i.NEAREST),l===!0&&(re.length=0,re.push(i.COLOR_ATTACHMENT0+nt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&re.push(ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),V)for(let nt=0;nt<A.length;nt++){e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,k.__webglColorRenderbuffer[nt]);const dt=n.get(A[nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,k.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.TEXTURE_2D,dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,k.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){const A=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Kt(L){return Math.min(s.maxSamples,L.samples)}function bt(L){const A=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function jt(L){const A=a.render.frame;u.get(L)!==A&&(u.set(L,A),L.update())}function Gt(L,A){const rt=L.colorSpace,vt=L.format,j=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||rt!==Hr&&rt!==ni&&(ce.getTransfer(rt)===me?(vt!==Rn||j!==en)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):he("WebGLTextures: Unsupported texture color space:",rt)),A}function qt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=St,this.resetTextureUnits=K,this.getTextureUnits=ut,this.setTextureUnits=ht,this.setTexture2D=at,this.setTexture2DArray=At,this.setTexture3D=Q,this.setTextureCube=st,this.rebindTextures=Tt,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Wt,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=bt,this.dispose=P}function o_(i,t){function e(n,s=ni){let r;const a=ce.getTransfer(s);if(n===en)return i.UNSIGNED_BYTE;if(n===zo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ko)return i.UNSIGNED_SHORT_5_5_5_1;if(n===au)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ou)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===su)return i.BYTE;if(n===ru)return i.SHORT;if(n===Is)return i.UNSIGNED_SHORT;if(n===Bo)return i.INT;if(n===Cn)return i.UNSIGNED_INT;if(n===nn)return i.FLOAT;if(n===Pn)return i.HALF_FLOAT;if(n===lu)return i.ALPHA;if(n===cu)return i.RGB;if(n===Rn)return i.RGBA;if(n===qn)return i.DEPTH_COMPONENT;if(n===On)return i.DEPTH_STENCIL;if(n===Go)return i.RED;if(n===Ho)return i.RED_INTEGER;if(n===Si)return i.RG;if(n===Vo)return i.RG_INTEGER;if(n===Wo)return i.RGBA_INTEGER;if(n===Lr||n===Dr||n===Ir||n===Nr)if(a===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ja||n===to||n===eo||n===no)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===to)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===eo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===no)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===io||n===so||n===ro||n===ao||n===oo||n===zr||n===lo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===io||n===so)return a===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ro)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ao)return r.COMPRESSED_R11_EAC;if(n===oo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===zr)return r.COMPRESSED_RG11_EAC;if(n===lo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===co||n===uo||n===fo||n===ho||n===po||n===mo||n===go||n===_o||n===xo||n===vo||n===Mo||n===So||n===yo||n===bo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===co)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ho)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===po)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===go)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_o)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===So)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Eo||n===wo||n===To)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Eo)return a===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===To)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ao||n===Ro||n===kr||n===Co)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ao)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ro)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Co)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const l_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c_=`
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

}`;class u_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new wu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Mn({vertexShader:l_,fragmentShader:c_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new ri(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class f_ extends yi{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,d=null,m=null,_=null;const v=typeof XRWebGLBinding<"u",p=new u_,h={},x=e.getContextAttributes();let w=null,M=null;const b=[],y=[],g=new Bt;let T=null,N=null;const E=new Ke;E.viewport=new Me;const D=new Ke;D.viewport=new Me;const U=[E,D],C=new vd;let O=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let at=b[et];return at===void 0&&(at=new ha,b[et]=at),at.getTargetRaySpace()},this.getControllerGrip=function(et){let at=b[et];return at===void 0&&(at=new ha,b[et]=at),at.getGripSpace()},this.getHand=function(et){let at=b[et];return at===void 0&&(at=new ha,b[et]=at),at.getHandSpace()};function F(et){const at=y.indexOf(et.inputSource);if(at===-1)return;const At=b[at];At!==void 0&&(At.update(et.inputSource,et.frame,c||a),At.dispatchEvent({type:et.type,data:et.inputSource}))}function z(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Z);for(let et=0;et<b.length;et++){const at=y[et];at!==null&&(y[et]=null,b[et].disconnect(at))}O=null,P=null,p.reset();for(const et in h)delete h[et];if(t.setRenderTarget(w),m=null,d=null,f=null,s=null,M=null,St.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(g.width,g.height,!1),N!==null){const et=N.camera;et.fov=N.fov,et.zoom=N.zoom,et.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,n.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Z),x.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Q=null,st=null;x.depth&&(st=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=x.stencil?On:qn,Q=x.stencil?Qi:Cn);const J={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(J),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new xn(d.textureWidth,d.textureHeight,{format:Rn,type:en,depthTexture:new ji(d.textureWidth,d.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const At={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new xn(m.framebufferWidth,m.framebufferHeight,{format:Rn,type:en,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),St.setContext(s),St.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Z(et){for(let at=0;at<et.removed.length;at++){const At=et.removed[at],Q=y.indexOf(At);Q>=0&&(y[Q]=null,b[Q].disconnect(At))}for(let at=0;at<et.added.length;at++){const At=et.added[at];let Q=y.indexOf(At);if(Q===-1){for(let J=0;J<b.length;J++)if(J>=y.length){y.push(At),Q=J;break}else if(y[J]===null){y[J]=At,Q=J;break}if(Q===-1)break}const st=b[Q];st&&st.connect(At)}}function I(et,at){at===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(at.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let at=et.near,At=et.far;p.texture!==null&&(p.depthNear>0&&(at=p.depthNear),p.depthFar>0&&(At=p.depthFar)),C.near=D.near=E.near=at,C.far=D.far=E.far=At,(O!==C.near||P!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),O=C.near,P=C.far),C.layers.mask=et.layers.mask|6,E.layers.mask=C.layers.mask&-5,D.layers.mask=C.layers.mask&-3;const Q=et.parent,st=C.cameras;I(C,Q);for(let J=0;J<st.length;J++)I(st[J],Q);C.projectionMatrix.copy(E.projectionMatrix),C.projectionMatrixInverse.copy(E.projectionMatrixInverse),N===null&&et.isPerspectiveCamera&&(N={camera:et,fov:et.fov,zoom:et.zoom}),K(et,C,Q)};function K(et,at,At){At===null?et.matrix.copy(at.matrixWorld):(et.matrix.copy(At.matrixWorld),et.matrix.invert(),et.matrix.multiply(at.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(at.projectionMatrix),et.projectionMatrixInverse.copy(at.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Fs*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(et){l=et,d!==null&&(d.fixedFoveation=et),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=et)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(C)},this.getCameraTexture=function(et){return h[et]};let ut=null;function ht(et,at){if(u=at.getViewerPose(c||a),_=at,u!==null){const At=u.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let Q=!1;At.length!==C.cameras.length&&(C.cameras.length=0,Q=!0);for(let W=0;W<At.length;W++){const Y=At[W];let pt=null;if(m!==null)pt=m.getViewport(Y);else{const wt=f.getViewSubImage(d,Y);pt=wt.viewport,W===0&&(t.setRenderTargetTextures(M,wt.colorTexture,wt.depthStencilTexture),t.setRenderTarget(M))}let xt=U[W];xt===void 0&&(xt=new Ke,xt.layers.enable(W),xt.viewport=new Me,U[W]=xt),xt.matrix.fromArray(Y.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(Y.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(pt.x,pt.y,pt.width,pt.height),W===0&&(C.matrix.copy(xt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Q===!0&&C.cameras.push(xt)}const st=s.enabledFeatures;if(st&&st.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();const W=f.getDepthInformation(At[0]);W&&W.isValid&&W.texture&&p.init(W,s.renderState)}if(st&&st.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let W=0;W<At.length;W++){const Y=At[W].camera;if(Y){let pt=h[Y];pt||(pt=new wu,h[Y]=pt);const xt=f.getCameraImage(Y);pt.sourceTexture=xt}}}}for(let At=0;At<b.length;At++){const Q=y[At],st=b[At];Q!==null&&st!==void 0&&st.update(Q,at,c||a)}ut&&ut(et,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),_=null}const St=new Nu;St.setAnimationLoop(ht),this.setAnimationLoop=function(et){ut=et},this.dispose=function(){}}}const h_=new de,Xu=new ne;Xu.set(-1,0,0,0,1,0,0,0,1);function d_(i,t){function e(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function n(p,h){h.color.getRGB(p.fogColor.value,Cu(i)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function s(p,h,x,w,M){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(p,h):h.isMeshLambertMaterial?(r(p,h),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(p,h),f(p,h)):h.isMeshPhongMaterial?(r(p,h),u(p,h),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(p,h),d(p,h),h.isMeshPhysicalMaterial&&m(p,h,M)):h.isMeshMatcapMaterial?(r(p,h),_(p,h)):h.isMeshDepthMaterial?r(p,h):h.isMeshDistanceMaterial?(r(p,h),v(p,h)):h.isMeshNormalMaterial?r(p,h):h.isLineBasicMaterial?(a(p,h),h.isLineDashedMaterial&&o(p,h)):h.isPointsMaterial?l(p,h,x,w):h.isSpriteMaterial?c(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,e(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,e(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===Ye&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,e(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===Ye&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,e(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,e(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);const x=t.get(h),w=x.envMap,M=x.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(h_.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Xu),p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,p.aoMapTransform))}function a(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,e(h.map,p.mapTransform))}function o(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function l(p,h,x,w){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*x,p.scale.value=w*.5,h.map&&(p.map.value=h.map,e(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function c(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,e(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function u(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function f(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function d(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function m(p,h,x){p.ior.value=h.ior,h.diffuseRoughness>0&&(p.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=h.diffuseRoughnessMap,e(h.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Ye&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.retroreflectivity>0&&(p.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,h){h.matcap&&(p.matcap.value=h.matcap)}function v(p,h){const x=t.get(h).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function p_(i,t,e,n){let s={},r={};function a(x,w){const M=w.program;n.uniformBlockBinding(x,M,s[x.id])}function o(x,w){let M=s[x.id];M===void 0&&(_(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",p));const b=w.program;n.updateUBOMapping(x,b);const y=t.render.frame;r[x.id]!==y&&(c(x),r[x.id]=y)}function l(x){const w=i.createBuffer(),M=x.__size,b=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(x){const w=s[x.id],M=x.uniforms,b=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let y=0,g=M.length;y<g;y++){const T=M[y];if(Array.isArray(T))for(let N=0,E=T.length;N<E;N++)u(T[N],y,N,b);else u(T,y,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,w,M,b){if(d(x,w,M,b)===!0){const y=x.__offset,g=x.value;if(Array.isArray(g)){let T=0;for(let N=0;N<g.length;N++){const E=g[N],D=v(E,!0);f(E,x.__data,T),T+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,x.__data)}}function f(x,w,M){typeof x=="number"||typeof x=="boolean"?w[M]=x:x.isMatrix3?(w[M]=x.elements[0],w[M+1]=x.elements[1],w[M+2]=x.elements[2],w[M+3]=0,w[M+4]=x.elements[3],w[M+5]=x.elements[4],w[M+6]=x.elements[5],w[M+7]=0,w[M+8]=x.elements[6],w[M+9]=x.elements[7],w[M+10]=x.elements[8],w[M+11]=0):ArrayBuffer.isView(x)?w.set(x.subarray(0,w.length-M),M):x.toArray(w,M)}function d(x,w,M,b){const y=x.value,g=w+"_"+M;if(Array.isArray(y)){b[g]===void 0&&(b[g]=[]);const T=b[g];let N=!1;for(let E=0;E<y.length;E++)m(y[E],T,E)===!0&&(N=!0);return N}return m(y,b,g)}function m(x,w,M){if(w[M]===void 0)return typeof x=="number"||typeof x=="boolean"?w[M]=x:ArrayBuffer.isView(x)?w[M]=x.slice():w[M]=x.clone(),!0;{const b=w[M];if(typeof x=="number"||typeof x=="boolean"){if(b!==x)return w[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(b.equals(x)===!1)return b.copy(x),!0}}return!1}function _(x){const w=x.uniforms;let M=0;const b=16;for(let g=0,T=w.length;g<T;g++){const N=Array.isArray(w[g])?w[g]:[w[g]];for(let E=0,D=N.length;E<D;E++){const U=N[E],C=Array.isArray(U.value)?U.value:[U.value],O=Array.isArray(w[g])||Array.isArray(U.value);let P=M;for(let z=0,Z=C.length;z<Z;z++){const I=C[z],K=v(I,O),ut=M%b,ht=ut%K.boundary,St=ut+ht;M+=ht,St!==0&&b-St<K.storage&&(M+=b-St),z===0&&(P=M),M+=K.storage}const F=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new F((M-P)/Float32Array.BYTES_PER_ELEMENT),U.__offset=P}}const y=M%b;return y>0&&(M+=b-y),x.__size=M,x.__cache={},this}function v(x,w){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",x),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(x){const w=x.target;w.removeEventListener("dispose",p),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function h(){for(const x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:h}}const m_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let En=null;function g_(){return En===null&&(En=new Su(m_,16,16,Si,Pn),En.name="DFG_LUT",En.minFilter=Ze,En.magFilter=Ze,En.wrapS=kn,En.wrapT=kn,En.generateMipmaps=!1,En.needsUpdate=!0),En}class __{constructor(t={}){const{canvas:e=jf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:m=en}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;const v=m,p=new Set([Wo,Vo,Ho]),h=new Set([en,Cn,Is,Qi,zo,ko]),x=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]};let b=null,y=null;const g=[],T=[];let N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let D=!1,U=null,C=null,O=null,P=null;this._outputColorSpace=tn;let F=0,z=0,Z=null,I=-1,K=null;const ut=new Me,ht=new Me;let St=null;const et=new Jt(0);let at=0,At=e.width,Q=e.height,st=1,J=null,gt=null;const W=new Me(0,0,At,Q),Y=new Me(0,0,At,Q);let pt=!1;const xt=new Bs,wt=new Qo;let ct=!1,Dt=!1;const Mt=new de,Rt=new X,Ct=new Me,Zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Tt=!1;function Lt(){return Z===null?st:1}let H=n;function re(R,tt){return e.getContext(R,tt)}let Wt,Kt,bt,jt,Gt,qt,L,A,rt,vt,j,ot,k,V,G,nt,dt,S,B,$,it,yt,Et;try{const R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Fo}`),e.addEventListener("webglcontextlost",Ot,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),H===null){const tt="webgl2";if(H=re(tt,R),H===null)throw re(tt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}It()}catch(R){throw e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),he("WebGLRenderer: "+R.message),R}function It(){Wt=new Mm(H),Wt.init(),it=new o_(H,Wt),Kt=new cm(H,Wt,t,it),bt=new r_(H,Wt),Kt.reversedDepthBuffer&&d&&bt.buffers.depth.setReversed(!0),C=H.createFramebuffer(),O=H.createFramebuffer(),P=H.createFramebuffer(),jt=new bm(H),Gt=new Xg,qt=new a_(H,Wt,bt,Gt,Kt,it,jt),L=new vm(E),A=new Sd(H),yt=new om(H,A),rt=new Sm(H,A,jt,yt),vt=new wm(H,rt,A,yt,jt),S=new Em(H,Kt,qt),G=new um(Gt),j=new Wg(E,L,Wt,Kt,yt,G),ot=new d_(E,Gt),k=new Yg,V=new jg(Wt),dt=new am(E,L,bt,vt,_,l),nt=new s_(E,vt,Kt),Et=new p_(H,jt,Kt,bt),B=new lm(H,Wt,jt),$=new ym(H,Wt,jt),jt.programs=j.programs,E.capabilities=Kt,E.extensions=Wt,E.properties=Gt,E.renderLists=k,E.shadowMap=nt,E.state=bt,E.info=jt}v!==en&&(N=new Am(v,e.width,e.height,o,s,r));const mt=new f_(E,H);this.xr=mt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const R=Wt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Wt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(R){R===void 0||R===st||(st=R,this.setSize(At,Q,!1))},this.getSize=function(R){return R.set(At,Q)},this.setSize=function(R,tt,_t=!0){if(mt.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}At=R,Q=tt,e.width=Math.floor(R*st),e.height=Math.floor(tt*st),_t===!0&&(e.style.width=R+"px",e.style.height=tt+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,R,tt)},this.getDrawingBufferSize=function(R){return R.set(At*st,Q*st).floor()},this.setDrawingBufferSize=function(R,tt,_t){At=R,Q=tt,st=_t,e.width=Math.floor(R*_t),e.height=Math.floor(tt*_t),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,R,tt)},this.setEffects=function(R){if(v===en){he("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let tt=0;tt<R.length;tt++)if(R[tt].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ut)},this.getViewport=function(R){return R.copy(W)},this.setViewport=function(R,tt,_t,lt){R.isVector4?W.set(R.x,R.y,R.z,R.w):W.set(R,tt,_t,lt),bt.viewport(ut.copy(W).multiplyScalar(Lt()).round())},this.getScissor=function(R){return R.copy(Y)},this.setScissor=function(R,tt,_t,lt){R.isVector4?Y.set(R.x,R.y,R.z,R.w):Y.set(R,tt,_t,lt),bt.scissor(ht.copy(Y).multiplyScalar(Lt()).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(R){bt.setScissorTest(pt=R)},this.setOpaqueSort=function(R){J=R},this.setTransparentSort=function(R){gt=R},this.getClearColor=function(R){return R.copy(dt.getClearColor())},this.setClearColor=function(){dt.setClearColor(...arguments)},this.getClearAlpha=function(){return dt.getClearAlpha()},this.setClearAlpha=function(){dt.setClearAlpha(...arguments)},this.clear=function(R=!0,tt=!0,_t=!0){let lt=0;if(R){let ft=!1;if(Z!==null){const Ut=Z.texture.format;ft=p.has(Ut)}if(ft){const Ut=Z.texture.type,Ht=h.has(Ut),Ft=dt.getClearColor(),kt=dt.getClearAlpha(),Qt=Ft.r,te=Ft.g,le=Ft.b;Ht?(x[0]=Qt,x[1]=te,x[2]=le,x[3]=kt,H.clearBufferuiv(H.COLOR,0,x)):(w[0]=Qt,w[1]=te,w[2]=le,w[3]=kt,H.clearBufferiv(H.COLOR,0,w))}else lt|=H.COLOR_BUFFER_BIT}tt&&(lt|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),_t&&(lt|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),lt!==0&&H.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),U=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),N!==null&&N.dispose(),dt.dispose(),k.dispose(),V.dispose(),qt.dispose(),Gt.dispose(),L.dispose(),vt.dispose(),rt.dispose(),yt.dispose(),Et.dispose(),j.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",cn),mt.removeEventListener("sessionend",$e),Be.stop()};function Ot(R){R.preventDefault(),Wr("WebGLRenderer: Context Lost."),D=!0}function Nt(){Wr("WebGLRenderer: Context Restored."),D=!1;const R=jt.autoReset,tt=nt.enabled,_t=nt.autoUpdate,lt=nt.needsUpdate,ft=nt.type;It(),jt.autoReset=R,nt.enabled=tt,nt.autoUpdate=_t,nt.needsUpdate=lt,nt.type=ft}function Pt(R){he("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function $t(R){const tt=R.target;tt.removeEventListener("dispose",$t),Yt(tt)}function Yt(R){Se(R),Gt.remove(R)}function Se(R){const tt=Gt.get(R).programs;tt!==void 0&&(tt.forEach(function(_t){j.releaseProgram(_t)}),(R.isShaderMaterial||R.isNodeMaterial)&&j.releaseShaderCache(R))}this.renderBufferDirect=function(R,tt,_t,lt,ft,Ut){tt===null&&(tt=Zt);const Ht=ft.isMesh&&ft.matrixWorld.determinantAffine()<0,Ft=Yu(R,tt,_t,lt,ft);bt.setMaterial(lt,Ht);let kt=_t.index,Qt=1;if(lt.wireframe===!0){if(kt=rt.getWireframeAttribute(_t),kt===void 0)return;Qt=2}const te=_t.drawRange,le=_t.attributes.position;let Xt=te.start*Qt,ae=(te.start+te.count)*Qt;Ut!==null&&(Xt=Math.max(Xt,Ut.start*Qt),ae=Math.min(ae,(Ut.start+Ut.count)*Qt)),kt!==null?(Xt=Math.max(Xt,0),ae=Math.min(ae,kt.count)):le!=null&&(Xt=Math.max(Xt,0),ae=Math.min(ae,le.count));const be=ae-Xt;if(be<0||be===1/0)return;yt.setup(ft,lt,Ft,_t,kt);let _e,ge=B;if(kt!==null&&(_e=A.get(kt),ge=$,ge.setIndex(_e)),ft.isMesh)lt.wireframe===!0?(bt.setLineWidth(lt.wireframeLinewidth*Lt()),ge.setMode(H.LINES)):ge.setMode(H.TRIANGLES);else if(ft.isLine){let ze=lt.linewidth;ze===void 0&&(ze=1),bt.setLineWidth(ze*Lt()),ft.isLineSegments?ge.setMode(H.LINES):ft.isLineLoop?ge.setMode(H.LINE_LOOP):ge.setMode(H.LINE_STRIP)}else ft.isPoints?ge.setMode(H.POINTS):ft.isSprite&&ge.setMode(H.TRIANGLES);if(ft.isBatchedMesh)if(Wt.get("WEBGL_multi_draw"))ge.renderMultiDraw(ft._multiDrawStarts,ft._multiDrawCounts,ft._multiDrawCount);else{const ze=ft._multiDrawStarts,Vt=ft._multiDrawCounts,We=ft._multiDrawCount,pe=kt?A.get(kt).bytesPerElement:1,li=Gt.get(lt).currentProgram.getUniforms();for(let ke=0;ke<We;ke++)li.setValue(H,"_gl_DrawID",ke),ge.render(ze[ke]/pe,Vt[ke])}else if(ft.isInstancedMesh)ge.renderInstances(Xt,be,ft.count);else if(_t.isInstancedBufferGeometry){const ze=_t._maxInstanceCount!==void 0?_t._maxInstanceCount:1/0,Vt=Math.min(_t.instanceCount,ze);ge.renderInstances(Xt,be,Vt)}else ge.render(Xt,be)};function on(R,tt,_t,lt){U!==null&&R.isNodeMaterial&&U.setObject(lt,R),ct===!0&&G.setState(R,_t,!1),R.transparent===!0&&R.side===mn&&R.forceSinglePass===!1?(R.side=Ye,R.needsUpdate=!0,as(R,tt,lt),R.side=vi,R.needsUpdate=!0,as(R,tt,lt),R.side=mn):as(R,tt,lt)}this.compile=function(R,tt,_t=null){_t===null&&(_t=R),U!==null&&U.renderStart(R,tt,_t),y=V.get(_t),y.init(tt),T.push(y),_t.traverseVisible(function(ft){ft.isLight&&ft.layers.test(tt.layers)&&(y.pushLight(ft),ft.castShadow&&y.pushShadow(ft))}),R!==_t&&R.traverseVisible(function(ft){ft.isLight&&ft.layers.test(tt.layers)&&(y.pushLight(ft),ft.castShadow&&y.pushShadow(ft))}),y.setupLights(),U!==null&&U.updateLights(y.state.lightsArray),Dt=this.localClippingEnabled,ct=G.init(this.clippingPlanes,Dt),ct===!0&&G.setGlobalState(this.clippingPlanes,tt),U!==null&&nt.render(y.state.shadowsArray,_t,tt);const lt=new Set;return R.traverse(function(ft){if(!(ft.isMesh||ft.isPoints||ft.isLine||ft.isSprite))return;const Ut=ft.material;if(Ut)if(Array.isArray(Ut))for(let Ht=0;Ht<Ut.length;Ht++){const Ft=Ut[Ht];on(Ft,_t,tt,ft),lt.add(Ft)}else on(Ut,_t,tt,ft),lt.add(Ut)}),y=T.pop(),U!==null&&U.renderEnd(),lt},this.compileAsync=function(R,tt,_t=null){const lt=this.compile(R,tt,_t);return new Promise(ft=>{function Ut(){if(lt.forEach(function(Ht){const kt=Gt.get(Ht).currentProgram;(kt===void 0||kt.isReady())&&lt.delete(Ht)}),lt.size===0){ft(R);return}setTimeout(Ut,10)}Wt.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let Je=null;function ln(R){Je&&Je(R)}function cn(){Be.stop()}function $e(){Be.start()}const Be=new Nu;Be.setAnimationLoop(ln),typeof self<"u"&&Be.setContext(self),this.setAnimationLoop=function(R){Je=R,mt.setAnimationLoop(R),R===null?Be.stop():Be.start()},mt.addEventListener("sessionstart",cn),mt.addEventListener("sessionend",$e),this.render=function(R,tt){if(tt!==void 0&&tt.isCamera!==!0){he("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(R,tt);const _t=mt.enabled===!0&&mt.isPresenting===!0,lt=N!==null&&(Z===null||_t)&&N.begin(E,Z);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),tt.parent===null&&tt.matrixWorldAutoUpdate===!0&&tt.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(tt),tt=mt.getCamera()),R.isScene===!0&&R.onBeforeRender(E,R,tt,Z),y=V.get(R,T.length),y.init(tt),y.state.textureUnits=qt.getTextureUnits(),T.push(y),Mt.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),tt.isArrayCamera?wt.setFromArrayCamera(tt):xt.setFromProjectionMatrix(Mt,gn,tt.reversedDepth),Dt=this.localClippingEnabled,ct=G.init(this.clippingPlanes,Dt),b=k.get(R,g.length),b.init(),g.push(b),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){const Ht=E.xr.getDepthSensingMesh();Ht!==null&&Jn(Ht,tt,-1/0,E.sortObjects)}Jn(R,tt,0,E.sortObjects),b.finish(),U!==null&&U.updateLights(y.state.lightsArray),E.sortObjects===!0&&b.sort(J,gt),Tt=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Tt&&dt.addToRenderList(b,R),this.info.autoReset===!0&&this.info.reset(),ct===!0&&G.beginShadows();const ft=y.state.shadowsArray;if(nt.render(ft,R,tt),ct===!0&&G.endShadows(),(lt&&N.hasRenderPass())===!1){const Ht=b.opaque,Ft=b.transmissive;if(y.setupLights(),tt.isArrayCamera){const kt=tt.cameras;if(Ft.length>0)for(let Qt=0,te=kt.length;Qt<te;Qt++){const le=kt[Qt];Ws(Ht,Ft,R,le)}Tt&&dt.render(R);for(let Qt=0,te=kt.length;Qt<te;Qt++){const le=kt[Qt];Ei(b,R,le,le.viewport)}}else Ft.length>0&&Ws(Ht,Ft,R,tt),Tt&&dt.render(R),Ei(b,R,tt)}Z!==null&&z===0&&(qt.updateMultisampleRenderTarget(Z),qt.updateRenderTargetMipmap(Z)),lt&&N.end(E),R.isScene===!0&&R.onAfterRender(E,R,tt),yt.resetDefaultState(),I=-1,K=null,T.pop(),T.length>0?(y=T[T.length-1],qt.setTextureUnits(y.state.textureUnits),ct===!0&&G.setGlobalState(E.clippingPlanes,y.state.camera)):y=null,g.pop(),g.length>0?b=g[g.length-1]:b=null,U!==null&&U.renderEnd()};function Jn(R,tt,_t,lt){if(R.visible===!1)return;if(R.layers.test(tt.layers)){if(R.isGroup)_t=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(tt);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){const Ht=tt.isArrayCamera?wt:xt;if(!R.frustumCulled||R.intersectsFrustum(Ht)){lt&&Ct.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Mt);const Ft=vt.update(R),kt=R.material;kt.visible&&b.push(R,Ft,kt,_t,Ct.z,null,tt)}}else if(R.isMesh||R.isLine||R.isPoints){const Ht=tt.isArrayCamera?wt:xt;if(!R.frustumCulled||R.intersectsFrustum(Ht)){const Ft=vt.update(R),kt=R.material;if(lt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ct.copy(R.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),Ct.copy(Ft.boundingSphere.center)),Ct.applyMatrix4(R.matrixWorld).applyMatrix4(Mt)),Array.isArray(kt)){const Qt=Ft.groups;for(let te=0,le=Qt.length;te<le;te++){const Xt=Qt[te],ae=kt[Xt.materialIndex];ae&&ae.visible&&b.push(R,Ft,ae,_t,Ct.z,Xt,tt)}}else kt.visible&&b.push(R,Ft,kt,_t,Ct.z,null,tt)}}}const Ut=R.children;for(let Ht=0,Ft=Ut.length;Ht<Ft;Ht++)Jn(Ut[Ht],tt,_t,lt)}function Ei(R,tt,_t,lt){const{opaque:ft,transmissive:Ut,transparent:Ht}=R;y.setupLightsView(_t),ct===!0&&G.setGlobalState(E.clippingPlanes,_t),lt&&bt.viewport(ut.copy(lt)),ft.length>0&&Xs(ft,tt,_t),Ut.length>0&&Xs(Ut,tt,_t),Ht.length>0&&Xs(Ht,tt,_t),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Ws(R,tt,_t,lt){if((_t.isScene===!0?_t.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[lt.id]===void 0){const Xt=Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[lt.id]=new xn(1,1,{generateMipmaps:!0,type:Xt?Pn:en,minFilter:$i,samples:Math.max(4,Kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}const Ut=y.state.transmissionRenderTarget[lt.id],Ht=lt.viewport||ut;Ut.setSize(Ht.z*E.transmissionResolutionScale,Ht.w*E.transmissionResolutionScale);const Ft=E.getRenderTarget(),kt=E.getActiveCubeFace(),Qt=E.getActiveMipmapLevel();E.setRenderTarget(Ut),E.getClearColor(et),at=E.getClearAlpha(),at<1&&E.setClearColor(16777215,.5),E.clear(),Tt&&dt.render(_t);const te=E.toneMapping;E.toneMapping=Vn;const le=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),y.setupLightsView(lt),ct===!0&&G.setGlobalState(E.clippingPlanes,lt),Xs(R,_t,lt),qt.updateMultisampleRenderTarget(Ut),qt.updateRenderTargetMipmap(Ut),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let ae=0,be=tt.length;ae<be;ae++){const _e=tt[ae],{object:ge,geometry:ze,material:Vt,group:We}=_e;if(Vt.side===mn&&ge.layers.test(lt.layers)){const pe=Vt.side;Vt.side=Ye,Vt.needsUpdate=!0,ml(ge,_t,lt,ze,Vt,We),Vt.side=pe,Vt.needsUpdate=!0,Xt=!0}}Xt===!0&&(qt.updateMultisampleRenderTarget(Ut),qt.updateRenderTargetMipmap(Ut))}E.setRenderTarget(Ft,kt,Qt),E.setClearColor(et,at),le!==void 0&&(lt.viewport=le),E.toneMapping=te}function Xs(R,tt,_t){const lt=tt.isScene===!0?tt.overrideMaterial:null;for(let ft=0,Ut=R.length;ft<Ut;ft++){const Ht=R[ft],{object:Ft,geometry:kt,group:Qt}=Ht;let te=Ht.material;te.allowOverride===!0&&lt!==null&&(te=lt),Ft.layers.test(_t.layers)&&ml(Ft,tt,_t,kt,te,Qt)}}function ml(R,tt,_t,lt,ft,Ut){U!==null&&ft.isNodeMaterial&&U.setObject(R,ft),R.onBeforeRender(E,tt,_t,lt,ft,Ut),R.modelViewMatrix.multiplyMatrices(_t.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ft.onBeforeRender(E,tt,_t,lt,R,Ut),ft.transparent===!0&&ft.side===mn&&ft.forceSinglePass===!1?(ft.side=Ye,ft.needsUpdate=!0,E.renderBufferDirect(_t,tt,lt,ft,R,Ut),ft.side=vi,ft.needsUpdate=!0,E.renderBufferDirect(_t,tt,lt,ft,R,Ut),ft.side=mn):E.renderBufferDirect(_t,tt,lt,ft,R,Ut),R.onAfterRender(E,tt,_t,lt,ft,Ut)}function gl(R){let tt=0;for(const _t of R)_t.texture!==null&&tt++;return tt}function as(R,tt,_t){tt.isScene!==!0&&(tt=Zt);const lt=Gt.get(R),ft=y.state.lights,Ut=y.state.shadowsArray,Ht=ft.state.version,Ft=j.getParameters(R,ft.state,Ut,tt,_t,y.state.lightProbeGridArray),kt=j.getProgramCacheKey(Ft);let Qt=lt.programs;lt.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?tt.environment:null,lt.fog=tt.fog;const te=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;lt.envMap=L.get(R.envMap||lt.environment,te),lt.envMapRotation=lt.environment!==null&&R.envMap===null?tt.environmentRotation:R.envMapRotation,Qt===void 0&&(R.addEventListener("dispose",$t),Qt=new Map,lt.programs=Qt,lt.programVariants=new Map);let le=Qt.get(kt);if(le!==void 0){if(lt.currentProgram===le&&lt.lightsStateVersion===Ht)return xl(R,Ft),le}else Ft.uniforms=j.getUniforms(R),U!==null&&R.isNodeMaterial&&U.build(R,_t,Ft),R.onBeforeCompile(Ft,E),le=j.acquireProgram(Ft,kt),Qt.set(kt,le),lt.uniforms=Ft.uniforms;const Xt=lt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Xt.clippingPlanes=G.uniform),xl(R,Ft),lt.needsLights=Zu(R),lt.lightsStateVersion=Ht,lt.needsLights&&(Xt.ambientLightColor.value=ft.state.ambient,Xt.sunLights.value=ft.state.sun,Xt.sunLightShadows.value=ft.state.sunShadow,Xt.directionalLights.value=ft.state.directional,Xt.directionalLightShadows.value=ft.state.directionalShadow,Xt.spotLights.value=ft.state.spot,Xt.spotLightShadows.value=ft.state.spotShadow,Xt.rectAreaLights.value=ft.state.rectArea,Xt.ltc_1.value=ft.state.rectAreaLTC1,Xt.ltc_2.value=ft.state.rectAreaLTC2,Xt.pointLights.value=ft.state.point,Xt.pointLightShadows.value=ft.state.pointShadow,Xt.hemisphereLights.value=ft.state.hemi,Xt.sunShadowMatrix.value=ft.state.sunShadowMatrix,Xt.sunShadowCascade.value=ft.state.sunShadowCascade,Xt.directionalShadowMatrix.value=ft.state.directionalShadowMatrix,Xt.spotLightMatrix.value=ft.state.spotLightMatrix,Xt.spotLightMap.value=ft.state.spotLightMap,Xt.pointShadowMatrix.value=ft.state.pointShadowMatrix),lt.numLightProbeGrids=gl(y.state.lightProbeGridArray),lt.currentProgram=le,lt.uniformsList=null,le}function qu(R,tt,_t,lt,ft){const Ut=Gt.get(R),Ht=Ut.currentProgram.id+","+lt+","+ft;let Ft=Ut.programVariants.get(Ht);return Ft===void 0?(Ft=as(R,tt,_t),Ut.programVariants.set(Ht,Ft)):(Ut.currentProgram=Ft,Ut.uniformsList=null,Ut.outputColorSpace=lt,Ut.toneMapping=ft),Ft}function _l(R){if(R.uniformsList===null){const tt=R.currentProgram.getUniforms();R.uniformsList=Ur.seqWithValue(tt.seq,R.uniforms)}return R.uniformsList}function xl(R,tt){const _t=Gt.get(R);_t.outputColorSpace=tt.outputColorSpace,_t.batching=tt.batching,_t.batchingColor=tt.batchingColor,_t.instancing=tt.instancing,_t.instancingColor=tt.instancingColor,_t.instancingMorph=tt.instancingMorph,_t.skinning=tt.skinning,_t.morphTargets=tt.morphTargets,_t.morphNormals=tt.morphNormals,_t.morphColors=tt.morphColors,_t.morphTargetsCount=tt.morphTargetsCount,_t.numClippingPlanes=tt.numClippingPlanes,_t.numIntersection=tt.numClipIntersection,_t.vertexAlphas=tt.vertexAlphas,_t.vertexTangents=tt.vertexTangents,_t.toneMapping=tt.toneMapping}function Yu(R,tt,_t,lt,ft){tt.isScene!==!0&&(tt=Zt),qt.resetTextureUnits();const Ut=tt.fog,Ht=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial?tt.environment:null,Ft=Z===null?E.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:ce.workingColorSpace,kt=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial&&!lt.envMap||lt.isMeshPhongMaterial&&!lt.envMap,Qt=L.get(lt.envMap||Ht,kt),te=lt.vertexColors===!0&&!!_t.attributes.color&&_t.attributes.color.itemSize===4,le=!!_t.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Xt=!!_t.morphAttributes.position,ae=!!_t.morphAttributes.normal,be=!!_t.morphAttributes.color;let _e=Vn;lt.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(_e=E.toneMapping);const ge=_t.morphAttributes.position||_t.morphAttributes.normal||_t.morphAttributes.color,ze=ge!==void 0?ge.length:0,Vt=Gt.get(lt),We=y.state.lights;if(ct===!0&&(Dt===!0||R!==K)){const ve=R===K&&lt.id===I;G.setState(lt,R,ve)}let pe=!1,li=!1;lt.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==We.state.version||ft.isBatchedMesh&&Vt.batching===!1||!ft.isBatchedMesh&&Vt.batching===!0||ft.isBatchedMesh&&Vt.batchingColor===!0&&ft._colorsTexture===null||ft.isBatchedMesh&&Vt.batchingColor===!1&&ft._colorsTexture!==null||ft.isInstancedMesh&&Vt.instancing===!1||!ft.isInstancedMesh&&Vt.instancing===!0||ft.isSkinnedMesh&&Vt.skinning===!1||!ft.isSkinnedMesh&&Vt.skinning===!0||ft.isInstancedMesh&&Vt.instancingColor===!0&&ft.instanceColor===null||ft.isInstancedMesh&&Vt.instancingColor===!1&&ft.instanceColor!==null||ft.isInstancedMesh&&Vt.instancingMorph===!0&&ft.morphTexture===null||ft.isInstancedMesh&&Vt.instancingMorph===!1&&ft.morphTexture!==null||Vt.envMap!==Qt||lt.fog===!0&&Vt.fog!==Ut||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==G.numPlanes||Vt.numIntersection!==G.numIntersection)||Vt.vertexAlphas!==te||Vt.vertexTangents!==le||Vt.morphTargets!==Xt||Vt.morphNormals!==ae||Vt.morphColors!==be||Vt.morphTargetsCount!==ze||Vt.numLightProbeGrids!==gl(y.state.lightProbeGridArray)?pe=!0:(Vt.outputColorSpace!==Ft||Vt.toneMapping!==_e)&&(li=!0):(pe=!0,Vt.__version=lt.version);let ke=Vt.currentProgram;(pe===!0||li===!0)&&(ke=li===!0?qu(lt,tt,ft,Ft,_e):as(lt,tt,ft),U&&lt.isNodeMaterial&&U.onUpdateProgram(lt,ke,Vt));let qs=!1,$n=!1,ci=!1;const fe=ke.getUniforms(),Ie=Vt.uniforms;if(bt.useProgram(ke.program)&&(qs=!0,$n=!0,ci=!0),lt.id!==I&&(I=lt.id,$n=!0),qs||K!==R){bt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),fe.setValue(H,"projectionMatrix",R.projectionMatrix),fe.setValue(H,"viewMatrix",R.matrixWorldInverse);const Ce=fe.map.cameraPosition;Ce!==void 0&&Ce.setValue(H,Rt.setFromMatrixPosition(R.matrixWorld)),Kt.logarithmicDepthBuffer&&fe.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&fe.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),K!==R&&(K=R,$n=!0,ci=!0)}if(Vt.needsLights&&(We.state.sunShadowMap.length>0&&fe.setValue(H,"sunShadowMap",We.state.sunShadowMap,qt),We.state.directionalShadowMap.length>0&&fe.setValue(H,"directionalShadowMap",We.state.directionalShadowMap,qt),We.state.spotShadowMap.length>0&&fe.setValue(H,"spotShadowMap",We.state.spotShadowMap,qt),We.state.pointShadowMap.length>0&&fe.setValue(H,"pointShadowMap",We.state.pointShadowMap,qt)),ft.isSkinnedMesh){fe.setOptional(H,ft,"bindMatrix"),fe.setOptional(H,ft,"bindMatrixInverse");const ve=ft.skeleton;ve&&(ve.boneTexture===null&&ve.computeBoneTexture(),fe.setValue(H,"boneTexture",ve.boneTexture,qt))}ft.isBatchedMesh&&(fe.setOptional(H,ft,"batchingTexture"),fe.setValue(H,"batchingTexture",ft._matricesTexture,qt),fe.setOptional(H,ft,"batchingIdTexture"),fe.setValue(H,"batchingIdTexture",ft._indirectTexture,qt),fe.setOptional(H,ft,"batchingColorTexture"),ft._colorsTexture!==null&&fe.setValue(H,"batchingColorTexture",ft._colorsTexture,qt));const un=_t.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&S.update(ft,_t,ke),($n||Vt.receiveShadow!==ft.receiveShadow)&&(Vt.receiveShadow=ft.receiveShadow,fe.setValue(H,"receiveShadow",ft.receiveShadow)),(lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial)&&lt.envMap===null&&tt.environment!==null&&(Ie.envMapIntensity.value=tt.environmentIntensity),Ie.dfgLUT!==void 0&&(Ie.dfgLUT.value=g_()),$n){if(fe.setValue(H,"toneMappingExposure",E.toneMappingExposure),Vt.needsLights&&Ku(Ie,ci),Ut&&lt.fog===!0&&ot.refreshFogUniforms(Ie,Ut),ot.refreshMaterialUniforms(Ie,lt,st,Q,y.state.transmissionRenderTarget[R.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){const ve=M;let Ce=0;for(const Sn of y.state.lightProbeGridArray)Sn.texture!==null&&(ve.textures[Ce]=Sn.texture,ve.min[Ce]=Sn.boundingBox.min,ve.max[Ce]=Sn.boundingBox.max,ve.resolution[Ce]=Sn.resolution,ve.intensity[Ce]=Sn.intensity,Ce++);for(const Sn in ve)ve[Sn].length=Ce;Ie.probesSH.value=ve.textures,Ie.probesMin.value=ve.min,Ie.probesMax.value=ve.max,Ie.probesResolution.value=ve.resolution,Ie.probesIntensity.value=ve.intensity}Ur.upload(H,_l(Vt),Ie,qt)}if(lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Ur.upload(H,_l(Vt),Ie,qt),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&fe.setValue(H,"center",ft.center),fe.setValue(H,"modelViewMatrix",ft.modelViewMatrix),fe.setValue(H,"normalMatrix",ft.normalMatrix),fe.setValue(H,"modelMatrix",ft.matrixWorld),lt.uniformsGroups!==void 0){const ve=lt.uniformsGroups;for(let Ce=0,Sn=ve.length;Ce<Sn;Ce++){const Ml=ve[Ce];Et.update(Ml,ke),Et.bind(Ml,ke)}}return ke}function Ku(R,tt){R.ambientLightColor.needsUpdate=tt,R.sunLights.needsUpdate=tt,R.sunLightShadows.needsUpdate=tt,R.directionalLights.needsUpdate=tt,R.directionalLightShadows.needsUpdate=tt,R.pointLights.needsUpdate=tt,R.pointLightShadows.needsUpdate=tt,R.spotLights.needsUpdate=tt,R.spotLightShadows.needsUpdate=tt,R.rectAreaLights.needsUpdate=tt,R.hemisphereLights.needsUpdate=tt}function Zu(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(R,tt,_t){const lt=Gt.get(R);lt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),Gt.get(R.texture).__webglTexture=tt,Gt.get(R.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:_t,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,tt){const _t=Gt.get(R);_t.__webglFramebuffer=tt,_t.__useDefaultFramebuffer=tt===void 0},this.setRenderTarget=function(R,tt=0,_t=0){Z=R,F=tt,z=_t;let lt=null,ft=!1,Ut=!1;if(R){const Ft=Gt.get(R);if(Ft.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(H.FRAMEBUFFER,Ft.__webglFramebuffer),ut.copy(R.viewport),ht.copy(R.scissor),St=R.scissorTest,bt.viewport(ut),bt.scissor(ht),bt.setScissorTest(St),I=-1;return}else if(Ft.__webglFramebuffer===void 0)qt.setupRenderTarget(R);else if(Ft.__hasExternalTextures)qt.rebindTextures(R,Gt.get(R.texture).__webglTexture,Gt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const te=R.depthTexture;if(Ft.__boundDepthTexture!==te){if(te!==null&&Gt.has(te)&&(R.width!==te.image.width||R.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(R)}}const kt=R.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Ut=!0);const Qt=Gt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Qt[tt])?lt=Qt[tt][_t]:lt=Qt[tt],ft=!0):R.samples>0&&qt.useMultisampledRTT(R)===!1?lt=Gt.get(R).__webglMultisampledFramebuffer:Array.isArray(Qt)?lt=Qt[_t]:lt=Qt,ut.copy(R.viewport),ht.copy(R.scissor),St=R.scissorTest}else ut.copy(W).multiplyScalar(st).round(),ht.copy(Y).multiplyScalar(st).round(),St=pt;if(_t!==0&&(lt=C),bt.bindFramebuffer(H.FRAMEBUFFER,lt)&&bt.drawBuffers(R,lt),bt.viewport(ut),bt.scissor(ht),bt.setScissorTest(St),ft){const Ft=Gt.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ft.__webglTexture,_t)}else if(Ut){const Ft=tt;for(let kt=0;kt<R.textures.length;kt++){const Qt=Gt.get(R.textures[kt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+kt,Qt.__webglTexture,_t,Ft)}}else if(R!==null&&_t!==0){const Ft=Gt.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ft.__webglTexture,_t)}I=-1};function vl(R){const tt=Gt.get(R);return(tt.__readFormat!==R.format||tt.__readType!==R.type)&&(tt.__readFormat=R.format,tt.__readType=R.type,tt.__formatReadable=Kt.textureFormatReadable(R.format),tt.__typeReadable=Kt.textureTypeReadable(R.type)),tt}this.readRenderTargetPixels=function(R,tt,_t,lt,ft,Ut,Ht,Ft=0){if(!(R&&R.isWebGLRenderTarget)){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Gt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ht!==void 0&&(kt=kt[Ht]),Array.isArray(kt)&&(kt=kt[0]),kt){const Qt=bt.getBoundFramebuffer(H.READ_FRAMEBUFFER);bt.bindFramebuffer(H.READ_FRAMEBUFFER,kt);try{const te=R.textures[Ft],le=te.format,Xt=te.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ft);const ae=vl(te);if(ae.__formatReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ae.__typeReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}tt>=0&&tt<=R.width-lt&&_t>=0&&_t<=R.height-ft&&H.readPixels(tt,_t,lt,ft,it.convert(le),it.convert(Xt),Ut)}finally{bt.bindFramebuffer(H.READ_FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(R,tt,_t,lt,ft,Ut,Ht,Ft=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Gt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ht!==void 0&&(kt=kt[Ht]),Array.isArray(kt)&&(kt=kt[0]),kt)if(tt>=0&&tt<=R.width-lt&&_t>=0&&_t<=R.height-ft){const Qt=bt.getBoundFramebuffer(H.READ_FRAMEBUFFER);bt.bindFramebuffer(H.READ_FRAMEBUFFER,kt);const te=R.textures[Ft],le=te.format,Xt=te.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ft);const ae=vl(te);if(ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const be=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,be),H.bufferData(H.PIXEL_PACK_BUFFER,Ut.byteLength,H.STREAM_READ),H.readPixels(tt,_t,lt,ft,it.convert(le),it.convert(Xt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),bt.bindFramebuffer(H.READ_FRAMEBUFFER,Qt);const _e=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await th(H,_e,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,be),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ut),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(be),H.deleteSync(_e),Ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,tt=null,_t=0){const lt=Math.pow(2,-_t),ft=Math.floor(R.image.width*lt),Ut=Math.floor(R.image.height*lt),Ht=tt!==null?tt.x:0,Ft=tt!==null?tt.y:0;qt.setTexture2D(R,0),bt.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,_t,0,0,Ht,Ft,ft,Ut),bt.unbindTexture()},this.copyTextureToTexture=function(R,tt,_t=null,lt=null,ft=0,Ut=0){let Ht,Ft,kt,Qt,te,le,Xt,ae,be;const _e=R.isCompressedTexture?R.mipmaps[Ut]:R.image;if(_t!==null)Ht=_t.max.x-_t.min.x,Ft=_t.max.y-_t.min.y,kt=_t.isBox3?_t.max.z-_t.min.z:1,Qt=_t.min.x,te=_t.min.y,le=_t.isBox3?_t.min.z:0;else{const fe=Math.pow(2,-ft);Ht=Math.floor(R.width*fe),Ft=Math.floor(R.height*fe),R.isDataArrayTexture?kt=_e.depth:R.isData3DTexture?kt=Math.floor(_e.depth*fe):kt=1,Qt=0,te=0,le=0}lt!==null?(Xt=lt.x,ae=lt.y,be=lt.z):(Xt=0,ae=0,be=0);const ge=it.convert(tt.format),ze=it.convert(tt.type);let Vt;tt.isData3DTexture?(qt.setTexture3D(tt,0),Vt=H.TEXTURE_3D):tt.isDataArrayTexture||tt.isCompressedArrayTexture?(qt.setTexture2DArray(tt,0),Vt=H.TEXTURE_2D_ARRAY):(qt.setTexture2D(tt,0),Vt=H.TEXTURE_2D),bt.activeTexture(H.TEXTURE0),bt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,tt.flipY),bt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),bt.pixelStorei(H.UNPACK_ALIGNMENT,tt.unpackAlignment);const We=bt.getParameter(H.UNPACK_ROW_LENGTH),pe=bt.getParameter(H.UNPACK_IMAGE_HEIGHT),li=bt.getParameter(H.UNPACK_SKIP_PIXELS),ke=bt.getParameter(H.UNPACK_SKIP_ROWS),qs=bt.getParameter(H.UNPACK_SKIP_IMAGES);bt.pixelStorei(H.UNPACK_ROW_LENGTH,_e.width),bt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,_e.height),bt.pixelStorei(H.UNPACK_SKIP_PIXELS,Qt),bt.pixelStorei(H.UNPACK_SKIP_ROWS,te),bt.pixelStorei(H.UNPACK_SKIP_IMAGES,le);const $n=R.isDataArrayTexture||R.isData3DTexture,ci=tt.isDataArrayTexture||tt.isData3DTexture;if(R.isDepthTexture){const fe=Gt.get(R),Ie=Gt.get(tt),un=Gt.get(fe.__renderTarget),ve=Gt.get(Ie.__renderTarget);bt.bindFramebuffer(H.READ_FRAMEBUFFER,un.__webglFramebuffer),bt.bindFramebuffer(H.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Ce=0;Ce<kt;Ce++)$n&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Gt.get(R).__webglTexture,ft,le+Ce),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Gt.get(tt).__webglTexture,Ut,be+Ce)),H.blitFramebuffer(Qt,te,Qt+Ht,te+Ft,Xt,ae,Xt+Ht,ae+Ft,H.DEPTH_BUFFER_BIT,H.NEAREST);bt.bindFramebuffer(H.READ_FRAMEBUFFER,null),bt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(ft!==0||R.isRenderTargetTexture||Gt.has(R)){const fe=Gt.get(R),Ie=Gt.get(tt);bt.bindFramebuffer(H.READ_FRAMEBUFFER,O),bt.bindFramebuffer(H.DRAW_FRAMEBUFFER,P);for(let un=0;un<kt;un++)$n?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,fe.__webglTexture,ft,le+un):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,fe.__webglTexture,ft),ci?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ie.__webglTexture,Ut,be+un):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ie.__webglTexture,Ut),ft!==0?H.blitFramebuffer(Qt,te,Qt+Ht,te+Ft,Xt,ae,Xt+Ht,ae+Ft,H.COLOR_BUFFER_BIT,H.NEAREST):ci?H.copyTexSubImage3D(Vt,Ut,Xt,ae,be+un,Qt,te,Ht,Ft):H.copyTexSubImage2D(Vt,Ut,Xt,ae,Qt,te,Ht,Ft);bt.bindFramebuffer(H.READ_FRAMEBUFFER,null),bt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else ci?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(Vt,Ut,Xt,ae,be,Ht,Ft,kt,ge,ze,_e.data):tt.isCompressedArrayTexture?H.compressedTexSubImage3D(Vt,Ut,Xt,ae,be,_e.width,_e.height,kt,ge,_e.data):H.texSubImage3D(Vt,Ut,Xt,ae,be,Ht,Ft,kt,ge,ze,_e):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ut,Xt,ae,Ht,Ft,ge,ze,_e.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ut,Xt,ae,_e.width,_e.height,ge,_e.data):H.texSubImage2D(H.TEXTURE_2D,Ut,Xt,ae,Ht,Ft,ge,ze,_e);bt.pixelStorei(H.UNPACK_ROW_LENGTH,We),bt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,pe),bt.pixelStorei(H.UNPACK_SKIP_PIXELS,li),bt.pixelStorei(H.UNPACK_SKIP_ROWS,ke),bt.pixelStorei(H.UNPACK_SKIP_IMAGES,qs),Ut===0&&tt.generateMipmaps===!0&&tt.mipmapsAutoUpdate===!0&&H.generateMipmap(Vt),bt.unbindTexture()},this.initRenderTarget=function(R){Gt.get(R).__webglFramebuffer===void 0&&qt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?qt.setTextureCube(R,0):R.isData3DTexture?qt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?qt.setTexture2DArray(R,0):qt.setTexture2D(R,0),bt.unbindTexture()},this.resetState=function(){F=0,z=0,Z=null,bt.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}const wr=i=>Object.entries(i).map(([t,e])=>rn(t)+" ×"+e).join(" · "),Fc=i=>i==="fish"?q("渔夫","Fisher"):i==="ore"?q("矿工","Miner"):q("伐木工","Woodcutter"),x_=[["采集","Gather"],["厨房","Cook"],["制作","Craft"],["商店","Shop"],["心愿","Wishes"],["日历","Events"]],v_={fish:["钓到鱼","Catch a fish"],ore:["开采星矿","Mine ore"],cook:["烹饪一次","Cook a meal"],craft:["制作家具","Craft furniture"],sell:["卖出物品","Sell an item"]};function M_({ui:i,garden:t,world:e,names:n,ping:s,reset:r,still:a,note:o}){const l=document.createElement("dialog");l.id="islandLife",document.body.append(l);function c(Q,st,J,gt){const W=document.createElement(st);return gt&&(W.className=gt),W.textContent=J,Q.append(W),W}function u(Q,st,J,gt,W=!1){const Y=c(Q,"button",J);return Y.dataset.life=st,Y.disabled=W,Y.onclick=gt,Y}const f=u(i.querySelector("#islandTools"),"open",q("生活","Life"),()=>O(0)),d=c(l,"div","","lifeHead");c(d,"strong",q("月湾 · 岛上生活","Moon Bay · Island Life")),u(d,"close","×",()=>l.close()).ariaLabel=q("关闭","Close");const m=c(l,"div","","wallet"),_=c(l,"nav",""),v=x_.map((Q,st)=>u(_,"tab"+st,q(...Q),()=>O(st))),p=c(l,"div","","lifeContent"),h=c(l,"div","","lifeStatus");h.setAttribute("role","status");let x,w=0,M,b,y="",g=0,T,N=0;const E=performance.now(),D=q("保存失败，请检查浏览器存储空间","Check browser storage to save"),U=Q=>_i(x,Q);function C(Q){let st=[];const J=ii(gt=>(st=cf(gt,n,Q),!0));if(!J){f.disabled=!0,o.textContent=D;return}x=J,T=x.life.day,b=T.serial,g=Math.min(...n.map(gt=>x.life.jobs[gt].since+9e4)),st.length&&(y=st.map(gt=>ye(gt.who)+" +"+wr({[gt.id]:gt.n})).join(" · "),l.open||(o.textContent=y))}C(Date.now());function O(Q){x&&(r(),clearTimeout(M),w=Q,l.open||(C(Date.now()),l.showModal()),K(),h.textContent=y||q("所有物品自动保存在此浏览器","Items are saved in this browser."),y="",p.scrollTop=0)}l.onclose=()=>{var Q;clearTimeout(M),x&&((Q=t.refresh)==null||Q.call(t,Gn())),r()};function P(Q,st){clearTimeout(M);let J;const gt=ii(Y=>(J=uf(Y,Q,st,n),!!J));if(!gt){h.textContent=gt===!1?D:q("材料不足或奖励已领取","Missing supplies or already claimed");return}x=gt,T=x.life.day,b=T.serial,s(830);const W=p.scrollTop;K(),p.scrollTop=W,h.textContent=Q==="eat"?q("下一轮采集加成 ×","Extra yield for ")+x.life.boost+q(" 次"," gathers"):(Q==="wish"?ye(st)+q("很开心！ "," is delighted! "):"")+"✦ +"+wr(J)}const F=Q=>c(p,"p",Q);function z(Q,st){const J=c(p,"div","","lifeRow"),gt=c(J,"div","");return c(gt,"strong",Q),c(gt,"small",st),J}function Z(){const Q=c(p,"div","","activityScene");Q.innerHTML='<svg viewBox="0 0 340 124" aria-hidden="true"><circle cx="84" cy="38" r="21" fill="#ffe6b5"/><path d="M0 75L54 42L104 72L193 19L248 59L309 25L340 57V124H0Z" fill="#475982"/><path d="M0 71Q93 59 195 71T340 74V124H0Z" fill="#206888"/><path d="M0 101L39 68L71 65L130 87L76 89L66 124H0Z" fill="#3e928e"/><path d="M204 124L260 46L280 72L310 48L340 91V124Z" fill="#332d5a"/><path d="M258 95L247 67L254 56L269 83L281 61L287 81L273 98Z" fill="#8fe7fa"/><path d="M88 83H159M114 84V100M146 84V98" stroke="#e5a76d" stroke-width="6"/><path d="M35 110H55M126 117H185M175 90H213M66 78H98" stroke="#9ee9eb" stroke-width="2"/><g class="bobber"><path d="M128 78L171 44L189 96" fill="none" stroke="#ffdaa1" stroke-width="2"/><circle cx="189" cy="96" r="5" fill="#ff9868"/></g></svg>';const st=c(p,"div","","lifeActions"),J=u(st,"fish",q("抛竿","Cast line"),()=>{gt.disabled=!0,J.disabled=!0,Q.classList.add("cast"),h.textContent=q("等待浮漂下沉…","Wait for the float to dip…"),M=setTimeout(()=>{s(670),J.disabled=!1,Q.classList.add("bite"),J.textContent=q("收竿！","Reel in!"),h.textContent=q("上钩了，快收竿！","A bite! Reel it in."),J.onclick=()=>P("catch","fish"),M=setTimeout(()=>{K(),h.textContent=q("鱼游走了，再试一次吧","It got away. Try again.")},a?12e3:4600)},900+Math.random()*1500)}),gt=u(st,"mine",q("采矿","Mine"),()=>{st.replaceChildren(),Q.remove();const W=c(p,"div","","oreGrid");p.prepend(W);let Y=0,pt=-1;function xt(){let wt=(pt+1+Math.floor(Math.random()*8))%9;pt<0&&(wt=Math.floor(Math.random()*9)),pt=wt,W.replaceChildren(),h.textContent=q("点击发光的晶簇","Tap the glowing crystal")+" · "+Y+"/3";for(let ct=0;ct<9;ct++){const Dt=u(W,ct===wt?"vein":"rock",ct===wt?"✦":"◆",()=>{if(ct!==wt){h.textContent=q("这是岩石，找亮起的星星","Look for the bright star.");return}s(430+Y*118),++Y===3?P("catch","ore"):xt()});Dt.ariaLabel=ct===wt?q("晶簇","Crystal"):q("岩石","Rock")}}xt()});F(q("钓鱼等浮漂下沉再收竿。采矿连续点亮三颗星。","Reel in when the float dips. Strike three glowing crystals to mine.")),n.length&&F(n.map(W=>ye(W)+" · "+Fc(bs(W,b))).join(" / ")),x.life.boost&&F(q("料理加成剩余 ","Meal bonus left: ")+x.life.boost)}function I(){m.replaceChildren();for(const Q of["coin","fish","ore","wood","dew","dust"])c(m,"span",rn(Q)+" "+U(Q))}function K(){if(clearTimeout(M),p.replaceChildren(),I(),v.forEach((Q,st)=>Q.setAttribute("aria-pressed",String(st===w))),w===0)return Z();if(w===1||w===2){F(w===1?q("吃下料理可让每次采集多得一份，效果不能叠加。","Eat for +1 per gather. Finish one meal bonus before the next."):q("进屋选择空位摆放。收起时家具会退回背包。","Choose an empty spot inside a home. Removed pieces return to your bag."));for(const[Q,st]of Object.entries(ka)){if(w===1!==["stew","grill"].includes(Q))continue;const J=z(rn(Q)+" ×"+U(Q),wr(st));u(J,Q,q("制作","Make"),()=>P("make",Q),!Ga(x,st)),w===1&&u(J,"eat"+Q,q("吃","Eat")+" ×"+(Q==="stew"?3:5),()=>P("eat",Q),!U(Q)||!!x.life.boost)}if(w===1&&x.life.boost&&F(q("加成剩余 ","Boost left: ")+x.life.boost),w===2)for(const[Q]of Object.entries(zn))!zn[Q][2]&&!zn[Q][3]&&Q!=="coin"&&U(Q)&&F(rn(Q)+" ×"+U(Q))}else if(w===3){F(q("价格单位为月币，每次交易一件。","Prices in coins. Trade one item at a time."));for(const[Q,[,,st,J]]of Object.entries(zn)){if(!J)continue;const gt=z(rn(Q)+" ×"+U(Q),"");st&&u(gt,"buy"+Q,q("买 ","Buy ")+st,()=>P("buy",Q),U("coin")<st),u(gt,"sell"+Q,q("卖 ","Sell ")+J,()=>P("sell",Q),!U(Q))}}else if(w===4){n.length?F(q("每 90 秒工作一次，离线最多积累 6 轮。渔夫和矿工帮你额外采集一份。每实现 3 个心愿，产量 +1，最高 3。","Residents work every 90 s, up to 6 rounds away. Fishers and miners add one to matching gathers. Each 3 wishes raise work yield by one, up to 3.")):F(q("与同一伙伴相遇两场梦并达到 5 ♥，即可入住。","Reach 5 ♥ with a friend in two dreams to welcome them home."));for(const Q of n){const st=Hc(Q,b),J=T.wishes.includes(Q),gt=z(ye(Q)+" · "+Fc(bs(Q,b))+"　♡ "+(x.life.thanks[Q]||0),J?q("谢谢你的礼物！","Thanks for the gift!"):q("今天我想要","Today I’d love ")+rn(st)+" ×1");u(gt,"wish-"+Q,J?"✓":q("赠送","Give"),()=>P("wish",Q),J||!U(st))}}else{const{tasks:Q,season:st,festival:J}=Ji(Date.now()),[gt,W,Y,pt]=st,xt=x.life.festivals.includes(J),wt=z("✧ "+q(W,Y),wr(pt)+" → "+rn(gt)+" +15 "+rn("coin"));u(wt,"festival",xt?"✓":q("兑换","Redeem"),()=>P("season",J),xt||!Ga(x,pt)),F(q("每年 3、6、9、12 月换季，限定灯可在室内摆放。每日任务于本地午夜刷新。","Seasons change in March, June, September and December. Place the special lamp indoors. Daily tasks reset at local midnight."));for(const ct of Q){const Dt=T.claimed.includes(ct),Mt=z(q(...v_[ct]),"+6 "+rn("coin")+" · +1 "+rn("wood"));u(Mt,"claim"+ct,Dt?"✓":q("领取","Claim"),()=>P("daily",ct),Dt||!T.progress[ct])}}}const ut=new Ne;e.add(ut);const ht=new Ne,St=new Ne;ut.add(ht,St);function et(Q,st,J,gt,W,Y,pt=!1){const xt=new ue(st,pt?new Re({color:J}):new an({color:J}));return xt.position.set(gt,W,Y),Q.add(xt),xt}for(let Q=0;Q<6;Q++)et(ht,new Kn(1,.12,.3),Q%2?12028526:8477012,0,.04,Q*.32-.4);for(const Q of[-.41,.41])et(ht,new Ue(.06,.07,1.4,8),8409159,Q,.06,.92),et(ht,new Ve(.105,9,7),16768904,Q,.78,.92,!0);for(let Q=0;Q<7;Q++){const st=Q*2.39,J=et(St,new xe(.22+Q*.024),Q%2?7859967:6576263,.41*Math.cos(st),.31,.4*Math.sin(st),Q%2);J.scale.y=1.7,J.rotation.z=Math.cos(st)*.34}function at(){var J,gt;const Q=Date.now();if(x&&!f.disabled&&Q>=N&&(N=Q+1e3,Q>=g||Ji(Q).serial!==b)&&!((J=t.drag)!=null&&J.active)){const W=b;C(Q),l.open&&W!==b?O(w):l.open?(I(),w!==0&&K(),h.textContent=y):x&&((gt=t.refresh)==null||gt.call(t,x))}ut.visible=t.inside<0;const st=t.radius;ht.position.set(-st*.69,0,st*.67),ht.rotation.y=-.78,St.position.set(st*.78,0,st*.56)}function At(Q,st){if(!x||t.inside>=0||Math.floor((st-E)/1e3)%18<13)return;const J=bs(Q,b),gt=J==="fish"?ht.position:St.position;return J==="wood"?[0,1,-t.radius*.84]:[gt.x*.9,1.18,gt.z*.9]}return{tap(Q){if(!ut.visible||f.disabled)return!1;const st=Q.intersectObjects(ut.children,!0)[0];return st?(O(0),l.querySelector(st.object.parent===ht?"[data-life=fish]":"[data-life=mine]").click(),!0):!1},get active(){return l.open},show:O,update:at,target:At,dispose(){clearTimeout(M),l.onclose=null,l.remove()}}}function S_({world:i,cam:t,ui:e,room:n,keys:s,joy:r,reset:a,garden:o,sun:l,stars:c,still:u,terrain:f,rim:d,woods:m,moon:_,make:v,note:p}){const h=document.createElement("div");h.id="islandTools",e.querySelector("output").after(h);const x=["walk","sky","weather"].map(Y=>{const pt=document.createElement("button");return pt.dataset.action=Y,h.append(pt),pt}),[w,M,b]=x;M.title=q("切换时段，↻ 表示自动","Change time · ↻ means automatic"),b.title=q("切换天气，↻ 表示自动","Change weather · ↻ means automatic"),w.disabled=!o.walk;const y=new X(0,1.37,3.55),g=new X,T=new X(0,1,0);let N=0,E=-.15,D=performance.now(),U=-1,C=-1,O="",P=0,F=0;const z=()=>Math.floor(Date.now()/6e4)%4,Z=[q("晨曦","Dawn"),q("白昼","Day"),q("黄昏","Dusk"),q("夜晚","Night")],I=[15645074,8441582,10971810,1381440].map(Y=>new Jt(Y)),K=[q("晴","Clear"),q("雨","Rain"),q("雪","Snow")],ut=v(new ts(36,64),2251143,0,-.56,0);ut.rotation.x=-Math.PI/2;const ht=[];for(let Y=0;Y<4;Y++){const pt=v(new sl(1,1.008,96),8781814,0,-.535,0,!0);pt.rotation.x=-Math.PI/2,pt.material.transparent=!0,ht.push(pt)}const St=new Float32Array(540);for(let Y=0;Y<St.length;Y++)St[Y]=Math.random()*18-9;const et=new we;et.setAttribute("position",new vn(St,3));const at=new yu(et,new jo({color:15137279,size:.056,transparent:!0,opacity:.78}));i.add(at);const At=new Yr(new Ve(1,10,7),new Re({color:16772572,transparent:!0,opacity:.52,depthWrite:!1}),48),Q=new de;for(let Y=0;Y<48;Y++){const pt=Math.floor(Y/4),xt=pt*2.4,wt=15+pt%3*2,ct=Y%4;At.setMatrixAt(Y,Q.makeScale(1.9,.36+ct%3*.32,1.1).setPosition(Math.sin(xt)*wt+ct*.97,2+pt%5*.82,Math.cos(xt)*wt))}const st=new Yr(new ri(1,1),new Re({color:11335167,transparent:!0,opacity:.49}),380);for(let Y=0;Y<380;Y++){const pt=4.55+Y*17%83/5;st.setMatrixAt(Y,Q.makeRotationX(-Math.PI/2).scale(new X(.08+Y%8*.08,.028,1)).setPosition(Math.sin(Y*2.4)*pt,-.51,Math.cos(Y*2.4)*pt))}i.add(At,st);const J=[ut,...ht,at,At,st],gt=i.children.find(Y=>Y.isHemisphereLight);w.onclick=()=>{a(),o.walk(),o.walking&&(N=0,E=-.12,y.set(0,1.35,o.radius-.41),o.blocked(y.x,y.z)&&y.set(0,1.35,0)),p.textContent=o.walking?q("摇杆或 WASD 移动 · 拖动环顾 · 点房屋进入","Stick or WASD to move · Drag to look · Tap a home"):q("直接拖动物件 · 点选旋转","Drag items to move · Tap to rotate")},M.onclick=()=>{U=U===-1?(P+1)%4:U===z()?-1:(U+1)%4},b.onclick=()=>{C=C===-1?(F+1)%3:C===Math.floor(Date.now()/9e4)%3?-1:(C+1)%3};function W(Y){const pt=Math.min(.08,(Y-D)/1e3);D=Y;const xt=o.inside>=0,wt=o.walking;P=U<0?z():U,F=C<0?Math.floor(Date.now()/9e4)%3:C;const ct=[xt,wt,P,F,U,C,o.radius].join("/");if(ct!==O){O=ct,n.classList.toggle("islandWalk",wt),e.classList.toggle("roaming",wt),w.textContent=wt?q("俯视","Overview"):q("漫游","Walk"),M.textContent=(U<0?"↻ ":"")+Z[P],b.textContent=(C<0?"↻ ":"")+K[F],h.hidden=xt,e.querySelector("h2").textContent="✧ "+(xt?o.cabin.id==="cottage"?q("松果屋","Pine Lodge"):q("观星塔","Star Tower"):q("月湾小岛","Moon Bay Island"))+" ✧",ut.material.color.set([5020602,3515050,5925023,1520745][P]),At.material.color.set([16769206,16775152,16162230,5722765][P]);for(const Rt of[...f,...J])Rt.visible=!xt;at.visible=!xt&&F>0,at.material.size=F===1?.042:.091,c.visible=!xt&&P!==1;const Mt=o.radius/4.3;d.forEach(Rt=>Rt.scale.set(Mt,Rt.geometry.type==="TorusGeometry"?Mt:1,Mt)),m.forEach(Rt=>{var Ct;(Ct=Rt.userData).original??(Ct.original=Rt.position.clone()),Rt.position.x=Rt.userData.original.x*Mt*1.09,Rt.position.z=Rt.userData.original.z*Mt*1.09}),l.intensity=xt?2.6:[1.9,2.45,1.7,1.32][P],l.color.set(xt?16770748:[16766362,16775135,16755846,10466815][P]),gt.intensity=xt?2:F?1.48:1.9,_.material.color.set(P===1?16772511:16770762),i.fog.density=xt?.007:(F===1?.033:.016)*(wt?1:1/Mt);for(const Rt of f)(Rt===_||Rt.userData.celestial)&&(Rt.position.z=-o.radius-2.2)}i.background.lerp(xt?I[3]:I[P],u?1:1-Math.exp(-pt*2.5)),i.fog.color.copy(i.background);const Dt=u?0:Y/1e3;if(!wt&&!xt&&!o.editing){const Mt=u?0:Math.sin(Y/9500)*.085;_.rotation.y=Mt}if(At.rotation.y=Dt*.009,st.rotation.y=Dt*.012,st.material.opacity=.33+.15*Math.sin(Dt*1.93),ht.forEach((Mt,Rt)=>{const Ct=(Dt*.17+Rt*.25)%1;Mt.scale.setScalar(o.radius+.2+Ct*3),Mt.material.opacity=.5*(1-Ct)}),at.visible&&!u){for(let Mt=1;Mt<St.length;Mt+=3)St[Mt]-=pt*(F===1?7:1.2),St[Mt]<-.5&&(St[Mt]+=9);et.attributes.position.needsUpdate=!0,at.rotation.y=Dt*(F===1?.04:.12)}if(t.aspect=innerWidth/innerHeight,t.clearViewOffset(),t.fov=wt?71:42,wt){const Mt=Rt=>Number(s.has(Rt));N+=pt*1.85*(Mt("ArrowLeft")-Mt("ArrowRight")),g.set(r.x+Mt("KeyD")-Mt("KeyA"),0,r.y+Mt("KeyS")-Mt("KeyW")+Mt("ArrowDown")-Mt("ArrowUp")).clampLength(0,1).applyAxisAngle(T,N).multiplyScalar(pt*2.7);for(const Rt of["x","z"])y[Rt]+=g[Rt],(Math.hypot(y.x,y.z)>o.radius-.16||o.blocked(y.x,y.z))&&(y[Rt]-=g[Rt]);t.position.copy(y),t.rotation.set(E,N,0,"YXZ")}else{const Mt=xt||o.editing,Rt=xt?3.6:o.radius+.23,Ct=Mt?Math.max(2*Rt/(.66*t.aspect),Rt*5.5):Math.max(10,8.65/t.aspect)*o.radius/4.3,Zt=Mt?1.045:.39;t.position.set(0,(Mt?.55:1)+Ct*Math.sin(Zt),Ct*Math.cos(Zt)),t.lookAt(0,Mt?.55:1,0),innerHeight<=550&&t.aspect>1?t.setViewOffset(innerWidth,innerHeight,innerWidth*.21,0,innerWidth,innerHeight):Mt&&t.setViewOffset(innerWidth,innerHeight,0,innerHeight*.055,innerWidth,innerHeight)}t.updateProjectionMatrix(),t.updateMatrixWorld()}return{frame:W,look(Y,pt){N-=Y*.005,E=Os.clamp(E-pt*.005,-1.1,1.15)},activity(Y,pt){var xt;return o.inside>=0?((xt=o.cabin.room)==null?void 0:xt.find(ct=>(ct==null?void 0:ct.id)===(P===3?"bed":P===1?"desk":"seat")))?P===3?q("在云朵床上打盹","is napping on the cloud bed"):P===1?q("正在绘制星图","is charting the stars"):q("在贝壳椅上休息","is resting in the shell chair"):q("正在房间里探险","is exploring the room"):F===1?q("在听雨声","is listening to the rain"):F===2?q("在追逐小雪花","is chasing snowflakes"):P===3?q("在数星星","is counting stars"):Y%2?q("正在海边散步","is strolling by the sea"):q("在寻找今天的第一束花","is looking for flowers")},routine(Y,pt){var xt;if(o.inside>=0){const wt=((xt=o.cabin.room)==null?void 0:xt.filter(Boolean))||[],ct=wt.find(Dt=>Dt.id===(P===3?"bed":P===1?"desk":"seat"))||wt[Y%wt.length];return ct?[ct.pos[0]+(Y%2?.34:-.34)+Math.sin((ct.angle||0)*Math.PI/4)*.43,P===3?.82:1.14,ct.pos[1]+Math.cos((ct.angle||0)*Math.PI/4)*.43+Y%3*.39]:[Math.sin(Y*2.4)*1.67,.92,Math.cos(Y*2.4)*1.5]}if(F===2&&Math.floor(pt/6e3)%4===3){const wt=Y*2.4+(u?0:pt/1800);return[Math.sin(wt)*o.radius*.65,1.3+.24*Math.sin(wt*3),Math.cos(wt)*o.radius*.65]}if(o.plots&&(P===3||F===1)&&Math.floor((pt+Y*750)/6e3)%4!==1){const wt=o.plots[0].flatMap((ct,Dt)=>ct?[Dt]:[]);if(wt.length){const[ct,Dt]=Tr({plots:o.plots},0,wt[Y%wt.length]),Rt=(o.plots[0][wt[Y%wt.length]].angle||0)*Math.PI/4;return[ct+Math.sin(Rt)*.96+(Y%2?.42:-.42),.54,Dt+Math.cos(Rt)*.96]}}},dispose(){n.classList.remove("islandWalk"),a()}}}function Oc(i,t){const e=(a,o,l,c,u,f,d,m=!1)=>{const _=new ue(new Kn(c,u,f),m?new Re({color:d}):new an({color:d,roughness:.6}));return i.add(_),_.position.set(a,o,l),_};if(t==="room"||t==="tower"){for(let o=0;o<12;o++)e(0,-.09,o*.5-2.75,6,.18,.49,o%2?9791323:8937812);const a=t==="tower"?3557748:7030879;for(const o of[-2,2])e(o,1.42,-3,2,2.84,.12,a);for(const o of[.4,2.62])e(0,o,-3,2,o<1?.8:.42,.1,a);e(0,1.6,-3.08,2,1.64,.05,t==="tower"?7912959:16760455,!0);for(const o of[-1,1]){const l=t==="tower"?4343428:12341871;for(let c=0;c<3;c++)e(o*(1.01+c*.112),1.54,-2.85,.145,1.95-c*.08,.11,l).rotation.z=o*.065;e(o*1.13,1.22,-2.75,.41,.08,.09,16435324),e(o*2,1.72,-2.85,.24,.47,.19,16766064,!0);for(const c of[1.47,1.98])e(o*2,c,-2.85,.33,.08,.28,16435324);e(o*2,2.36,-2.84,.032,.72,.035,16435324);for(let c=0;c<5;c++)e(1.4*o,.038,-.45+c*.43,.18,.03,.055,15052704)}e(0,.81,-2.87,2.65,.11,.35,8867659);for(const o of[-1,0,1])e(o,1.62,-2.99,.07,1.7,.12,16435324);e(0,1.6,-3,2,.06,.13,16435324);for(const o of[-3,3])e(o,.32,0,.1,.64,6,a),e(o,.68,0,.16,.07,6,16435324),e(o,1.42,-3,.17,2.86,.19,8867659);e(0,2.87,-3,6.2,.13,.2,16435324),e(0,.012,.4,2.75,.022,2.3,4279684);for(const o of[-1,1])e(o*1.28,.03,.4,.035,.01,2.2,16435324)}else if(t==="orrery"||t==="tree"){e(0,.08,0,.55,.16,.55,4337745),e(0,.19,0,.45,.08,.45,16435324),e(0,.57,0,.09,.76,.09,16435324);const a=(o,l,c,u,f)=>{const d=new ue(o,new Re({color:l}));return d.position.set(c,u,f),i.add(d),d};if(t==="orrery"){a(new Ve(.15,16,10),16771764,0,.95,0);for(let o=0;o<3;o++){const l=.26+o*.09,c=a(new Pe(l,.014,6,36),16435324,0,.95,0);c.rotation.set(.45+o*.52,o*.84,o*.3);const u=a(new Ve(.052,10,8),[16751055,8253183,10983935][o],0,0,0);c.add(u),u.position.set(l*Math.cos(o*2),l*Math.sin(o*2),0)}}else for(let o=0;o<14;o++){const l=o*2.4,c=.4-o*.023,u=.68+o*.061,f=e(0,u-.1,0,.034,.034,.034,16435324),d=new X(Math.cos(l)*c,u-.65,Math.sin(l)*c);f.position.copy(d).multiplyScalar(.5),f.position.y+=.65,f.scale.y=d.length()/.034,f.quaternion.setFromUnitVectors(new X(0,1,0),d.clone().normalize()),a(new xe(.12),[8388590,13020415,16763114][o%3],d.x,u,d.z).scale.y=1.65}}else if(t==="tank"){e(0,.27,0,1.12,.54,.59,4337745),e(0,.84,0,1.08,.61,.52,1674665,!0);for(const a of[.54,1.16])e(0,a,0,1.14,.06,.61,16435324);for(const a of[-.52,.52])e(a,.84,.27,.045,.61,.045,16435324);for(let a=0;a<3;a++){const o=a*.29-.26,l=.78+.13*Math.sin(a*3.8);e(o,l,.278,.18,.09,.025,16767879,!0),e(o-.11,l,.28,.062,.062,.026,16748169,!0).rotation.z=.78}}else if(t==="clock"){e(0,.7,0,.61,1.4,.47,8867659),e(0,.4,.24,.26,.52,.04,4337745),e(0,.46,.28,.022,.43,.02,16435324),e(0,.29,.28,.13,.13,.03,16435324).rotation.z=.78,e(0,1.43,0,.71,.11,.52,16435324);const a=new ue(new ts(.246,24),new Re({color:16770493}));a.position.set(0,1.04,.25),i.add(a),e(0,1.11,.27,.033,.16,.02,4337745),e(.06,1.04,.27,.145,.033,.02,4337745)}else if(t==="bed")e(0,.22,0,1.04,.4,1.35,8867659),e(0,.49,0,1.08,.2,1.36,16773338),e(0,.64,.19,1.1,.15,.9,8094669),e(0,.65,-.46,.77,.18,.32,16767715),e(0,.52,-.68,1.12,.92,.09,16435324);else if(t==="desk"){e(0,.69,0,1.09,.12,.77,8867659);for(const a of[-.44,.44])for(const o of[-.3,.3])e(a,.35,o,.09,.7,.09,16435324);e(0,.76,0,.73,.025,.45,16768409),e(.17,.78,0,.27,.018,.28,5204372).rotation.y=.55}else if(t==="shelf"){e(0,.88,-.17,1.19,1.76,.13,4337745);for(const a of[-.61,.61])e(a,.88,0,.08,1.76,.41,8867659);for(let a=0;a<4;a++)if(e(0,.1+a*.53,0,1.32,.09,.42,16435324),a<3)for(let o=0;o<6;o++)e(-.47+.18*o,.34+a*.53,.05,.157,.33+o%3*.05,.28,[10016712,13260656,4351896][(a+o)%3])}else if(t==="seat"){e(0,.24,0,.69,.46,.62,4337745),e(0,.51,0,.7,.14,.62,16030632);for(let a=-2;a<=2;a++)e(.14*a,.77,-.29,.145,.66-.06*Math.abs(a),.16,16760753).rotation.z=-a*.095}else{e(0,.07,0,.42,.14,.42,8867659),e(0,.59,0,.08,1.16,.08,16435324);const a=new ue(new Ve(.29,18,12),new Re({color:16770469}));if(t!=="light"){const l={winter:10678271,spring:16752076,summer:4386748,fall:16745545}[t];a.material.color.setHex(l);for(let c=0;c<6;c++)e(.27*Math.cos(c*1.047),1.22+.27*Math.sin(c*1.047),0,.124,.124,.11,l,!0).rotation.z=.78}a.position.y=1.22,i.add(a);const o=new ue(new Pe(.36,.025,6,24),new Re({color:16435324}));o.position.y=1.22,o.rotation.x=1.1,i.add(o)}}function y_(i,t,e,n){let s;function r(l,c){const u=l.intersectObjects(i.children,!0).find(_=>{var v;return(v=_.object.parent)==null?void 0:v.userData.handle});if(!u)return;const f=u.object.parent,[d,m]=f.userData.handle;s={group:f,row:d,i:m,inside:c,plane:new Tn(new X(0,1,0),-u.point.y),offset:f.position.clone().sub(u.point),origin:f.position.clone()}}function a(l,c){if(!s)return;const u=l.ray.intersectPlane(s.plane,new X);if(!u)return;u.add(s.offset);const f=[u.x,u.z].map(d=>Math.round(d*100)/100);s.valid=Or(c,s.row,s.i,f,s.inside),s.group.position.set(f[0],s.valid?0:.24,f[1]),s.to=f,t(s.valid?q("松开放置","Release to place"):q("此处放不下，松开撤回","No space here. Release to undo."))}function o(l){if(!s)return!1;const{row:c,i:u,group:f,inside:d,to:m,origin:_,valid:v}=s;return f.position.copy(_),s=null,!l&&v?(n(c,u),e(p=>{if(!Or(p,c,u,m,d))return!1;const h=d<0?p.plots[c][u]:p.plots[0][d].room[u];return h?(h.pos=m,!0):!1},q("已移动","Moved"))):l||t(q("已放回原位","Returned to the original spot")),!0}return{start:r,move:a,finish:o,get active(){return!!s}}}function b_({ui:i,note:t,world:e,make:n,orb:s,glow:r,dispose:a,ping:o,pets:l,routeWeek:c}){const u=i.querySelector("section"),f=document.createElement("output");f.id="supplies",i.querySelector("div").after(f);const d=document.createElement("div"),m=document.createElement("div");d.id="projects",m.id="workbench",u.prepend(d,m);const _=[q("建屋","Build"),q("花圃","Plant"),q("装饰","Decor"),q("奇遇","Tales")];let v=-1,p=0,h,x=!1,w=-1,M=-1,b=-1,y=!1;const g=()=>v>=0&&v<3||b>=0,T=new Ne;e.add(T);const N=q("收集梦境碎片、穿越星门或完成剧情，带回更多材料。","Collect fragments, cross gates or finish a dream for supplies."),E=q("无法保存，请检查浏览器存储空间。","Check your browser storage to save."),D=W=>t.textContent=W;try{h=Gn()}catch{x=!0,D(E)}const U=(W,Y,pt,xt)=>{const wt=document.createElement("button");return wt.textContent=Y,wt.onclick=pt,xt&&(wt.dataset.action=xt),W.append(wt),wt},C=_.map((W,Y)=>U(d,W,()=>{v=v===Y?-1:Y,p=0,v>=0&&v<3&&(p=Math.max(0,h.plots[v].findIndex(pt=>!pt))),et(),at()},"tab"+Y));if(x)return d.hidden=!0,h={level:0},{update(){},target(){},tap(){},feast(){},inside:-1,radius:4.3};const O=document.createElement("button");O.id="starterTask",u.prepend(O);const P=qc(u,c,W=>{h=W,et()}),F=u.querySelector(".weekBtn"),z=mf(h);z&&D(z),O.onclick=()=>{const W=Rr(h);W<0||(W===2&&(v=3,p=0),St(Y=>_f(Y,W),[q("松果屋建好了！","Your lodge is ready!"),q("窗台上多了一封信。","A letter appeared on the sill."),q("已领取 20 月币和 3 星砂！","Received 20 coins and 3 dust!")][W]))};const Z=y_(T,D,St,(W,Y)=>{v=W,p=Y}),I=U(d,"",()=>{v=v===4?-1:4,et(),at()},"expand"),K=W=>{b=W,v=0,p=0,y=!1,et(),at(),D(q("拖动家具摆放，点击选中","Drag furniture to place it. Tap to select."))};function ut(){b=-1,v=-1,y=!1,et(),at(),D(q("返回小岛","Back on the island"))}const ht=W=>q(vs[W][1],vs[W][2]);function St(W,Y){const pt=ii(W);if(!pt){D(pt===!1?E:N);return}h=pt,o(784),D(Y),et(),at()}function et(){var Ct,Zt;Z.finish(!0);const W=Rr(h);if(F.hidden=W>=0||b>=0||v>=0,F.hidden||P(h),O.hidden=b>=0||v>=0||W<0,W>=0&&(O.textContent=xf(W,h)),d.hidden=b>=0,i.classList.toggle("interior",b>=0),I.textContent=q("扩建","Grow"),f.textContent=Ju.map((Tt,Lt)=>["♧","◊","✧"][Lt]+" "+q(...Tt)+" "+h.bag[Lt]).join("　"),C.forEach((Tt,Lt)=>Tt.setAttribute("aria-pressed",String(Lt===v))),C[3].textContent=_[3]+" "+h.events.length+"/3",m.replaceChildren(),m.hidden=v<0,u.classList.toggle("working",v>=0),v<0)return;const Y=document.createElement("div");m.append(Y);function pt(Tt){p=(p+Tt+xt)%xt,et(),at()}const xt=b>=0?Sl.length:v===4?1:v===3?ea.length:h.plots[v].length;U(Y,"‹",()=>pt(-1),"prev").ariaLabel=q("上一个","Previous");const wt=document.createElement("strong");Y.append(wt),wt.textContent=v===4?q("岛屿","Island")+" Lv."+(1+(h.level||0)):(b>=0?q("家具","Furniture"):_[v])+"　"+(p+1)+" / "+xt,U(Y,"›",()=>pt(1),"next").ariaLabel=q("下一个","Next"),U(Y,"×",()=>{if(b>=0)return ut();v=-1,et(),at()},"close").ariaLabel=q("关闭","Close");const ct=document.createElement("small");if(m.append(ct),v===4){Y.querySelectorAll("button").forEach((Lt,H)=>Lt.hidden=H<2);const Tt=$u[h.level||0];ct.textContent=Tt?q("增加一栋房屋、一块花圃和一件装饰的空间","Adds space for a home, a garden bed and a decoration."):q("已扩建到最大面积","Your island is fully expanded."),Tt&&(U(m,q("扩建 · ","Expand · ")+wi(Tt),()=>St(ju,q("新岸线升起了！","A new shoreline rises!")),"grow").disabled=Tt.some((Lt,H)=>Lt>h.bag[H]));return}const Dt=()=>U(m,q("↻ 旋转","↻ Rotate"),()=>St(Tt=>{const Lt=b>=0?Tt.plots[0][b].room[p]:Tt.plots[v][p];return Lt?(Lt.angle=((Lt.angle||0)+1)%8,!0):!1},q("已旋转 45°","Rotated 45°")),"rotate");if(b>=0){const Tt=h.plots[0][b],Lt=(Ct=Tt.room)==null?void 0:Ct[p];if(ct.textContent=ht(Tt.id)+" · "+(Lt?q(...Yi[Lt.id]):q("选择家具后拖动摆放","Choose a piece, then drag to place.")),Lt)Dt(),U(m,q("收起","Remove"),()=>St(H=>{const re=H.plots[0][b].room[p];return re?(Yi[re.id][3]&&xi(H,re.id,1),H.plots[0][b].room[p]=null,!0):!1},q("已收起","Removed")),"remove");else for(const[H,re]of Object.entries(Yi))re[3]&&!_i(h,H)||U(m,q(...re),()=>St(Wt=>{var jt;const Kt=(jt=Wt.plots[0][b]).room??(jt.room=Array(Sl.length).fill(null)),bt=tf(Wt,0,p,b,H);if(Kt[p]||!bt)return!1;if(re[3]){if(!_i(Wt,H))return!1;xi(Wt,H,-1)}return Kt[p]={id:H,pos:bt},!0},q("已摆放","Placed")),H);U(m,q("出门","Outside"),ut,"outside");return}if(v===3){const Tt=h.events.find(re=>re.which===p),Lt=ea[p],H=[q("建好房屋，等伙伴回家休息。","Build a home and wait for a resident to rest."),q("留一朵盛开的花，等伙伴来访。","Leave a flower in bloom for a visitor."),q("摆放装饰，等两位伙伴相聚。","Place a decoration and let two friends meet.")];ct.textContent=Tt?Tt.actors.map(ye).join(" × ")+" · "+q(Lt[0],Lt[1])+" — "+q(Lt[2],Lt[3])+" +"+wi(Lt[4]):"◇ "+H[p];return}const Mt=h.plots[v][p];function Rt(Tt,Lt,H){return U(m,Lt,()=>St(re=>Oa(re,v,p,Tt),H),Tt)}if(Mt)if(v===1){ct.id="growing";const Tt=ui(Mt);ct.textContent=ht(Mt.id)+" · "+(Tt?q("盛开","In bloom"):Math.ceil((Mt.due-Date.now())/1e3)+" s")+(Mt.tended?q(" · 伙伴照料 −15 秒"," · Tended −15 s"):"");const Lt="+"+wi(Mt.id==="lily"?[0,3,1]:[2,1,1]);Tt?Rt("harvest",q("收获 ","Harvest ")+Lt,Lt):Rt("water",Mt.water?q("已浇水","Watered"):q("浇水 −30 秒","Water −30 s"),q("嫩芽舒展开了。","The leaves unfurl.")).disabled=!!Mt.water}else{const Tt=wi(vs[Mt.id][3]);if(ct.textContent=ht(Mt.id)+" · "+q("拖动或点空地移动","Drag or tap empty ground"),Dt(),v===0&&U(m,q("进屋","Enter"),()=>K(p),"enter"),(Zt=Mt.room)!=null&&Zt.some(Boolean)){ct.textContent+=q(" · 拆除前请收起家具"," · Remove furniture before reclaiming");return}Rt("store",q("拆回材料 ","Reclaim ")+Tt,"+"+Tt)}else{ct.textContent=N;for(const[Tt,[Lt,,,H]]of Object.entries(vs)){if(Lt!==v)continue;const re=Rt(Tt,ht(Tt)+" · "+wi(H),ht(Tt)+" ✧ "+q("已放置","Placed"));re.disabled=H.some((Wt,Kt)=>h.bag[Kt]<Wt)}}}function at(){var Dt;if(a(T),T.clear(),b>=0){const Mt=h.plots[0][b],Rt=new Ne;T.add(Rt),Oc(Rt,Mt.id==="cottage"?"room":"tower");for(const Ct of[-2,2])r(Rt,16758384,1.7,1.68,.74).position.set(Ct,1.68,-2.72);(Dt=Mt.room)==null||Dt.forEach((Ct,Zt)=>{if(!Ct)return;const Tt=new Ne;if(T.add(Tt),Tt.position.set(Ct.pos[0],0,Ct.pos[1]),Tt.rotation.y=(Ct.angle||0)*Math.PI/4,Tt.userData.handle=[0,Zt],Oc(Tt,Ct.id),Ct.id==="light"&&r(Tt,16764800,1.6,1.2,.76),Zt===p){const Lt=new ue(new Pe(Yi[Ct.id][2],.025,6,32),new Re({color:7929855}));Lt.rotation.x=Math.PI/2,Lt.position.y=.065,Tt.add(Lt)}});return}let W,Y=null;const pt=Mt=>(Mt.userData.plot=Y,W?(Mt.position.sub(W.position),W.add(Mt)):T.add(Mt),Mt),xt=(...Mt)=>pt(s(...Mt)),wt=(Mt,Rt,Ct,Zt,Tt,Lt)=>pt(n(new Ue(Zt,Zt*1.15,Tt,10),Lt,Mt,Rt,Ct)),ct=16763765;h.plots.forEach((Mt,Rt)=>Mt.forEach((Ct,Zt)=>{const[Tt,Lt]=Tr(h,Rt,Zt);W=new Ne,T.add(W),W.position.set(Tt,0,Lt),W.rotation.y=((Ct==null?void 0:Ct.angle)||0)*Math.PI/4,Ct&&(W.userData.handle=[Rt,Zt]),Y=[Rt,Zt];const H=h.plots[Rt][Zt],re=Rt===v&&Zt===p;if((re||!H&&v===Rt)&&(pt(n(new Pe([.87,.53,.52][Rt],re?.045:.015,5,32),re?8454143:ct,Tt,.09,Lt,!0)).rotation.x=Math.PI/2),!!H)if(Rt===0){const Wt=H.id==="observatory",Kt=Wt?1.82:1.16;wt(Tt,Kt/2,Lt,.64,Kt,Wt?5334686:11693157);for(const jt of[.1,Kt])wt(Tt,jt,Lt,.71,.085,ct);if(Wt)xt(.71,3575219,Tt,Kt,Lt).scale.y=1.03,pt(n(new Pe(.53,.035,6,28),ct,Tt,Kt+.69,Lt,!0)).rotation.z=.5;else for(let jt=0;jt<3;jt++)pt(n(new Xn(1-.2*jt,.86,10),[4732788,8474777,13137308][jt],Tt,Kt+.39+jt*.33,Lt));xt(.095,ct,Tt,Kt+1.51,Lt,!0);const bt=xt(.3,ct,Tt,.38,Lt+.62,!0);bt.scale.set(.8,1.55,.4),r(bt,ct,1.9,0,.8);for(const jt of[-.46,.46])xt(.11,ct,Tt+jt,Kt-.29,Lt+.46,!0)}else if(Rt===1){wt(Tt,.08,Lt,.44,.17,9918068);const Wt=ui(H),Kt=H.id==="lily",bt=Wt?.77:H.water?.52:.33;wt(Tt,bt/2,Lt,.04,bt,6344864);for(const qt of[-1,1])xt(.19,5952660,Tt+qt*.15,.28,Lt).scale.set(1,.4,.52);const jt=Kt?16756191:8584683;if(Wt)for(let qt=0;qt<6;qt++){const L=qt*Math.PI/3,A=xt(.138,jt,Tt+Math.cos(L)*.21,bt+Math.sin(L)*.19,Lt,!0);A.scale.set(Kt?1.45:1,Kt?.72:1.55,.8),A.rotation.z=L}const Gt=xt(.14,Wt?ct:jt,Tt,bt,Lt+.06,!0);Wt&&r(Gt,jt,1.7,0,.8)}else{const Wt=H.id==="crystal";if(wt(Tt,.54,Lt,.045,1.08,ct),xt(.08,16764531,Tt,.64,Lt+.16,!0).scale.set(.6,1.25,1.65),H.id==="chime"){wt(Tt,1.16,Lt,.39,.09,ct);for(let bt=-1;bt<=1;bt++)wt(Tt+bt*.23,.85,Lt,.034,.65-.17*Math.abs(bt),8519679)}else{const bt=Wt?7728895:ct,jt=pt(n(Wt?new xe(.37):new Ve(.253,12,8),bt,Tt,1.13,Lt,!0));jt.scale.y=1.37,r(jt,bt,2.25,0,.94)}}})),W=null,Y=null;for(const Mt of h.events)if(Mt.which===2&&(pt(n(new Pe(.72,.032,6,40),ct,0,1.19,0,!0)).rotation.x=1.2),Mt.which===1)for(let Rt=0;Rt<9;Rt++)xt(.044,16449400,Math.sin(Rt*2.4)*1.94,.6+.54*Math.sin(Rt),1.6+.5*Math.cos(Rt),!0);M=h.plots[1].map(Mt=>+ui(Mt)).join("")}et(),at();const At=performance.now();function Q(W){var wt;const Y=W.intersectObjects(T.children,!0).find(ct=>{var Dt;return((Dt=ct.object.parent)==null?void 0:Dt.userData.handle)||ct.object.userData.plot});if(!Y){if(!g()||!(b>=0?(wt=h.plots[0][b].room)==null?void 0:wt[p]:h.plots[v][p]))return;const Dt=W.ray.intersectPlane(new Tn(new X(0,1,0),0),new X);if(!Dt)return;const Mt=[Dt.x,Dt.z];if(!Or(h,v,p,Mt,b)){D(q("这里没有足够的空间","Not enough space here"));return}St(Rt=>{var Zt;const Ct=b>=0?(Zt=Rt.plots[0][b].room)==null?void 0:Zt[p]:Rt.plots[v][p];return!Ct||!Or(Rt,v,p,Mt,b)?!1:(Ct.pos=Mt,!0)},q("已移动","Moved"));return}const[pt,xt]=Y.object.parent.userData.handle||Y.object.userData.plot;if(y&&pt===0)return K(xt);y=!1,v=pt,p=xt,et(),at()}function st(){const W=new Date().toDateString();if(!h.plots[0].some(Boolean)||h.daily===W||!l().length)return;const Y=l()[0].name,pt=ii(xt=>xt.daily===W||!xt.plots[0].some(Boolean)?!1:(xt.daily=W,xt.bag[1]++,xt.bag[2]++,!0));pt?(h=pt,et(),D(ye(Y)+q("分享星果，送来今日礼物 · 月露 +1 · 星砂 +1"," shared star fruit. Daily gift · Dew +1 · Dust +1"))):pt===!1&&D(E)}function J(W,Y){const pt=Math.floor(Math.max(0,W-At)/6e3)%4;if(pt===3)return;const xt=h.plots[pt],wt=xt.flatMap((Ct,Zt)=>Ct?[Zt]:[]);if(!wt.length)return;const ct=wt[(pt===2?Math.floor(Y/2):Y)%wt.length],[Dt,Mt]=Tr(h,pt,ct),Rt=(xt[ct].angle||0)*Math.PI/4;return pt===0?[Dt+Math.sin(Rt)*1.1+(Y%2?1:-1)*.42,.6,Mt+Math.cos(Rt)*1.1]:[Dt+(Y%2?1:-1)*(.47+.2*Math.floor(Y/2)),pt===0?.62:1.3,Mt+(pt===0?1.03:.35)]}function gt(W,Y){if(Z.active||b>=0)return;const pt=Math.floor(W/1e3);if(pt===w)return;w=pt;const xt=Math.max(0,W-At),wt=l().map(Rt=>Rt.name),ct=Math.floor(xt/6e3)%4;if(!Y&&wt.length&&xt%6e3>1900&&ct<3){const Rt=h.plots[1].findIndex(Ct=>Ct&&!Ct.tended&&!ui(Ct));if(ct===1&&Rt>=0&&St(Ct=>Oa(Ct,1,Rt,"tend"),ye(wt[0])+q("帮花圃浇了水。"," watered the garden.")),!(ct===0&&xt<24e3&&Rr(h)===1)&&!h.events.some(Ct=>Ct.which===ct)&&h.plots[ct].some(Ct=>Ct&&(ct!==1||ui(Ct)))&&(ct!==2||wt.length>=2)){const Ct=ea[ct];St(Zt=>kc(Zt,ct,wt),"✧ "+q(Ct[0],Ct[1])+" · "+q(Ct[2],Ct[3])+" +"+wi(Ct[4]))}}M!==h.plots[1].map(Rt=>+ui(Rt)).join("")&&(at(),et());const Dt=m.querySelector("#growing"),Mt=h.plots[1][p];Dt&&Mt&&!ui(Mt)&&(Dt.textContent=Dt.textContent.replace(/\d+ s/,Math.ceil((Mt.due-Date.now())/1e3)+" s"))}return{target:J,update:gt,tap:Q,feast:st,drag:Z,move(W){Z.move(W,h)},refresh(W){h=W,et()},get editing(){return g()},get inside(){return b},get walking(){return y},get radius(){return Qu(h)},get plots(){return h.plots},get cabin(){return h.plots[0][b]},walk(){y=!y,v=-1,et(),at()},blocked(W,Y){return h.plots[0].some((pt,xt)=>{if(!pt)return!1;const[wt,ct]=Tr(h,0,xt);return Math.hypot(W-wt,Y-ct)<.88})}}}function Io(i,t,e,n,s){let r=7;for(const x of i)r=r*31+x.charCodeAt(0)>>>0;const a=new Ne;t.add(a);const o=new Jt().setHSL(r%360/360,.83,.73),l=s.form;l&&o.lerp(new Jt(l.color),.72);const c=s.skin;c&&o.setHex({rose:16749254,aqua:6220543,star:11901439}[c]);const u=new an({color:o,emissive:o,emissiveIntensity:.47,roughness:.18}),f=new Re({color:16770471}),d=new Re({color:1188675}),m=new Ve(1,14,10);function _(x,w,M,b,y,g,T,N=m){const E=new ue(N,x);return E.position.set(w,M,b),E.scale.set(y,g,T),a.add(E),E}_(u,0,0,0,.155,.142,.14);const v=[];for(const x of[-1,1])_(d,x*.054,0,.13,.013,.023,.012),v.push(_(f,x*.182,.035,-.022,.111,.035,.046)),/狐|猫|兔|狗|鹿/.test(i)&&(_(u,x*.095,.128,0,.062,/兔/.test(i)?.225:.124,.055,new Xn(1,1,6)).rotation.z=-x*.24);_(f,0,.238,0,1,1,1,new Pe(.12,.009,6,26)).rotation.x=1.3;const p=new Ne;if(a.add(p),l){const x=new xe(1);for(let w=0;w<6;w++){const M=w*Math.PI/3;if(l.id==="wind"){const b=w%2?1:-1,y=Math.floor(w/2);_(u,b*(.26-y*.025),.1-y*.06,-.04,.165-y*.02,.028,.03,x).rotation.z=b*(.65-y*.32)}else{const b=l.id==="bloom",y=_(w%2?f:u,Math.cos(M)*.19,b?.22:Math.sin(M)*.24,b?Math.sin(M)*.19:-.08,.04,b?.074:.038,.035,x);p.add(y)}}l.id==="moon"&&p.add(_(f,0,0,-.08,1,1,1,new Pe(.24,.007,5,32))),s.master&&_(f,0,.36,0,.05,.085,.05,x)}if(c==="aqua")for(const x of[-1,1])for(let w=0;w<3;w++){const M=_(u,x*(.21+w*.017),.105-w*.065,-.06,.165,.036,.02);M.rotation.z=x*(.6-w*.33)}if(c==="rose")for(let x=0;x<8;x++){const w=x*Math.PI/4;_(x%2?f:u,Math.cos(w)*.15,.155,Math.sin(w)*.15,.048,.06,.038,new xe(1))}if(c==="star"){const x=_(u,0,-.09,0,1,1,1,new Pe(.235,.012,6,32));x.rotation.x=1.2;for(let w=-2;w<=2;w++)_(f,.075*w,-.18-.03*(2-Math.abs(w)),-.07,.025,.06,.025,new xe(1))}if(n(a,o,1.24,0,.67),!e)return a;const h=e.register(a,i);return h.spirit=!0,(x,w,M,b,y,g=1)=>{const T=g*(innerWidth<620?.48:1.28);a.position.set(x.x+T*Math.cos(w)-2.15*Math.sin(w),x.y+.36+.09*Math.sin(M*2),x.z-T*Math.sin(w)-2.15*Math.cos(w)),b&&a.position.lerp(y,.22),u.emissiveIntensity=b?1.2+.4*Math.sin(M*7):.47,p.rotation[(l==null?void 0:l.id)==="moon"?"z":"y"]=M*.7,a.rotation.y=w-g*.22,v.forEach((N,E)=>N.rotation.z=(E?1:-1)*(.45+.53*Math.sin(M*6)))}}function E_(i,t,e,n,s,r,a,o,l,c,u){const f=new Jo,d=new Ke(42,1,.1,80);f.background=new Jt(1381440),f.fog=new Gs(3154003,.036),f.add(new ll(16772863,8939770,2));const m=new Kr(16772016,2.3);m.position.set(-4,7,4),f.add(m);const _=(J,gt,W,Y,pt,xt=!1)=>{const wt=new ue(J,xt?new Re({color:gt}):new an({color:gt}));return wt.position.set(W,Y,pt),f.add(wt),wt},v=(J,gt,W)=>_(new Ue(J,J*.92,.22,64),W,0,gt,0),p=(J,gt,W,Y,pt,xt)=>_(new Ve(J,20,12),gt,W,Y,pt,xt),h=16766615;v(4.4,-.32,5720451),v(4.3,-.15,3372407);for(const J of[1.05,4.29])_(new Pe(J,.035,6,80),h,0,.01,0,!0).rotation.x=Math.PI/2;const x=[f.children[2],f.children[3],f.children[5]];v(1,.01,3775424);const w=p(1.12,16770748,0,3,-5,!0);e(w,h,7,0,.88);for(const J of[1.45,1.58])_(new Pe(J,.014,6,80),h,0,3,-5,!0);for(const J of f.children.slice(f.children.indexOf(w)))J.userData.celestial=!0;const M=n(f,950,9,8,16769195,.08);for(let J=0;J<13;J++){const gt=J*.31-.3,W=Math.cos(gt)*3.82,Y=-Math.sin(gt)*3.82,pt=.6+J*7%5*.19;_(new Ue(.045,.11,pt),7753847,W,pt/2,Y),p(.55,J%2?9788065:3438978,W,pt,Y).scale.y=1.3,p(.34,14323112,W-.28,pt+.32,Y+.15)}const b=f.children.slice(f.children.indexOf(M)+1),y=p(.15,16756067,0,.65,0,!0);e(y,h,1.7,0,.95);for(let J=0;J<8;J++){const gt=J*Math.PI/4,W=p(.15,16754887,.38*Math.sin(gt),.29,.38*Math.cos(gt));W.scale.set(.85,.45,1.85),W.rotation.order="YXZ",W.rotation.y=gt,W.rotation.x=-.28}const g=new Yr(new xe(.065),new Re,160);f.add(g);for(let J=0;J<g.count;J++){const gt=3.15+.88*Math.abs(Math.sin(J*7));g.setMatrixAt(J,new de().makeTranslation(gt*Math.cos(J*2.4),.1+.09*Math.sin(J),gt*Math.sin(J*2.4))),g.setColorAt(J,new Jt([16756703,16769689,9108462][J%3]))}const T=f.children.slice(2);x.push(g);const N=document.createElement("div");N.id="haven",N.innerHTML='<h2>✧　月湾家园　✧</h2><div></div><section style="position:static;transform:none"><p aria-live="polite"></p><button>召集</button><button>星契组队</button><button>下一组</button><button>回馆</button></section>',i.append(N);const[E,D,U,C]=N.querySelectorAll("button"),O=N.querySelector("p"),P=Fr(),F=Uo(P),z=[...new Set([...F,...Object.keys(P.friends).filter(J=>Hn(J,P).unlocked)])];let Z=0,I=[],K=0;const ut=J=>J.traverse(gt=>{var W,Y;gt.isInstancedMesh&&gt.dispose(),(W=gt.geometry)==null||W.dispose(),(Y=gt.material)==null||Y.dispose()});function ht(){for(const gt of I)f.remove(gt),ut(gt);I=z.slice(Z,Z+6).map(gt=>{const W=Io(gt,f,null,e,Hn(gt,P));return W.name=gt,W.scale.setScalar(2.3),W});const J=Ba(F,P);N.querySelector("div").textContent=z.length+" 位居民　"+(J?F.join(" × ")+" · "+J.rank:"轻触星灵，听听它的心事"),O.textContent=I.length?I.map(gt=>gt.name).join("　"):"在两场梦里结识同一位伙伴，积累 5 ♥ 后入住",U.hidden=z.length<=6,E.hidden=!I.length,Ar(N)}ht();const St=b_({ui:N,note:O,world:f,make:_,orb:p,glow:e,dispose:ut,ping:r,pets:()=>I,routeWeek:u}),et=S_({world:f,cam:d,ui:N,room:i,keys:o,joy:l,reset:c,garden:St,sun:m,stars:M,still:s,terrain:T,rim:x,woods:b,moon:w,make:_,note:O}),at=M_({ui:N,garden:St,world:f,names:z,ping:r,reset:c,still:s,note:O});U.onclick=()=>{Z=Z+6>=z.length?0:Z+6,ht()},E.onclick=()=>{K=performance.now()+6500,r(784),O.textContent=I.map(J=>J.name).join("、")+"围在月泉边分享星果。",Ar(O),St.feast()},D.onclick=()=>{a(),ef()},C.onclick=a;const At=new Iu,Q=new X;function st(J){return At.setFromCamera(new Bt(J.clientX/innerWidth*2-1,1-J.clientY/innerHeight*2),d),At}return{start(J){var gt;St.walking||(gt=St.drag)==null||gt.start(st(J),St.inside)},move(J,gt,W,Y){var pt;St.walking?et.look(gt,W):Y>=6&&((pt=St.move)==null||pt.call(St,st(J)))},finish(J){var gt;(gt=St.drag)==null||gt.finish(J)},tap(J){if(At.setFromCamera(new Bt(J.clientX/innerWidth*2-1,1-J.clientY/innerHeight*2),d),St.editing&&St.inside<0)return St.tap(At);const gt=At.intersectObjects(I,!0)[0];if(!gt)return at.tap(At)||St.tap(At);let W=gt.object;for(;W.parent!==f;)W=W.parent;W.userData.happy=performance.now()+2e3,r(660);const Y=I.find(xt=>xt!==W),pt=Y&&Ba([W.name,Y.name],P);O.textContent=pt!=null&&pt.count?W.name+"「和"+Y.name+"一起走过 "+pt.count+" 场梦了。下次去"+pt.site+"吧！」":W.name+"「"+Hn(W.name,P).voice+"」",Ar(O),(St.inside>=0||St.walking)&&(O.textContent=ye(W.name)+" · "+et.activity(I.indexOf(W),performance.now())),Y&&(Y.userData.happy=performance.now()+1500)},frame(J){at.update(),at.active||St.update(J,J<K),et.frame(J);const gt=s?0:J*.001;y.position.y=.64+.08*Math.sin(gt*2),y.scale.setScalar(J<K?1.8:1),M.rotation.y=gt*.035,I.forEach((W,Y)=>{const pt=J<K&&St.inside<0,xt=J<W.userData.happy,wt=Y*6.283/I.length+1.57+gt*.36,ct=(gt+Y*.28)%24,Dt=ct>18&&!pt,Mt=ct>11&&!Dt&&!pt,Rt=Dt?(Y%2?2:-2)+(Math.floor(Y/2)-1)*.55:Mt?Y%2?.57:-.57:Math.sin(wt)*(pt?1.28:2.32),Ct=Dt?-.72+Math.floor(Y/2)*.44:Mt?1.7-Math.floor(Y/2)*1.48:Math.cos(wt)*(pt?1.28:2),Zt=(Dt?.42:1.02)+(xt?.65:0)+Math.sin(gt*(Mt?6:2)+Y)*.12,Tt=!pt&&(at.target(W.name,J)||et.routine(Y,J)||St.target(J,Y));W.scale.setScalar(St.inside>=0?1.57:2.3),Tt&&St.inside>=0&&(Tt[0]=Os.clamp(Tt[0],-2.6,2.6),Tt[2]=Os.clamp(Tt[2],-2.6,2.6)),W.position.lerp(Tt?Q.set(Tt[0],Tt[1]+(xt?.65:0)+Math.sin(gt*2)*.08,Tt[2]):Q.set(Rt,Zt,Ct),s||!W.userData.ready?1:.055),W.userData.ready=!0,W.rotation.y=Mt||pt?-Math.sign(Rt)*1.12:Math.sin(wt)*.36,Tt&&(W.rotation.y=Y%2?-1:1),W.rotation.z=(Tt?Tt[1]<1:Dt)?1.02:Math.sin(gt*3+Y)*.13}),t.render(f,d)},dispose(){at.dispose(),et.dispose(),ut(f),N.remove()}}}function w_(i,t,e,n){const s=document.createElement("div");s.id="quest",s.innerHTML='<div class="chapter"></div><button id="journey"></button><div id="choice" hidden><button>Keep</button><button>Release</button></div><div id="reply" role="status"></div>',i.append(s);const[r,a,o,l]=s.children,c=document.createElement("div");c.id="seal";const u=document.createElement("div");c.append(u);for(const p of t.symbols){const h=document.createElement("button");h.textContent=p,h.onclick=()=>{t.rune(p,e),v()},c.append(h)}const f=document.createElement("button");f.id="cast",f.onclick=()=>{n(),t.cast(e),v()},l.before(c,f);const d=(p,h)=>{h=ye(h),p.textContent!==h&&(p.textContent=h)},m=document.createElement("div");m.id="conversation",m.setAttribute("role","dialog"),i.append(m),m.hidden=!0;let _=null;const v=()=>{var w,M,b;const p=t.talk.current;if(p!==_&&(_=p,m.hidden=!p,i.classList.toggle("talking",!!p),m.replaceChildren(),p)){n(),t.stop();const y=document.createElement("strong"),g=document.createElement("p");y.textContent="✧　"+p.name+(p.rank?"　"+p.rank:""),g.textContent=p.line,m.append(y,g),p.options.forEach(([T],N)=>{const E=document.createElement("button");E.textContent=T,E.onclick=()=>{t.talk.current===p&&(e(620+N*100),t.talk.choose(N),v())},m.append(E)}),Ar(m),m.scrollTop=0,m.querySelector("button").focus({preventScroll:!0})}if(p)return;const h=t.step;d(r,"✧ "+t.title+"　"+Math.min(t.index+1,t.steps.length)+" / "+t.steps.length);const x=t.talk.partner;if(f.hidden=!x||!h||t.nearby&&!t.locked||!t.locked&&t.guide,f.hidden||d(f,t.talk.pair?"♢ "+t.talk.pair.names.join(" × ")+" · "+(t.talk.pair.count>=3?"三术合一":t.talk.pair.name):"✧ "+t.talk.visitor+" · "+(t.locked?((w=x.form)==null?void 0:w.id)==="moon"?"月读解印":"点亮一纹":((M=x.form)==null?void 0:M.id)==="wind"?"乘风追踪":((b=x.form)==null?void 0:b.id)==="bloom"?"花域寻踪":"星术引路")),c.hidden=!t.locked,t.locked&&d(u,"Tap in order　"+t.code.map((y,g)=>g<t.progress?"✓":y).join("  ")),a.hidden=!h||t.locked,o.hidden=!!h||!!t.answer,h){const y=h.prompt;d(a,t.nearby?"✦ "+y+" · Act":t.guide?"Stop · "+y:"Go to "+h.label+"　"+t.distance),a.classList.toggle("ready",t.nearby)}d(l,t.message||(!h&&!t.answer?"Where should the starlight go?":"")),s.hidden=!!t.answer&&!t.message};return a.onclick=()=>{n(),t.act(e),v()},o.children[0].onclick=()=>{t.finish("keep",e),v()},o.children[1].onclick=()=>{t.finish("release",e),v()},{update:v,activate:()=>{a.hidden||a.click()}}}const T_=/小魔女|魔法师|巫师|女巫|星术师|王子|公主|女王|国王|小精灵|精灵|旅人|探险家|水手|妈妈|爸爸|奶奶|爷爷|朋友|同学|姐姐|妹妹|哥哥|弟弟|陌生人|小女孩|小男孩|老师|外婆|外公|伙伴|小孩|孩子/g,A_=/[黑白橙橘金灰]?(?:色的?|小)?(?:狐狸|猫咪|猫(?!头鹰)|狗狗|狗|兔子|兔)/g,R_=/猫头鹰|夜枭|白鹿|小鹿|梅花鹿|鹿|鲸鱼|鲸|海豚/g,C_=/跳舞|起舞|旋转|挥手|招手|奔跑|跑步|追赶|追逐|逃跑|跳跃|蹦跳|跳起来|鞠躬|低头|哭泣|哭了|睡着|睡觉|打盹|躲藏|带路|跟随|点头|唱歌|飞翔|飞舞|飞行|飞起来/g,P_=/(?:没有|并没有|并未|并不|不会|没|别|不再|从未|不是|不想|不敢|无法|不能|不)(?:一只|一个|在|再|任何|看到|看见|正在|了|地)*$/,No=i=>{var t;return((t=i.match(/猫头鹰|狐狸|猫|狗|兔|鹿|鲸|海豚/))==null?void 0:t[0])||i};function L_(i){var v,p;const t=i.replace(/(?:没有|没|并无|不存在|未曾)(?:看见|看到|遇到|遇见|出现)?(?:一只|一个|任何|了)?(?:猫头鹰|白鹿|小鹿|鹿|白狐狸|狐狸|小猫|猫|狗|兔子|鲸鱼|灯塔|城堡|木屋|神社|下雨|下雪|妈妈|爸爸|妹妹|哥哥)/g,""),e=[...new Set(t.match(T_)||[])].slice(0,4),n=[...new Set(t.match(A_)||[])].slice(0,3),s=[...e,...n,...t.match(R_)||[]].sort((h,x)=>x.length-h.length),r=new RegExp([...s,"我们","我","她","他","它"].join("|"),"g"),a=new Map;let o=[],l,c;for(const h of t.split(/[，。！？、；,!?\n]|然后|接着|后来|最后|随后/)){const x=[...h.matchAll(r),...h.matchAll(C_)].sort((M,b)=>M.index-b.index);let w=-1;for(const M of x){const b=M[0],y=h.slice(0,M.index);if(!P_.test(y))if(s.includes(b)||/^(我|我们|他|她|它)$/.test(b)){let g=b;if(b==="它"&&(g=c),(b==="他"||b==="她")&&(g=l),e.includes(g)?l=g:s.includes(g)&&(c=g),b==="我们"){o=e;continue}if(!g)continue;o=w>=0&&/^(和|与|跟|还有)$/.test(h.slice(w,M.index))?[...o,g]:[g],w=M.index+b.length}else for(const g of o){if(g==="我")continue;const T=No(g);a.has(T)||a.set(T,[]),a.get(T).push(b)}}}const u=/丢失|遗失|弄丢|丢了|找不到|寻找|找回|搜寻|藏着|藏起/.test(t),f=/迷路|受伤|走散|被困|害怕|哭泣|救出|救了|救下/.test(t),d=(v=t.match(/钥匙|项链|花束|戒指|贝壳|羽毛|信封|[一封]信(?!号)|宝石|星星|月亮|灯笼|提灯|愿灯|水晶|铃铛|蝴蝶|花瓣/))==null?void 0:v[0],m=d!=null&&d.endsWith("信")?"信笺":d||(f?"暖光":"星砂"),_=(p=t.match(/(?:交给|还给|送给|递给|送到|给了)(?:了)?([^，。！？]{1,12})/))==null?void 0:p[1];return{text:t,people:e,animals:n,actions:a,action:h=>{var x;return((x=a.get(No(h)))==null?void 0:x.join(" "))||""},lost:u,rescue:f,item:m,gift:d,recipient:_}}const Ua={星角鹿:/白鹿|小鹿|鹿/,月光猫头鹰:/猫头鹰|夜枭/,星鲸:/鲸鱼|鲸|海豚|鱼/,朱砂鸟居:/神社|鸟居|古寺|寺庙|樱花/,引航灯塔:/灯塔|海岸|海边|海岛|航海/,松林小屋:/木屋|雪夜|雪村|小屋|山村|风车/,星塔:/城堡|宫殿|塔楼|城市|小镇/,愿灯:/提灯|灯笼|愿灯|一盏/,星瓶:/星瓶|花瓶|魔法瓶/};function D_(i,t,e){var v,p;const{text:n,item:s,lost:r,rescue:a,recipient:o}=i,l=[],c=[],u=new Set;for(const h of t){const{name:x}=h;if(u.has(x))continue;u.add(x);const w=n.search(Ua[x]||x);if(w<0)continue;const M=/鸟居|灯塔|小屋|星塔|愿灯|星瓶/.test(x),b=x==="松林小屋"?((v=n.match(/小屋|木屋|风车/))==null?void 0:v[0])||"木屋":x==="引航灯塔"?"灯塔":x==="朱砂鸟居"?n.includes("神社")?"神社":"鸟居":Ua[x]?n.match(Ua[x])[0]:x,y=i.action(x),g=M?/灯|塔/.test(x)?"点亮":b==="风车"?"转动":/小屋/.test(x)?"敲门":"唤醒":a?"安抚":/睡/.test(y)?"轻唤":/跳舞|起舞/.test(y)?"共舞":/挥手|招手/.test(y)?"挥手":"结伴",T={at:w,target:h,label:b,verb:g,kind:M?"place":"meet"};(M?c:l).push(T)}l.sort((h,x)=>h.at-x.at),c.sort((h,x)=>h.at-x.at);const f=o&&l.find(h=>o.includes(h.label)||o.includes(No(h.label))),d=l.filter(h=>h!==f).slice(0,2),m={kind:"collect",label:s,verb:r?"找回":"拾取",at:i.gift?n.indexOf(i.gift):1/0};if(d.push(m),c.length&&d.push(...c.slice(0,2)),d.sort((h,x)=>h.at-x.at),a&&c.length&&l.length&&!f){const h=c[c.length-1],x=d.indexOf(h);x>=0&&d.splice(x,1),d.push({...h,verb:"护送至"})}f?d.push({...f,kind:"give",verb:"交给"}):r&&l.length&&!a&&d.push({...l[0],kind:"give",verb:"归还"}),(d.length===1||s==="钥匙"||e||/穿过|追逐|带路|跟着|逃离/.test(n))&&d.splice(d.at(-1).kind==="give"?d.length-1:d.length,0,{kind:"cross",label:e?"云上星环":"回声之门",verb:s==="钥匙"?"解锁":"穿过"});const _=f?s+"的归途":a?"迷途相遇":r?"失落的"+s:e?"逐风之旅":c.length?c[0].label+"之约":l.length?l[0].label+"的邀请":"拾光之旅";for(const h of d){const{verb:x,label:w}=h;h.prompt={归还:"把"+s+"还给"+w,共舞:"与"+w+"共舞",结伴:"邀请"+w+"同行",挥手:"向"+w+"挥手",敲门:"敲响"+w+"的门",护送至:"护送"+((p=l[0])==null?void 0:p.label)+"到"+w}[x]||x+w}return{title:_,steps:d}}function I_(i,t,e){var z,Z;const{text:n,item:s}=t,a=((z=e.find(I=>I.kind==="place"))==null?void 0:z.label)||(/海|鲸/.test(n)?"潮汐深处":/森林|树/.test(n)?"林间":"夜空"),[o,l,c]=/雪|冬/.test(n)?["雪中火种","积雪下面，有一团火一直没有熄灭。","❄"]:/海|船|鲸/.test(n)?["潮汐贝壳","退潮的时候，有只贝壳叫了你的名字。","≈"]:/花|神社|鹿/.test(n)?["月下花种","有一颗种子只在月光下发芽。","❀"]:["迷途星核","有颗星星一直找不到回家的路。","✦"],u=((Z=e.find(I=>I.kind==="meet"||I.kind==="give"))==null?void 0:Z.label)||"守梦人";function f(I){return/狐/.test(I)?"嘘，听听我尾巴上的铃声。":/鹿/.test(I)?"我角上的光，能照见藏起来的路。":/猫头鹰/.test(I)?"咕，我在树梢看见了另一条路。":/猫/.test(I)?"喵，月亮把秘密藏在了爪印里。":/狗/.test(I)?"汪！我闻到一条熟悉的小路。":/兔/.test(I)?"我的耳朵听见了地下的回声。":/鲸/.test(I)?"跟着我的歌声，别怕深水。":/奶奶|外婆|妈妈/.test(I)?"慢些走，我还记得你小时候的愿望。":/妹妹|弟弟/.test(I)?"你终于来了！我想给你看个秘密。":"我在"+a+"等你很久了。"}const d=t.rescue?"我一路走到这里，却找不到回去的路。":t.lost?"我知道"+s+"掉在哪里了。":/伤心|难过|孤独|哭/.test(n)?"你不用一个人走完这段路。":"你也听见那阵回声了吗？",m=e.find(I=>["meet","give"].includes(I.kind))||e[0],_=[],v=new Set,p=nf(i),h=p?Ba(Uo()):null,x=e.filter(I=>I.kind==="meet"||I.kind==="give").map(I=>I.label).find(I=>{var K;return(K=na(i,I))==null?void 0:K.memories.some(ut=>ut.id!==i.id)}),w=p||x,M=w&&na(i,w),b=M==null?void 0:M.memories.find(I=>I.id!==i.id),y=p?M??Hn(p):null,g=y==null?void 0:y.form,T=p&&b;function N(I,K){const ut=na(i,I);return ut?ut.line+" "+K:K}let E="direct",D=null;function U(I,K,ut){const ht=Hn(I);D={name:I,line:K,options:ut,rank:i.id==="SKY"||I==="守梦人"?"":ht.rank+" ♥ "+ht.score}}function C(I,K){const ut=I.label;if(I===m)U(u,N(u,f(u)+d),[["一起继续走",K],["问起另一条路",()=>{U(u,l+" 如果绕道去找它，你愿意吗？",[["去找"+o,()=>{E="detour",e.splice(e.indexOf(I)+1,0,{kind:"secret",label:o,verb:"探查",prompt:"探查"+o}),K()}],["先完成约定",K]])}]]),b&&D.options.push([T?"✦ 与"+w+"缔结星契":"✧ 追寻"+w+"的旧梦",()=>{U(w,M.line+" 那场梦留下了一盏灯。我们把它带来吧。",[["接起两场梦",()=>{E=T?"pact":"memory",e.splice(e.indexOf(I)+1,0,{kind:"beacon",label:"旧梦之灯",prompt:"唤回《"+b.title+"》",memory:!0}),K()}],["留在此刻",K]])}]),g&&D.options.push(["✦ "+w+" · "+g.site,()=>{e.splice(e.indexOf(I)+1,0,{kind:"beacon",trial:!0,label:g.site,prompt:"与"+w+"探查"+g.site}),K()}]),h!=null&&h.count&&D.options.push(["♢ 双人秘境 · "+h.site,()=>{e.splice(e.indexOf(I)+1,0,{kind:"beacon",duo:!0,label:h.site,prompt:h.action}),K()}]);else if(I.duo)U(p,h.line,[["听听"+h.names[1]+"的想法",()=>U(h.names[1],h.reply,[[h.action,()=>{E="duet",K()}],["留待下次",K]])]]);else if(I.trial){const ht=()=>U(w,y.voice+" 《"+b.title+"》的光落在这里。"+g.story,[[g.answers[0],()=>{E="trial",K()}],[g.answers[1],()=>U(w,"光慢慢暗了下去。要不要再试一次？",[["再试一次",ht],["让它安睡",K]])]]);ht()}else if(I.memory)U(w,(b.gift?"你送的"+b.gift:"那束星光")+"还在。要把它带到下一场梦吗？",[["一起守护它",K],["把光送回过去",()=>{E=T?"homecoming":"echo",K()}]]);else if(I.kind==="secret")U(u,"它在你手心里发亮。你想把这点光留给谁？",[["送给"+u,()=>{E="bond",ys(i,u,"gift",o),K()}],["让它照亮"+a,()=>{E="beacon",e.splice(e.indexOf(I)+1,0,{kind:"beacon",label:"许愿台",prompt:"在许愿台点灯"}),K()}]]);else if(I.kind==="meet"||I.kind==="give"){const ht=I.kind==="give";U(ut,ht?"这是给我的"+s+"吗？我还以为再也见不到它了。":f(ut)+"要我陪你走一段吗？",[[ht?"把它交给你":"请跟我来",K],["说起"+u,()=>U(ut,(E==="bond"?"我认得那束光。":"原来你们遇见了。")+"我会在这里留一盏灯。",[["点亮约定之灯",()=>{e.splice(e.indexOf(I)+1,0,{kind:"beacon",label:"约定之灯",prompt:"点亮约定之灯"}),K()}]])]])}else K()}function O(I,K){D||U(I,N(I,f(I)),[["下一步去哪儿？",()=>U(I,K?"去找"+K.label+"吧。青色星芒会指路。":"你的故事已经走到尽头，下次也许会不同。",[["谢谢你",()=>{}]])],["晚点见",()=>{}]])}function P(I){const K=D==null?void 0:D.options[I];if(!K)return;const ut=rf(D.name);ys(i,ut,"choice",K[0]),D.main&&v.add(ut),D.main&&_.push(D.name+" · "+K[0]),D=null,K[1]()}function F(I){if(E==="duet")return{named:h.ends[I?0:1],ending:h.names.join("和")+"在"+h.site+"一同"+h.action+"。"+(I?"你把这段回忆带回了伙伴家园。":"它化作星光，为后来的人指路。"),choices:_.slice()};if(E==="trial")return{named:(y.master?"星耀 · ":"")+g.ending[I?0:1],ending:w+"与你唤醒了"+g.site+"。"+g.result[I?0:1]+(y.master?" 从此，两场梦之间多了一扇只有你们能打开的星门。":""),choices:_.slice()};if(b&&["memory","pact","homecoming","echo"].includes(E))return{named:{memory:["昨日来信","隔梦相望"],echo:["回声邮局","逆流的星"],pact:["双梦守望者","并翼星河"],homecoming:["归途灯塔","穿梦信使"]}[E][I?0:1],ending:w+(["homecoming","echo"].includes(E)?"把灯送回了《"+b.title+"》。":"把《"+b.title+"》的灯带到了这里。")+(I?"两场梦在瓶中相连。":"天上多了一道星桥。"),choices:_.slice(),source:b.id};const K=E==="bond"?I?"掌心的约定":"两颗同行星":E==="beacon"?I?"不灭的灯":"星河归途":I?"瓶底留光":"夜空来信",ut=E==="bond"?u+"收下了"+o+"，"+(I?"把一半光藏进了你的口袋。":"你们的影子化作并肩的双星。"):E==="beacon"?a+(I?"从此有了一盏永不熄灭的灯。":"亮起了一条通向银河的小路。"):u+(I?"在瓶底留下一枚印记。":"抬头看着光点飞回星空。");return{named:K,ending:ut,choices:_.slice()}}return{visitor:p,pair:h,partner:y,complete(I){var ut;const K=[];if(p&&v.add(p),h){v.add(h.names[1]);const ht=sf(h,i);K.push(ht?"双人同行 "+ht+" 场 · "+h.site:"小队羁绊未保存")}for(const ht of v){if(ht==="守梦人"||i.id==="SKY")continue;if(!ys(i,ht,"finish",I.named)){K.push("羁绊未保存");continue}const St=Hn(ht);K.push(ht+" ♥ "+St.score+(St.unlocked?ht===p||ht===(h==null?void 0:h.names[1])?" · "+St.stage+(((ut=St.form)==null?void 0:ut.name)||""):" · 可邀请同行":""))}return K.join("　")},get current(){return D},get branch(){return E},sign:c,begin(I,K){C(I,K),D&&I!==m&&["give","meet"].includes(I.kind)&&(D.line=N(D.name,D.line)),D&&(D.main=!0)},chat:O,choose(I){const K=D==null?void 0:D.main;P(I),K&&D&&(D.main=!0)},ending:F}}const xs=Math.PI*2;function N_({d:i,story:t,art:e,scene:n,group:s,put:r,shape:a,glow:o,sparks:l,heights:c,flying:u,gold:f,white:d,burst:m}){const{title:_,steps:v}=D_(t,e.targets,u),p=I_(i,t,v),h=p.visitor?Io(p.visitor,n,e,o,p.partner):null,x=p.pair,w=x==null?void 0:x.names[1],M=w&&Hn(w),b=w&&Io(w,n,e,o,M),y=(j,ot)=>{var k,V,G;return((V=(k=p.partner)==null?void 0:k.form)==null?void 0:V.id)===j||((G=M==null?void 0:M.form)==null?void 0:G.id)===j||(x==null?void 0:x.index)===ot||(x==null?void 0:x.count)>=3},g=y("wind",0),T=y("moon",1),N=y("bloom",2);let E=null;function D(j){if(!(!h||!H()||p.current)){if(E=H(),ys(i,p.visitor,"skill",!0),w&&ys(i,w,"skill",!0),j(880),bt){const ot=T?Wt.length:1;for(let k=0;k<ot&&bt;k++)Gt(Wt[Kt],j);return}Zt=!wt,Dt=x?x.names.join(" × ")+" · "+x.name+" · "+(x.count>=3?"三术合一":x.power):p.visitor+"「"+p.partner.voice+"」",Mt=Rt+2300}}const U=new Re({color:8911615}),C=s(n),O=s(n),P=s(n),F=(j,ot,k,V)=>r(j,new ue(new Pe(ot,k,6,40),V)),z=new xe(1),Z=new Kn,{item:I}=t;if(I==="钥匙"){F(C,.16,.037,f).position.y=.2,a(C,Z,f,0,-.16,0,.052,.46,.052);for(const j of[-.34,-.21])a(C,Z,f,.078,j,0,.15,.044,.052);C.rotation.z=-.54}else if(/信/.test(I)){a(C,Z,d,0,0,0,.65,.4,.06);for(const j of[-1,1])a(C,Z,f,j*.152,.082,.04,.364,.019,.014).rotation.z=j*.58;a(C,z,U,0,0,.06,.091)}else if(/星|光|砂/.test(I))for(let j=0;j<5;j++){const ot=xs*j/5;a(C,z,f,.149*Math.sin(ot),.149*Math.cos(ot),0,.14,.24,.116).rotation.z=-ot}else if(/花|蝶|贝壳|羽毛/.test(I)){const j=new Re({color:16759271});for(let ot=0;ot<7;ot++){const k=xs*ot/7;a(C,z,j,.15*Math.sin(k),.15*Math.cos(k),0,.109,.192,.074).rotation.z=-k}a(C,z,f,0,0,.07,.133)}else F(C,.31,.019,f),a(C,z,U,0,0,0,.18,.28,.18);o(C,5372666,1.83,0,.94),F(O,1.46,.037,U),F(O,1.56,.018,f);for(let j=0;j<10;j++){const ot=xs*j/10;a(O,z,d,Math.sin(ot)*1.51,Math.cos(ot)*1.51,0,.064,.143,.064).rotation.z=-ot}const K=a(P,z,U,0,.35,0,.12,.24,.12);o(P,6160375,1.4,.35,.91),F(P,.42,.017,U).rotation.x=Math.PI/2;let ut=123;for(const j of i.id+i.text)ut=Math.imul(ut,31)+j.codePointAt(0)>>>0;const ht=()=>(ut=Math.imul(ut,1664525)+1013904223>>>0)/4294967296,St=l(n,165,2.25,4.5,10027007,.14,ht);St.visible=!1;const et=ht()>.5?1:-1;C.position.set(et*(1.1+ht()*1.45),0,-3-ht()*5),O.position.set(-et*(1.3+ht()*1.3),0,-8-ht()*4),O.rotation.y=et*.22;const at=(j,ot)=>u?ot:c(j.x,j.z)+1.42,At=at(C.position,6+ht()*3);O.position.y=at(O.position,8+ht()*4);const Q=s(n),st=s(Q),J=new Re({color:16750543});for(let j=0;j<8;j++){const ot=j*xs/8;a(st,z,j%2?J:f,.27*Math.sin(ot),.27*Math.cos(ot),0,.125,.29,.093).rotation.z=-ot}o(st,16751324,2.5,0,.89);const gt=s(Q);F(gt,.39,.024,f),a(gt,z,d,0,0,0,.22,.46,.22),o(gt,16764528,3,0,.93);const W=new X,Y=new X,pt=new X;let xt=0,wt=!1,ct="",Dt="",Mt=0,Rt=0,Ct,Zt=!1,Tt=0;const Lt=new X,H=()=>v[xt],re=["☾","✦","❀"],Wt=Array.from({length:3},()=>re[Math.floor(ht()*3)]);let Kt=0,bt=!1;const jt=s(O);F(jt,.62,.043,f),a(jt,new Ve(.174,20,12),f,0,.12,0,1),a(jt,Z,f,0,-.11,0,.16,.41,.13),jt.visible=I==="钥匙";function Gt(j,ot){if(!(!bt||!wt)){if(j!==Wt[Kt]){if(N&&E===H()){Dt="花冠护住了已点亮的星纹",Mt=Rt+1800,ot(440);return}Kt=0,Dt="星纹熄灭了，按顺序再试一次",Mt=Rt+1600,ot(262);return}Kt++,ot(540+Kt*112),Dt="",Mt=0,Kt===Wt.length&&(bt=!1,jt.visible=!1,qt(ot))}}function qt(j){const ot=H();if(!(!ot||p.current)){if(!wt){Zt=!Zt;return}if(Zt=!1,ot.kind==="cross"&&I==="钥匙"&&Kt<Wt.length){bt=!0,Dt="",Mt=0;return}p.begin(ot,()=>L(ot,j))}}function L(j,ot){const k=j.target;k&&(k.reaction=Rt+2250),j.kind==="meet"?(Ct&&Ct!==k&&(Ct.arrived=Lt.clone()),Ct=k,Lt.copy(k.p.position),Dt=j.verb==="安抚"?j.label+"放松下来，跟上了你":j.label+"回应了你，与你同行"):j.kind==="secret"?(Dt=p.branch==="bond"?"伙伴接住了光，身边亮起一圈星尘。":"远处浮现了一座许愿台。",Ct&&p.branch==="bond"&&o(Ct.p,16751057,2.8,1,.85)):j.kind==="beacon"?(Dt="暖光穿过了整片夜空。",o(n,16758872,8,0,.9).position.copy(W)):j.kind==="give"?(Dt=j.label+"接过了"+I+"，向你点头",Ct===k&&(Ct=null)):j.kind==="collect"?Dt="你拾起了"+I:j.kind==="cross"?Dt="门后传来你自己的回声":(Dt=j.verb==="护送至"?"暖光照亮了归途，伙伴平安到家了":j.label+"亮起了引路的光",j.verb==="护送至"&&Ct&&(Ct.arrived=W.clone(),Ct.arrived.z+=1.45,Ct=null)),m(W,Rt),ot(550+xt*82),Mt=Rt+2100,wt=!1,xt++,Q.visible=P.visible=C.visible=O.visible=!1}function A(j,ot){if(ct||H())return;ct=j==="keep"?"收藏":"放飞";const k={title:_,answer:ct,...p.ending(j==="keep"),route:v.map(dt=>dt.prompt)},{ending:V}=k;function G(dt){const S=dt.endings||[dt.adventure].filter(Boolean);dt.endings=[k,...S.filter(B=>(B.named||B.answer)!==k.named)],dt.adventure=k}G(i);let nt=!1;try{const dt="dream.v1."+i.id,S=localStorage.getItem(dt);if(S){const B=JSON.parse(S);B.text===i.text&&(G(B),i.endings=B.endings,localStorage.setItem(dt,JSON.stringify(B)),nt=!0)}}catch{}Dt=[za(i,"end"),V+(nt?" 已写入档案 ":"")+p.complete(k)].filter(Boolean).join("　"),Mt=Rt+6500,Tt=Rt,ot(1174),St.position.copy(Y),St.position.y-=1.3,St.visible=!0}function rt(j,ot,k,V){Rt=k,b==null||b(ot,V,j,!!H()&&E===H(),W,-1),h==null||h(ot,V,j,!!H()&&E===H(),W),Y.copy(ot);const G=H();for(const it of e.targets)if(it.arrived){const{x:yt,z:Et}=it.arrived;it.p.position.set(yt,c(yt,Et),Et),it.p.rotation.y=.12*Math.sin(j)}if(Ct&&(G==null?void 0:G.kind)==="give"&&G.target===Ct&&(Ct.arrived=Lt.clone(),Ct=null),Ct){const it=innerWidth<600,yt=it?.75:1.1,Et=it?3.6:2.4,It=pt.set(ot.x-yt*Math.cos(V)-Et*Math.sin(V),0,ot.z+yt*Math.sin(V)-Et*Math.cos(V)),mt=j>0,Ot=mt?Math.min(1,(k-(Ct.last||k))*.004):1;Ct.last=k,Lt.lerp(It,Ot);const Nt=Ct.p,Pt=/鲸|猫头鹰/.test(Ct.name);Nt.position.set(Lt.x,(u?ot.y-(Pt?-.32:1.08):c(Lt.x,Lt.z)+(Pt?2.24:0))+(mt?.08*Math.abs(Math.sin(j*6)):0),Lt.z),Nt.rotation.y=V+.34*Math.sin(j*2),Pt&&/鲸/.test(Ct.name)&&Nt.scale.setScalar(.37)}if(St.visible){const it=(k-Tt)/4400;St.rotation.y=j*.85,St.material.opacity=Math.max(0,1-it),ct==="放飞"&&j?St.position.y=Y.y-1.3+5*it:St.scale.setScalar(1-.68*Math.min(it,1)),it>=1&&(St.visible=!1)}if(P.visible=!!G,C.visible=(G==null?void 0:G.kind)==="collect",O.visible=(G==null?void 0:G.kind)==="cross",Q.visible=(G==null?void 0:G.kind)==="secret"||(G==null?void 0:G.kind)==="beacon",!G)return;if(Q.visible){const it=G.kind==="secret";st.visible=it,gt.visible=!it,Q.position.set(it?-et*4:et*5,0,it?6:-5),Q.position.y=at(Q.position,it?7:5)+.13*Math.sin(j*2),Q.rotation.y=Math.atan2(ot.x-Q.position.x,ot.z-Q.position.z),st.rotation.z=j*.55,W.copy(Q.position)}else if(C.visible)C.position.y=At+.15*Math.sin(j*1.8),C.rotation.y=.76*Math.sin(j),W.copy(C.position);else if(O.visible)W.copy(O.position);else{const it=G.target;W.copy(it.p.position),G.kind==="place"?(W.y=at(W,4.8),/星塔|灯塔|小屋/.test(it.name)&&(W.z+=2.3)):/鲸|猫头鹰/.test(it.name)||(W.y+=1.25)}P.position.copy(W),P.position.y+=G.kind==="cross"?1.86:C.visible?.66:.95,K.position.y=.35+.11*Math.sin(j*3),P.rotation.y=j;const nt=W.x-ot.x,dt=W.z-ot.z,S=Math.hypot(nt,dt,u?W.y-ot.y:0);wt=S<vt.stopDistance+.46,O.visible&&I==="钥匙"&&(O.rotation.y=Math.atan2(-nt,-dt)),wt?Zt=!1:bt=!1;const B=Math.atan2(nt,-dt)+V,$="↑↗→↘↓↙←↖"[(Math.round(B*8/xs)%8+8)%8];vt.distance=$+" "+Math.ceil(S)+" m"}const vt={talk:p,frameSpeaker(j){var dt,S;P.visible=!1;const ot=(dt=p.current)==null?void 0:dt.name,k=e.targets.find(B=>B.name===ot)||((S=v.find(B=>B.label===ot))==null?void 0:S.target);if(!k)return;const V=k.p.position.clone();V.y+=k.spirit||/猫头鹰|鲸/.test(k.name)?0:/鹿/.test(k.name)?1.35:/猫|狗|兔|狐/.test(k.name)?1.05:1.35;const G=k.spirit?1.15:/鲸/.test(k.name)?6:j.aspect<.7?2.9:2.45,nt=/鲸/.test(k.name)?new X().subVectors(j.position,V):new X(0,0,1).applyQuaternion(k.p.quaternion);nt.y=0,nt.lengthSq()<.001&&(nt.z=1),nt.setLength(G),j.position.copy(V).add(nt),j.position.y+=.24,V.y-=G*.13,j.lookAt(V)},cast:D,get boost(){return Zt&&E===H()?g?(x==null?void 0:x.index)===0||(x==null?void 0:x.count)>=3?3:2:1.35:1},get stopDistance(){var j,ot;return N&&E===H()&&((j=H())==null?void 0:j.kind)!=="cross"?4:((ot=H())==null?void 0:ot.kind)==="cross"?I==="钥匙"?3.65:.65:2},title:_,steps:v,code:Wt,symbols:re,rune:Gt,get locked(){return bt},get progress(){return Kt},update:rt,act:qt,finish:A,get destination(){return Zt?W:null},get guide(){return Zt},stop(){Zt=!1},get nearby(){return wt},get step(){return H()},get index(){return xt},get answer(){return ct},get message(){return Rt<Mt?Dt:""}};return vt}const Fa=Math.PI*2;function U_({scene:i,group:t,shape:e,ball:n,box:s,cone:r,ink:a,gold:o,white:l,heights:c,material:u,lit:f,glow:d,moving:m,rng:_,text:v,art:p,compact:h,batch:x,flying:w}){const M=C=>C.test(v),b=u(8009282),y=u(12987942),g=u(16772561),T=u(2184310),N=(C,O)=>t(i,C,c(C,O),O),E=(C,O,P,F,z,Z,I,K)=>e(C,s,O,P,F,z,Z,I,K),D=(C,O,P,F,z)=>{const Z=new X(...P),I=new X(...F),K=I.clone().sub(Z),ut=Z.lerp(I,.5);e(C,new Ue(.64,1,1,7),O,ut.x,ut.y,ut.z,z,K.length(),z).quaternion.setFromUnitVectors(new X(0,1,0),K.normalize())},U=M(/狐狸|猫咪|小狗|兔子/)?1.65:0;if(M(/鹿/)){const C=N(U,-1.45),O=p.register(C,"星角鹿"),P=u(M(/白鹿|雪鹿/)?16773858:13138759);e(C,n,P,0,.88,0,.34,.38,.61),e(C,n,P,0,1.19,.33,.235,.47,.233).rotation.x=.27;const F=t(C,0,1.57,.46);e(F,n,P,0,0,0,.33,.32,.34),e(F,n,g,0,-.108,.235,.207,.154,.183),e(F,n,a,0,-.066,.402,.076,.048,.04);for(const z of[-1,1]){e(F,n,P,z*.353,.154,0,.091,.205,.081).rotation.z=-z*.86,e(F,n,a,z*.168,.024,.282,.047,.067,.035),e(F,n,l,z*.16,.045,.31,.014);for(const K of[-.33,.31])D(C,P,[.16*z,.07,K],[.196*z,.88,K],.069),e(C,n,a,z*.16,.066,K,.075,.071,.09);for(let K=0;K<5;K++)e(C,n,l,z*(.25+.056*Math.sin(K*.79)),1+K%2*.081,K*.122-.26,.03);const Z=[[z*.13,.2,0],[z*.23,.51,-.06],[z*.45,.68,-.1],[z*.52,.88,-.08]];for(let K=1;K<Z.length;K++)D(F,o,Z[K-1],Z[K],.046-K*.006);D(F,o,Z[1],[z*.17,.76,-.1],.023),D(F,o,Z[2],[z*.36,.93,-.08],.021);const I=e(F,new xe(.048),o,...Z[3],1,1.53,1);d(I,16761975,.61,0,.83)}m.push(z=>{C.rotation.y=-.42+.18*Math.sin(z),F.rotation.x=Math.sin(z*.82)*.11+O.energy*.48,F.rotation.z=.09*Math.sin(z*1.44),w&&(C.position.y=4+.2*Math.sin(z))})}if(M(/猫头鹰|夜枭/)){const C=t(i),O=p.register(C,"月光猫头鹰");e(C,n,b,0,0,0,.34,.435,.28),e(C,n,g,0,-.12,.1,.26,.29,.22);for(const P of[-1,1]){e(C,r,b,P*.205,.374,0,.139,.228,.13).rotation.z=-P*.33;for(const[z,Z,I]of[[g,.194,.184],[o,.312,.109],[a,.365,.084],[l,.44,.019]])e(C,n,z,P*.14,.119,Z,I);const F=t(C,P*.263,.022,0);for(let z=0;z<4;z++)e(F,n,z%2?T:b,P*(.21+z*.037),.04-z*.064,0,.288,.076,.08);m.push(z=>F.rotation.z=P*Math.sin(z*5)*.54)}e(C,r,o,0,.005,.366,.057,.152,.058).rotation.x=-2.93,m.push(P=>C.position.set(1+.58*Math.sin(P*.73),(w?5.6:2.14)+.21*Math.cos(P*1.5)+O.energy,-1.36))}if(M(/神社|鸟居|古寺|寺庙|樱花/)){const C=N(0,-6.8),O=p.register(C,"朱砂鸟居");for(const F of[-1,1]){E(C,y,2*F,2,0,.34,4.9,.35),E(C,a,2*F,.3,0,.44,1,.46),E(C,o,2*F,.82,0,.45,.075,.47),E(C,a,2*F,4.06,0,.69,.18,.6);for(let z=0;z<3;z++){const Z=F*(1.34-z*.388);E(C,b,Z,3.23,0,.023,.55,.023);const I=e(C,n,y,Z,2.92,0,.165,.203,.165);e(C,n,o,Z,2.731,0,.096,.041,.096),d(I,16750135,5,0,.89)}}E(C,y,0,3.55,0,5.64,.24,.22),E(C,y,0,4.33,0,6.16,.27,.48),E(C,a,0,4.53,0,6.7,.22,.71),E(C,b,0,3.97,.16,.58,.84,.13),e(C,new xe(.16),o,0,3.96,.26,1,1.55,.5);for(const F of[-1,1])E(C,a,F*3.39,4.62,0,.86,.21,.71).rotation.z=F*.24;const P=d(C,16756313,4,3.25,.25);m.push(F=>P.material.opacity=.19+.07*Math.sin(F)+O.energy*.62)}if(M(/灯塔|海岸|海边|海岛|航海/)){const C=N(4,-9),O=p.register(C,"引航灯塔");e(C,new zs(1),a,0,-.25,0,3,1.12,2.7);for(let Z=0;Z<6;Z++)e(C,new Ue(1-(Z+1)*.065,1-Z*.065,1,16),Z%2?g:y,0,Z+1,0,1);e(C,new Ue(1,1,.2,16),T,0,6.55,0,1),e(C,new Ue(.58,.58,1,12),o,0,7.1,0,1),e(C,r,y,0,8,0,1,.95,1);for(let Z=0;Z<6;Z++)E(C,a,.58*Math.sin(Z*Fa/6),7.1,.58*Math.cos(Z*Fa/6),.08,1.16,.08);const P=d(C,16767626,6,7,.9),F=t(C,0,7,0),z=e(F,r,new Re({color:16772513,transparent:!0,opacity:.09,depthWrite:!1,blending:Ls}),0,0,6,1.5,12,1.5);z.rotation.x=-Math.PI/2,m.push(Z=>{F.rotation.y=Z*.59,P.material.opacity=.59+.32*Math.cos(Z*.59)+O.energy})}if(M(/木屋|雪夜|雪村|小屋|山村|风车/)){const C=N(2.5,-6),O=p.register(C,"松林小屋");E(C,b,0,1,0,3.6,2.55,3);for(const F of[-1,1])E(C,M(/雪/)?g:T,F,2.75,0,2.7,.25,3.65).rotation.z=-F*.62,E(C,o,F*1.08,1.3,1.51,.72,.83,.06),E(C,b,F*1.08,1.3,1.56,.07,.85,.056),E(C,b,F*1.08,1.3,1.56,.74,.07,.056);e(C,new Xn(2.53,1.39,4),b,0,2.78,0,1,1,.83).rotation.y=Math.PI/4,E(C,a,0,.74,1.536,.83,1.73,.09),E(C,b,1,3.31,0,.52,1.7,.62);const P=d(C,16758097,3,1.27,.62);if(P.position.z=1.64,m.push(F=>P.material.opacity=.46+.06*Math.sin(F*3)+O.energy),M(/风车/)){const F=t(C,0,3.03,1.96);for(let z=0;z<4;z++){const Z=t(F);Z.rotation.z=z*Fa/4,E(Z,b,0,1.31,0,.105,2.62,.1),E(Z,g,.25,1.71,0,.44,1.65,.07)}e(F,n,o,0,0,.1,.23),m.push(z=>F.rotation.z=z*.48)}}if(M(/樱花|桃花|枫叶|秋天|落叶/)){const C=M(/枫叶|秋天|落叶/),O=f(C?16750139:16759519),P=Array.from({length:h?120:260},()=>[_()*22-11,_()*9,_()*22-11]),F=x(new Vs(.052),O,P.length,(Z,I)=>{Z.position.set(...P[I]),Z.scale.set(.82,1.44,.32),Z.rotation.set(0,I*.23,I)}),z=new Oe;m.push(Z=>{for(let I=0;I<F.count;I++){const[K,ut,ht]=P[I];z.position.set(K+.58*Math.sin(Z+I),(ut+9-Z*.57%9)%9,ht+.39*Math.cos(I+Z)),z.rotation.set(Z+I,I,Z*.83+I),z.scale.set(.82,1.44,.32),z.updateMatrix(),F.setMatrixAt(I,z.matrix)}F.instanceMatrix.needsUpdate=!0})}}const F_=[{kind:"人物",name:"紫色星月礼裙，宽裙摆收腰",radii:[9,7,5,3,5,4],color:"紫",detail:"星月",finish:"绒毛"},{kind:"人物",name:"青色羽翼斗篷",radii:[8,1,3,6,4,2],color:"青",detail:"羽翼",finish:"金属"},{kind:"人物",name:"粉色荷花裙",radii:[9,7,5,3,5,4],color:"粉",detail:"花瓣",finish:"水晶"},{kind:"人物",name:"银色收腰长袍",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"金属"},{kind:"动物",name:"橙色狐狸，圆肚细颈",radii:[9,7,5,3,5,4],color:"橙",detail:"花瓣",finish:"金属"},{kind:"动物",name:"白色猫咪",radii:[9,7,5,3,5,4],color:"白",detail:"花瓣",finish:"金属"},{kind:"动物",name:"金色小狗",radii:[9,7,5,3,5,4],color:"金",detail:"花瓣",finish:"金属"},{kind:"动物",name:"银灰兔子",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"绒毛"},{kind:"建筑",name:"蓝色流线尖塔",radii:[9,6,4,3,2,1],color:"蓝",detail:"流苏",finish:"金属"},{kind:"建筑",name:"紫色洋葱圆顶",radii:[9,6,4,3,2,1],color:"紫",detail:"花瓣",finish:"金属"},{kind:"建筑",name:"青色宝塔飞檐",radii:[9,6,4,3,2,1],color:"青",detail:"花瓣",finish:"金属"},{kind:"建筑",name:"红色锥形钟楼",radii:[9,6,4,3,2,1],color:"红",detail:"花瓣",finish:"金属"},{kind:"物件",name:"金色流苏提灯",radii:[9,6,4,3,2,1],color:"金",detail:"流苏",finish:"金属"},{kind:"物件",name:"蓝水晶花瓶",radii:[9,7,5,3,5,4],color:"蓝",detail:"花瓣",finish:"水晶"},{kind:"物件",name:"粉色莲花灯",radii:[4,7,8,7,5,3],color:"粉",detail:"花瓣",finish:"金属"},{kind:"物件",name:"银色魔法瓶",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"金属"}];function O_(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new we;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){const f=i[u];let d=0,m=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const _ in f.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(f.attributes[_]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const _ in f.morphAttributes){if(!s.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[_].length!==i[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;a[_]===void 0&&(a[_]=[]),a[_].push(f.morphAttributes[_]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let _;if(e)_=f.index.count;else if(f.attributes.position!==void 0)_=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,_,u),c+=_}}if(e){let u=0;const f=[];for(let d=0;d<i.length;++d){const m=i[d].index;for(let _=0;_<m.count;++_)f.push(m.getX(_)+u);u+=i[d].attributes.position.count}l.setIndex(f)}for(const u in r){const f=Bc(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(const u in a){const f=a[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<f;++d){const m=[];for(let v=0;v<a[u].length;++v)m.push(a[u][v][d]);const _=Bc(m);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(_)}}}return l}function Bc(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const f=u.isInterleavedBufferAttribute?nn:u.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const a=new t(r),o=new vn(a,e,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const f=l/e;for(let d=0,m=u.count;d<m;d++)for(let _=0;_<e;_++){const v=u.getComponent(d,_);o.setComponent(d+f,_,v)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}const B_=new Float64Array(1);new Int32Array(B_.buffer);const qi=Math.PI*2,z_={金:16759368,银:11782911,白:16774370,蓝:3565252,青:1617071,绿:5815156,紫:10247900,粉:15892648,红:12598352,橙:15429937,黑:2498617,棕:8737331};function Wi(i,t,e,n,s,r=0,a=!1){const o=new nl(i.map((m,_)=>new Bt(m,t*_/(i.length-1)))),l=[],c=[],u=a?32:64,f=a?14:32;o.getPoints(f).forEach(({x:m,y:_},v)=>{for(let p=0;p<u;p++){const h=qi*p/u,x=e*m*(1+s*Math.cos(n*h+r*v/f));l.push(Math.cos(h)*x,_,Math.sin(h)*x);const w=v*u+p,M=v*u+(p+1)%u;v&&c.push(w-u,w,M,M,M-u,w-u)}});const d=new we;return d.setAttribute("position",new oe(l,3)),d.setIndex(c),d.computeVertexNormals(),d}function k_({scene:i,group:t,shape:e,put:n,ball:s,ink:r,white:a,gold:o,glow:l,moving:c,rng:u,text:f,heights:d,flying:m,compact:_}){const v=[],p=new an({color:16762999,metalness:.52,roughness:.23,emissive:5580808}),h=(E,D=.44)=>new an({color:E,roughness:D,side:mn});function x(E,D=null){const U=F_.filter(P=>P.kind===E),C=U[D??Math.floor(u()*U.length)],O=new Jt(z_[C.color]).offsetHSL((u()-.5)*.045,0,0);return{...C,color:O,fold:6+Math.floor(u()*8),curve:C.radii.map(P=>P/9*(.91+u()*.18))}}const w=(E,D,U,C=p,O=.012)=>{const P=n(E,new ue(new Pe(D,O,8,44),C),0,U);return P.rotation.x=Math.PI/2,P};function M(E,D,U,C){const O=new Au(D.map(P=>new X(...P)));return n(E,new ue(new rl(O,18,U,7),C))}function b(E,D){const U={p:E,name:D,energy:0};return v.push(U),U}function y(E,D){const U=/紫色|紫裙/.test(f)?0:/粉色/.test(f)?2:null,C=x("人物",U),{color:O,curve:P,fold:F}=C,z=/魔女|魔法师|巫师|女巫|星术师/.test(D),Z=/公主|王子|国王|女王/.test(D),I=/探险家|旅人|水手/.test(D),K=/精灵/.test(D);z&&O.set(5719725),Z&&O.set(12337516),I&&O.set(3437690),K&&O.set(4832412);const ut=h(O,C.finish==="金属"?.3:.56),ht=h(/奶奶|爷爷|老人/.test(D)?13222869:3482423),St=h(16762777),et=h(16157831),at=t(E,0,1.5,0),At=b(E,D);if(z){e(at,s,ut,0,.263,-.04,.52,.052,.46),n(at,new ue(Wi([1,.85,.57,.43,.2,.012],.67,.316,8,.04),ut),0,.245,-.04).rotation.z=.19,w(at,.29,.348,p,.027),e(at,new xe(.071),o,-.13,.916,-.04,1,1.62,1);const W=t(E,.58,.15,.18);e(W,new Ue(.025,.034,1.59,7),p,0,.72,0,1);const Y=e(W,new xe(.13),o,0,1.64,0,1,1.55,1);l(Y,9559807,1.13,0,.82),c.push(pt=>{Y.rotation.y=pt,W.position.y=.19+.06*Math.sin(pt*2)})}else if(Z){w(at,.235,.286,p,.039);for(let W=0;W<9;W++){const Y=W*qi/9;e(at,new Xn(.076,.202,5),p,Math.sin(Y)*.23,.38,Math.cos(Y)*.23,1,W%3?1:1.47,1)}e(at,new xe(.063),o,0,.352,.281,1,1.44,1)}else if(I)e(at,s,ut,0,.222,0,.42,.044,.39),e(at,s,ut,0,.281,0,.291,.164,.284),w(at,.288,.301,p,.021),e(E,s,ht,0,.881,-.235,.308,.331,.183);else if(K){for(const W of[-1,1])e(at,s,St,.294*W,.01,0,.064,.174,.064).rotation.z=-W*.95,e(at,s,p,.357*W,.1,0,.022);w(at,.24,.433,o,.012)}const Q=[.44,.37,.275,.172,.196,.15].map((W,Y)=>W*(.75+.32*P[Y])),st=.34+u()*.13;n(E,new ue(Wi(Q,1.22-st,1,F,.076,1.8),ut),0,st),w(E,Q[0],st+.01,p,.019),w(E,Q[3]+.012,st+(1.22-st)*.6,p,.029),e(E,s,St,0,1.236,0,.093,.13,.092),e(at,s,St,0,0,0,.26,.274,.246),e(at,s,ht,0,.066,-.068,.302,.285,.265);for(let W=-4;W<=4;W++){const Y=W*.285;e(at,s,ht,.232*Math.sin(Y),.184+.027*Math.sin(W),.218*Math.cos(Y),.077,.108+.03*Math.cos(W),.06).rotation.z=.39}const J=[],gt=[];for(const W of[-1,1]){const Y=W;e(at,s,ht,Y*.245,.01,.04,.062,.193,.11),e(at,s,ht,Y*.237,.221,-.086,.118,.118,.118),e(at,s,p,Y*.25,-.14,.106,.025,.047,.025),gt.push(e(at,s,r,Y*.103,.001,.226,.035,.05,.023)),e(at,s,a,Y*.095,.019,.246,.011),e(at,s,et,Y*.147,-.062,.196,.042,.019,.013),M(at,[[.065*Y,.079,.233],[.108*Y,.091,.218],[.144*Y,.078,.199]],.009,ht);const pt=t(E,Y*.173,1.158,0);e(pt,s,ut,0,-.061,0,.107,.125,.107),e(pt,s,St,0,-.279,0,.055,.185,.056),w(pt,.058,-.39,p,.011),e(pt,s,St,0,-.47,0,.06,.083,.053),e(pt,s,St,.044,-.455,.029,.03,.048,.026);const xt=t(E,Y*.102,.57,0);e(xt,s,a,0,-.26,0,.075,.275,.077),e(xt,s,ut,0,-.504,.034,.094,.072,.139),e(xt,s,p,0,-.48,.144,.043,.027,.025),J.push({arm:pt,leg:xt,sign:W});for(let wt=0;wt<5;wt++){const ct=wt*qi/5;e(at,s,wt%2?o:ut,Y*.217+Math.cos(ct)*.042,.178+.043*Math.sin(ct),.186,.034,.032,.027)}}M(at,[[-.039,-.084,.231],[0,-.097,.232],[.039,-.084,.231]],.007,h(11289675)),w(E,.171,1.202),e(E,new xe(.054),o,0,1.12,.202,1,1.4,1);for(let W=0;W<F;W++){const Y=qi*W/F;e(E,new xe(.028),o,Math.sin(Y)*Q[0],st-.024,Math.cos(Y)*Q[0],1,1.55,1)}if(K||m||C.detail==="羽翼")for(const W of[-1,1])for(let Y=0;Y<6;Y++){const pt=e(E,s,h(Y%2?16768957:16774655),W*(.38+Y*.029),.83+Y*.07,-.21,.085,.34+Y*.036,.046);pt.rotation.z=W*(-1.99+Y*.23)}return c.push(W=>{at.rotation.z=.05*Math.sin(W*1.5)+At.energy*.26,at.rotation.y=.12*Math.sin(W*.9),gt.forEach(Y=>Y.scale.y=.05*(Math.cos(W*2+1.3)>.996?.14:1))}),{limbs:J,state:At}}function g(E,D,U){const C=/狐/.test(E),O=/兔/.test(E),P=/狗|犬/.test(E),F=x("动物",C?0:P?2:O?3:1),z=h(/白/.test(E)?16774107:/黑/.test(E)?3156288:/橘|橙/.test(E)?14846526:F.color,.86),Z=h(16773849),I=h(16160662),K=[0,1.62,-.75][D],ut=[-1,-2.35,-3.76][D],ht=/睡|打盹/.test(U),St=/跳|蹦/.test(U),et=/跑|追/.test(U),at=t(i,K,0,ut),At=t(at,0,1.07,.05),Q=b(at,E);n(at,new ue(Wi(F.curve.map((J,gt)=>[.24,.35,.37,.315,.24,.175][gt]*(.74+.42*J)),.87,1,F.fold,.018),z),0,.06),e(at,s,Z,0,.49,.256,.196,.314,.117),e(At,s,z,0,0,0,.468,.389,.394);for(const J of[-1,1]){const gt=t(At,.305*J,.235,0);gt.rotation.z=J*(P?-2.78:-.26);const W=O?.75:P?.43:C?.405:.295;for(const Y of[!1,!0]){const pt=Wi(P?[.65,1,.89,.03]:O?[.55,1,.79,.01]:[1,.81,.48,.01],W*(Y?.7:1),Y?.091:.15,6,.016),xt=n(gt,new ue(pt,Y?I:z),0,.012,Y?.082:0);xt.scale.z=.63}if(e(At,s,Z,J*.092,-.092,.344,.147,.104,.091),e(At,s,r,J*.17,.019,.366,.068,.089,.04),e(At,s,a,J*.154,.05,.402,.019),e(At,s,I,J*.277,-.075,.313,.058,.026,.022),e(at,s,Z,J*.19,.12,.29,.145,.105,.164),!P&&!O)for(let Y=0;Y<3;Y++)M(At,[[J*.148,-.1,.424],[J*.33,-.098+Y*.026,.419],[J*.54,-.141+Y*.06,.394]],.004,a)}e(At,s,r,0,-.058,.446,.05,.035,.034);const st=t(at,.227,.16,-.16);M(st,[[0,0,0],[.31,.14,.01],[.49,.53,.01],[.37,.78,0]],C?.173:.083,z),e(st,s,Z,.37,.78,0,C?.169:.086),w(at,.265,.743,p,.03),e(at,s,o,0,.67,.298,.064),c.push(J=>{at.position.x=K+(et?Math.sin(J*1.8)*1.2:0),at.position.z=ut+(et?Math.cos(J*1.8)*.66:0),at.position.y=(St||et?Math.abs(Math.sin(J*4))*(St?.54:.14):0)+(m?4.24+.14*Math.sin(J):d(at.position.x,at.position.z))+Q.energy*.4,At.rotation.z=.091*Math.sin(J*1.44)+Q.energy*.36;const gt=ht?1-Q.energy:0;At.rotation.x=gt*.56+Q.energy*.21,at.scale.y=1-gt*.41+Math.sin(J*2)*.015,st.rotation.z=Math.sin(J*(P?6:2)+Q.energy*3)*(.24+.52*Q.energy),at.rotation.y=.19*Math.sin(J)})}function T(E,D,U,C){const O=t(i,E,d(E,D)-.24,D),P=x("建筑",C%4),F=.78+u()*.61,z=C%2?8:12,Z=h(new Jt(6574474).lerp(P.color,.2)),I=h(P.color.clone().multiplyScalar(.6)),K=new Ue(F,F*1.1,U,z);n(O,new ue(K,Z),0,U/2);const ut=P.curve.map((Q,st)=>Q*[1,.95,.72,.6,.44,.2][st]+(C%4===1?Math.sin(st*.63)*.35:0)),ht=U+F*2.14;n(O,new ue(Wi(ut,F*2.14,F*1.26,z,.056,0,_),I),0,U),e(O,new xe(.12),o,0,ht,0,1,2.8,1);const St=[],et=[];for(let Q=0;Q<Math.floor(U);Q++)for(let st=0;st<8;st++){const J=qi*(st+.5)/8,gt=new tl(.105,.32,_?1:3,_?4:6);gt.translate(Math.sin(J)*F*(1.075-Q*.1/U),Q+.6,Math.cos(J)*F*(1.075-Q*.1/U)),et.push(gt)}for(const Q of[.36,U-.25,U,U+.12])St.push(new Pe(F*(Q<1?1.1:1.055),.041,_?4:6,_?18:32).rotateX(Math.PI/2).translate(0,Q,0));for(const[Q,st]of[[St,p],[et,o]])n(O,new ue(O_(Q),st)),Q.forEach(J=>J.dispose());const at=b(O,"星塔"),At=l(O,16759648,2.9,ht,.46);c.push(Q=>At.material.opacity=.38+.14*Math.sin(Q+C)+at.energy)}function N(){const E=x("物件",/灯/.test(f)?0:/花瓶/.test(f)?1:3),D=t(i,1.66,m?5.12:1.43,-.32),U=b(D,/灯/.test(f)?"愿灯":"星瓶"),C=new ld({color:E.color,emissive:E.color,emissiveIntensity:.42,roughness:.15,clearcoat:1,transparent:!0,opacity:.65,side:mn});n(D,new ue(Wi(E.curve,.62,.31,E.fold,.145,2),C),0,-.31);for(const P of[-1,1])w(D,.31*E.curve[P<0?0:5],.31*P,p,.022);e(D,new xe(.119),o,0,0,0,1,1.65,1);const O=l(D,E.color,1.96,0,.65);M(D,[[-.14,.29,0],[-.17,.47,0],[0,.59,0],[.17,.47,0],[.14,.29,0]],.015,p);for(let P=0;P<6;P++){const F=qi*P/6,z=.3*E.curve[0];e(D,new xe(.04),p,z*Math.sin(F),-.38,z*Math.cos(F),1,2.5,1)}c.push(P=>{D.rotation.y=P*.63+U.energy*3,D.position.y=(m?5.1:1.42)+.095*Math.sin(P),O.material.opacity=.58+.21*Math.sin(P*2)+U.energy})}return{person:y,animal:g,tower:T,relic:N,register:b,targets:v}}const gi=Math.PI*2;function G_(i,t,e,n,s=!1){const r=new Jo,a=L_(i.text+af(i.text)),o=a.text,l=i.plan,c=of(o,l),u=l?[...l.places,...l.objects,...l.events,l.mood,l.action,o].join(" "):o,f=k=>k.test(u),d=f(/樱花|桃花|秋天|枫叶|落叶/),m=f(/灯塔|海|鲸|船|潜水|游泳|沙滩|湖|水面|河流|水下|大水/),_=d||f(/鹿|神社|木屋|树|森|林|花|草|山|公园|猫|狗|兔|狐狸/),v=f(/雪|冰川|冬天/),p=f(/城|宫殿|塔楼|学校|街|楼|家|房|村|车站|小镇|教室/),h=c||f(/飞|云端|天空|宇宙|星空|太空/),x=f(/雨|风暴/),w=f(/落日|夕阳|晚霞|黄昏|日出|火焰/),M=f(/黑暗|害怕|逃|追赶|恐怖|噩梦|焦虑|紧张|恐惧|不安/),b=new Jt(d?"#ff97c9":w?"#ff9969":v?"#a6e9ff":M?"#da5985":i.hue),y=new Jt(d?"#ffaccb":w?"#ff9261":M?"#8e477e":_?"#81d8cb":m?"#68bfff":"#c28aff").lerp(b,.22),g=t()*30;r.fog=new Gs(y,.032);const T=k=>new an({color:k,roughness:.62}),N=k=>new Re({color:k});function E(k,V,G=0,nt=0,dt=0){return V.position.set(G,nt,dt),k.add(V),V}const D=(...k)=>E(k[0],new Ne,...k.slice(1)),U=new Kn,C=new Ve(1,s?14:24,s?10:16),O=new zs(1),P=new Xn(1,1,9);function F(k,V,G,nt,dt,S,B,$=B,it=B){const yt=E(k,new ue(V,G),nt,dt,S);return yt.scale.set(B,$,it),yt}const z=N(16770976),Z=N(16775137),I=T(1381938),K=T(4405873),ut=T(v?13171455:2583668);r.add(new ll(16772863,10060478,1.22));const ht=E(r,new Kr(16768693,2.35),-8,14,6);ht.castShadow=!0,Object.assign(ht.shadow.camera,{left:-16,right:16,bottom:-16,top:16,near:.3,far:45}),ht.shadow.camera.updateProjectionMatrix(),ht.shadow.mapSize.set(1024,1024),ht.shadow.normalBias=.026,ht.shadow.bias=-35e-5,E(r,new Kr(b,2.25),4,4,-7);const St=E(r,new _d(16759399,0,5),0,0,0),et={value:0},at=new Mn({side:Ye,depthWrite:!1,uniforms:{clock:et,base:{value:y},light:{value:b},seed:{value:g}},vertexShader:`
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
 }`}),At=F(r,new Ve(1,64,32),at,0,0,0,54),Q=n(r,4800,42,32,16775935,.14,t),st=F(r,C,Z,-5,8,-25,3.15);e(st,b,4.8,0,.85);const J=(k,V)=>m?0:Math.sin(k*.33+g)*Math.cos(V*.41)*.53+.25*Math.sin(V*.68+k*.15),gt=new ri(86,86,s?80:148,s?80:148);gt.rotateX(-Math.PI/2);const W=gt.attributes.position;for(let k=0;k<W.count;k++)W.setY(k,J(W.getX(k),W.getZ(k)));gt.computeVertexNormals();const Y=T(v?11131642:_?1393746:4206693),pt=new Mn({uniforms:{clock:et,base:{value:y}},vertexShader:`
 varying vec3 v;uniform float clock;void main(){v=position;v.y=.06*sin(v.x*1.7+clock)+.07*cos(v.z*2.-clock);gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);}`,fragmentShader:`
 varying vec3 v;uniform float clock;uniform vec3 base;
 void main(){vec3 n=normalize(cameraPosition-v);float d=length(cameraPosition-v);
 float wave=sin(16.*v.z+clock+2.*sin(v.x*2.+clock+v.z)+sin(8.*v.x+v.z*9.)+sin(v.x*14.-v.z*17.+clock));
 float b=pow(max(dot(normalize(-n.xz),normalize(vec2(-5.,-25.)+vec2(wave*3.,0.))),0.),75.);
 vec3 col=mix(vec3(.006,.028,.115),base,.08+.042*wave+.56*exp(-.26*d)+smoothstep(4.,45.,d)*.9);
 col+=vec3(1.,.78,.55)*b*smoothstep(.25,1.,wave)*smoothstep(2.,12.,d);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`});E(r,new ue(gt,m?pt:Y)).receiveShadow=!0;const xt=new Oe;function wt(k,V,G,nt){const dt=E(r,new Yr(k,V,s?Math.ceil(G*(G>800?.38:G>=120?.73:1)):G));for(let S=0;S<G;S++)nt(xt,S),xt.updateMatrix(),S<dt.count&&dt.setMatrixAt(S,xt.matrix);return dt}wt(P,K,64,(k,V)=>{const G=V*gi/64,nt=26+t()*10,dt=4+t()*12;k.position.set(Math.cos(G)*nt,-1,Math.sin(G)*nt),k.scale.set(4+t()*5,dt*2,6)});const ct=[];if(_||v||!m&&!p&&!h){for(let k=0;k<245;k++){const V=t()*46-23,G=t()*46-23;if(Math.abs(V)<3||Math.hypot(V,G-4)<5)continue;const nt=1+t()*4;d&&Math.abs(V)<3.2+.65*nt&&G>-12&&G<7||f(/木屋|风车|雪夜/)&&Math.hypot(V-2.5,G+6)<5||ct.push([V,J(V,G)-.2,G,nt])}wt(U,I,ct.length,(k,V)=>{const[G,nt,dt,S]=ct[V];k.position.set(G,nt+S*.26,dt),k.scale.set(.16,S*.9,.16)}),wt(d?new zs(1):P,d?T(f(/枫叶|秋天|落叶/)?15297323:16753103):v?T(13493758):ut,ct.length*3,(k,V)=>{const[G,nt,dt,S]=ct[Math.floor(V/3)],B=V%3;k.position.set(G,nt+S*(.46+.22*B),dt),k.scale.setScalar(S*(.28-B*.045)),k.scale.y=S*.56,d&&(k.position.x+=Math.sin(V*3.7)*.38*S,k.position.y=nt+S*(.67+B*.13),k.scale.set(.37*S,.26*S,.34*S))})}const Dt=[],Mt=[];let Rt=0;const Ct=f(/快乐|开心|温馨|温暖|喜悦|幸福|兴奋|愉悦/),Zt=f(/平静|宁静|安详|思念|想念|怀念/);Ct&&y.lerp(new Jt("#ffc584"),.42),Zt&&b.lerp(new Jt("#9fdfff"),.36);const Tt=[...a.people,...(l==null?void 0:l.people)||[]],Lt=k_({scene:r,group:D,shape:F,put:E,ball:C,ink:I,white:Z,gold:z,glow:e,moving:Dt,rng:t,text:o,heights:J,flying:c,compact:s});f(/灯笼|提灯|灯盏|魔法瓶|花瓶|水晶瓶|愿灯|一盏|神灯/)&&Lt.relic(),U_({scene:r,group:D,shape:F,ball:C,box:U,cone:P,ink:I,gold:z,white:Z,heights:J,material:T,lit:N,glow:e,moving:Dt,rng:t,text:o,art:Lt,compact:s,batch:wt,flying:c});for(const[k,V]of[...new Set(Tt)].filter(G=>G&&!/^(无|自己|我|没有|未知)$/.test(G)).slice(0,4).entries()){const G=a.action(V),nt=/追逐|奔跑|跑步|追赶|逃跑/.test(G),dt=/跳舞|起舞|旋转/.test(G),S=/跳跃|蹦跳|跳起来/.test(G),B=/低头|鞠躬|哭|点头/.test(G),$=D(r),{limbs:it,state:yt}=Lt.person($,V);/小孩|孩子|小朋友/.test(V)&&$.scale.setScalar(.73);const Et=(k%2?1:-1)*((s?1.14:1.65)+Math.floor(k/2)*1.4),It=-1-k*.8;Dt.push(mt=>{const Ot=Math.sin(mt*(nt?7:2)+k),Nt=Et+(nt?1.5*Math.sin(mt):0);$.position.set(Nt,c?4.15+.32*Math.sin(mt+k):J(Nt,It),It),(S||dt)&&($.position.y+=Math.abs(Math.sin(mt*3.1))*(S?.46:.15)),$.rotation.x=B?.27+.22*Math.sin(mt*2.5):0,$.rotation.z=dt?.12*Math.sin(mt*3):0,$.rotation.y=dt?mt*1.5:-Et*.23;for(const{arm:Pt,leg:$t,sign:Yt}of it)Pt.rotation.z=Yt===1&&(/挥手|招手/.test(G)||yt.energy>.08)?2.54+.42*Math.sin(mt*5):Yt*(c?1.42:dt?1.8+Ot*.55:.27),Pt.rotation.x=Yt*Ot*(nt?.78:.1),$t.rotation.x=-Yt*Ot*(nt?.76:.09)}),e($,16768407,1.3,1.25,.22)}if(c){for(let nt=0;nt<7;nt++){const dt=nt*gi/7,S=D(r,Math.sin(dt)*12,5+Math.sin(dt*.5)*6,-Math.cos(dt)*12);S.rotation.y=-dt,Mt.push(S);for(const B of[1.86,2.01])E(S,new ue(new Pe(B,.022,8,80),B<2?z:Z));for(let B=0;B<12;B++){const $=gi*B/12,it=F(S,new xe(.08),Z,Math.sin($)*1.935,Math.cos($)*1.935,0,1,B%3?1:2.8,1);it.rotation.z=-$,(!s||B%3===0)&&e(it,b,.93,0,.63)}Dt.push(B=>S.rotation.z=B*.16+nt)}const k=N(16772863);k.transparent=!0,k.opacity=.062,k.depthWrite=!1;const V=Array.from({length:24},()=>[t()*44-22,1+t()*10,t()*44-22]);wt(new Ve(1,9,6),k,120,(nt,dt)=>{const[S,B,$]=V[Math.floor(dt/5)];nt.position.set(S+dt%5-2,B+t()*.6,$+t()),nt.scale.set(1.3+t(),.5+t()*.48,1.2)});const G=D(r);for(let nt=0;nt<9;nt++){const dt=D(G,t()*11-5,6+t()*2,-7-t()*6);for(const S of[-1,1]){const B=D(dt);F(B,C,Z,S*.21,0,0,.245,.025,.091),Dt.push($=>B.rotation.z=S*(.26+.7*Math.sin($*4+nt)))}}Dt.push(nt=>{G.rotation.y=nt*.12,G.position.y=Math.sin(nt*.6)*1.4})}if(f(/灯|思念|心愿|愿望|怀念|庙|古镇|节日|烟火|烟花/))for(let k=0;k<24;k++){const V=D(r,t()*26-13,0,t()*26-13),G=t()*7+2;F(V,new Ue(.17,.11,.39,8),z,0,0,0,1),F(V,U,I,0,-.2,0,.21,.022,.21),e(V,16750402,2.4,0,.7),Dt.push(nt=>V.position.y=G+Math.sin(nt*.54+k)*.64)}if(f(/火车|列车|地铁|车厢|铁轨/)){const k=D(r);for(let V=0;V<5;V++){const G=D(k,(V-2)*3,0,0);F(G,U,T(8926030),0,.91,0,2.92,1.35,1.4),F(G,U,I,0,1.6,0,3.01,.14,1.53);for(const nt of[-.95,0,.95])F(G,U,z,nt,1.12,0,.57,.48,1.42);for(const nt of[-.91,.91])F(G,C,I,nt,.27,0,.29,.29,.77)}Dt.push(V=>k.position.set((V*2+25)%50-25,c?5:.4,-6))}function H(k,V,G,nt){if(c&&Math.hypot(k,G-4)<6)return;const dt=D(r,k,V,G);F(dt,P,K,0,-nt*.54,0,nt,nt*1.3,nt).rotation.z=Math.PI,F(dt,O,ut,0,0,0,nt*1.06,nt*.23,nt*1.06),Dt.push(S=>dt.position.y=V+.25*Math.sin(S*.5+k))}if(h||!_&&!p&&!m)for(let k=0;k<14;k++)H((t()-.5)*38,4+t()*8,(t()-.5)*36,.65+t()*1.8);if(p)for(let k=0;k<15;k++)Lt.tower((k%2?1:-1)*(4+t()*5),12-k*1.9,2+t()*6,k);if(f(/城堡|宫殿|古堡/)){Lt.tower(0,-15,9,0);for(const k of[-1,1])Lt.tower(k*2.1,-14,6,1)}if(f(/鲸|鱼|海豚/)){const k=D(r),V=Lt.register(k,"星鲸"),G=new an({color:8709887,emissive:3579903,emissiveIntensity:.8});for(let $=0;$<54;$++){const it=t()*3.45-1.75,yt=t()*2.4+.23,Et=Math.sqrt(1-(it/2.35)**2);F(k,C,G,it,.89*Et*Math.sin(yt),.939*Et*Math.cos(yt),.012+t()*.021)}const nt=n(k,200,1.62,.84,10087167,.091,t);nt.position.y=.26;const dt=T(3701428),S=T(12774906);F(k,C,dt,0,0,0,2.35,.88,.93),F(k,C,S,-.25,-.31,0,1.94,.61,.84),F(k,C,dt,1.95,.14,0,1.54,.42,.44).rotation.z=.23;const B=D(k,3.25,.49,0);for(const $ of[-1,1])F(B,C,dt,.15,0,$*.66,.55,.12,1).rotation.y=$*.5,F(k,C,dt,.1,-.37,$*.99,.53,.14,.94).rotation.z=-.37,F(k,C,I,-1.34,-.08,$*.764,.089),F(k,C,Z,-1.37,-.06,$*.84,.024);for(let $=0;$<16;$++)F(k,C,Z,t()*2-1,.87,t()*.13-.065,.023);Dt.push($=>{k.position.set(Math.sin($*.23)*5,(c?5.4:2.48)+V.energy+Math.sin($*.65)*.68,-4+Math.cos($*.23)),k.rotation.set(.27,$*.23+.35,.1*Math.cos($)),B.rotation.z=.36*Math.sin(2*$)})}if(a.animals.forEach((k,V)=>Lt.animal(k,V,a.action(k))),f(/船|帆/)){const k=D(r,-3.5,0,-4);F(k,O,K,0,.1,0,1.4,.42,.64),F(k,U,I,0,1.24,0,.07,2.5,.07),F(k,P,Z,.35,1.48,0,.74,1.88,.1),Dt.push(V=>k.rotation.z=.09*Math.sin(V))}if(!m&&!v&&(_||f(/花|草|花园/))){let V=function(){return new an({color:16757983,emissive:7481687})};const k=Array.from({length:840},()=>{const G=t()*32-16,nt=t()*32-16;return[G,J(G,nt),nt,.14+t()*.29]});wt(new Xn(.014,1,4),ut,k.length,(G,nt)=>{const[dt,S,B,$]=k[nt];G.position.set(dt,S+$*.48,B),G.scale.set(1,$,1)}),wt(new Vs(1),V(),k.length*5,(G,nt)=>{const[dt,S,B,$]=k[Math.floor(nt/5)],it=nt*gi/5;G.position.set(dt+Math.sin(it)*.048,S+$,B+Math.cos(it)*.048),G.scale.set(.036,.038,.064),G.rotation.set(-.38,it,0,"YXZ")}),wt(O,z,k.length,(G,nt)=>{const[dt,S,B,$]=k[nt];G.position.set(dt,S+$+.026,B),G.rotation.set(0,0,0),G.scale.setScalar(.032)}),wt(new Xn(1,1,3),ut,6200,G=>{const nt=t()*32-16,dt=t()*32-16,S=.06+t()*.23;G.position.set(nt,J(nt,dt)+S*.4,dt),G.rotation.set(0,t()*gi,.3),G.scale.set(.025,S,.024)})}const re=n(r,1700,26,13,x?11787519:16770202,v?.17:.092,t);(x||v)&&Dt.push(k=>{const V=re.geometry.attributes.position;for(let G=0;G<V.count;G++)V.setY(G,(G*1.618+13-k*(x?4:.67)%13)%13);V.needsUpdate=!0});const Wt=i.text.split(/[，。！？、；,!?\n]+/).map(k=>k.trim()).filter(Boolean).flatMap(k=>k.match(/.{1,26}/gu)||[]).slice(0,8);Wt.length||Wt.push(i.title);function Kt(k){const V=E(k,new ue(new Pe(.25,.009,8,36),z));V.rotation.x=.56}let bt=null;const jt=Wt.map((k,V)=>{const G=V*gi/Wt.length+.2,nt=6+V%3*2,dt=Math.sin(G)*nt,S=4-Math.cos(G)*nt,B=c?5+V%4*2.3:J(dt,S)+1.35,$=F(r,new xe(.14),z,dt,B,S);return $.scale.set(1,1.75,1),e($,16760160,1.25,0,1),Kt($),Dt.push(it=>{$.rotation.y=it,$.position.y=B+.15*Math.sin(it+V)}),$});if(r.traverse(k=>{!s&&k.isMesh&&k.material.isMeshStandardMaterial&&(k.castShadow=!0,k.receiveShadow=!0)}),s&&!m&&!c){const k=new Mn({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){gl_FragColor=vec4(.015,.009,.065,.49*(1.-smoothstep(.0,.49,length(p))));}"}),V=new ri(1.5,1.2);for(const G of Lt.targets){if(/星鲸|夜枭|猫头鹰|星塔|灯塔|小屋|鸟居|星瓶|愿灯/.test(G.name))continue;const nt=E(r,new ue(V,k));nt.rotation.x=-Math.PI/2,Dt.push(()=>{const{x:dt,z:S}=G.p.position;nt.position.set(dt,J(dt,S)+.045,S),nt.rotation.order="YXZ",nt.rotation.x=-Math.PI/2-Math.atan(J(dt,S+.5)-J(dt,S-.5)),nt.rotation.y=Math.atan(J(dt+.5,S)-J(dt-.5,S))})}}const Gt=n(r,172,1,1,16768135,.16,t);Gt.visible=!1;let qt=-1/0,L=null;function A(k,V){qt=V,Gt.position.copy(k),St.position.copy(k),St.position.y+=.44}const rt=N_({d:i,story:a,art:Lt,scene:r,group:D,put:E,shape:F,glow:e,sparks:n,heights:J,flying:c,gold:z,white:Z,burst:A}),vt=new Set;let j="",ot=0;return{scene:r,flying:c,quest:rt,touch(k,V,G){var S;const nt=k.intersectObjects(Lt.targets.map(B=>B.p),!0).find(B=>B.object.isMesh);if(!nt)return;let dt=nt.object;for(;dt&&dt.parent!==r;)dt=dt.parent;if(L=Lt.targets.find(B=>B.p===dt),!!L){if(rt.nearby&&((S=rt.step)==null?void 0:S.target)===L){rt.act(G);return}!/塔|小屋|鸟居|灯|星瓶/.test(L.name)&&!rt.locked&&rt.talk.chat(L.name,rt.step),j="✧ "+ye(L.name)+" · Spark activated",ot=V+1900,A(nt.point,V),G(920)}},get passed(){return Rt},get nearest(){return bt},update(k,V,G,nt,dt=0){et.value=k,At.position.copy(V),Q.rotation.y=k*.009;const S=Math.max(0,(G-qt)/1350),B=Math.max(0,1-S);for(const mt of Lt.targets)mt.energy=Math.max(mt===L?B:0,Math.min(1,Math.max(0,((mt.reaction||0)-G)/1800)));Gt.visible=S<1,Gt.visible&&(Gt.scale.setScalar(.12+S*1.7),Gt.material.opacity=B,Gt.rotation.y=S*2),St.intensity=B*3,!x&&!v&&(re.rotation.y=k*.026,re.position.y=.31*Math.sin(k*.64)),Dt.forEach(mt=>mt(k));const $=V.y;V.y=0,V.clampLength(0,20);const it=J(V.x,V.z)+1.6;V.y=c?Os.clamp($,it,16):it,rt.update(k,V,G,dt);for(const mt of Mt){if(!mt.visible)continue;const Ot=mt.worldToLocal(V.clone());if(Math.abs(Ot.z)<.46&&Math.hypot(Ot.x,Ot.y)<1.86){mt.visible=!1,A(mt.position,G),Rt++,nt(550+60*Rt),j=Rt===7?"All seven gates lit":"Star gates · "+Rt+" / 7";const Nt=za(i,"gate"+Mt.indexOf(mt));Nt&&(j+=" · "+Nt),ot=G+1800}}let yt=1/0;bt=null,jt.forEach((mt,Ot)=>{if(vt.has(Ot))return;const Nt=V.distanceTo(mt.position);Nt<1.85?(A(mt.position,G),vt.add(Ot),mt.visible=!1,j=[Wt[Ot],za(i,"piece"+Ot)].filter(Boolean).join(" · "),ot=G+5500,nt(680+Ot*50)):Nt<yt&&(yt=Nt,bt=mt.position)});const Et=bt?Math.atan2(bt.x-V.x,V.z-bt.z)+dt:0,It="↑↗→↘↓↙←↖"[(Math.round(Et*8/gi)%8+8)%8];return[G<ot?"「"+j+"」":vt.size===Wt.length?"All fragments found":It+"  Find a spark · "+Math.ceil(yt)+" m",vt.size+" / "+Wt.length]},dispose(){r.traverse(k=>{var V,G;(V=k.geometry)==null||V.dispose(),(G=k.material)==null||G.dispose(),k.isInstancedMesh&&k.dispose()}),ht.shadow.dispose(),Y.dispose(),pt.dispose()}}}const H_=""+new URL("atlas-small-1HOPauSb.webp",import.meta.url).href,V_=""+new URL("atlas-CKfR4c88.webp",import.meta.url).href,Fn=Math.PI*2,Te=i=>document.querySelector(i);function zc(i){let t=17;for(const e of i)t=Math.imul(t,31)+e.charCodeAt(0)>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function X_(i,t,e,n,s,r,a){const o=new __({canvas:i,antialias:!0}),l=new Jo,c=new Ke(68,1,.04,65);l.background=new Jt(1381440),l.fog=new Gs(2170960,.055);const u=c.position;u.set(0,1.56,t.length?-1:2);let f=(e==null?void 0:e.yaw)||0,d=(e==null?void 0:e.pitch)??(t.length?0:.28),m=(e==null?void 0:e.idx)||0,_=null;e&&u.copy(e.pos);const v=new AbortController,p=(S,B,$)=>S.addEventListener(B,$,{signal:v.signal}),h=matchMedia("(pointer:coarse), (max-width:700px)").matches;let x=h?1.25:1.6;function w(){o.setPixelRatio(Math.min(devicePixelRatio,x)),o.setSize(innerWidth,innerHeight),c.aspect=innerWidth/innerHeight,c.updateProjectionMatrix()}w(),p(window,"resize",w);function M(S,B,$,it=0,yt=0,Et=0){const It=new ue(B,$);return S.add(It),It.position.set(it,yt,Et),It}const b=S=>new Re(S),y=new an({color:16761964,metalness:.48,roughness:.25}),g=new an({color:2433086});l.add(new ll(16772607,11638271,1.6));const T=new Kr(16768687,2.6);T.position.set(3,5,3),l.add(T);function N(S,B,$,it=.015,yt=y){const Et=M(S,new Pe(B,it,8,80),yt,0,$);return Et.rotation.x=Math.PI/2,Et}const E=new md().load(h?H_:V_,()=>{D[1].needsUpdate=!0}),D=[0,1].map(S=>{const B=S?E.clone():E;return B.colorSpace=tn,B.repeat.x=.497,B.offset.x=S*.5+.001,B.anisotropy=4,B}),U=new ri(4.31,8.58),C=new Ue(.14,.19,8.6,12);for(let S=0;S<12;S++){const B=new Ne;l.add(B),B.rotation.y=Fn*S/12;const $=D[+(S%3===0)];M(B,U,b({map:$,color:13024746}),0,4.29,-8),M(B,U,b({map:$,color:8879817}),0,-4.29,-8).scale.y=-1,M(B,C,g,2.14,4.3,-7.89);for(const it of[.22,7.98,8.4])M(B,new Ue(.25,.26,.12,12),y,2.14,it,-7.89)}M(l,new ts(8.5,100),b({color:593193,transparent:!0,opacity:.77}),0,0).rotation.x=-Math.PI/2;for(const S of[1.2,1.32,3.21,3.28,4.75,4.83,7.5])N(l,S,.012,.01);for(let S=0;S<48;S++){const B=Fn*S/48,$=M(l,new xe(.08),y,Math.sin(B)*3.06,.018,Math.cos(B)*3.06);$.rotation.y=B,$.scale.set(.48,.12,S%4?1:3)}for(const S of[5.8,6.1,8.48])N(l,S===8.48?8:2.7,S,.045);const O=document.createElement("canvas");O.width=O.height=128;const P=O.getContext("2d"),F=P.createRadialGradient(64,64,0,64,64,64);F.addColorStop(0,"white"),F.addColorStop(.28,"#ffffff60"),F.addColorStop(1,"#ffffff00"),P.fillStyle=F,P.fillRect(0,0,128,128);const z=new Hh(O);function Z(S,B,$,it,yt){const Et=new Bh(new vu({map:z,color:B,transparent:!0,opacity:yt,blending:Ls,depthWrite:!1}));return Et.scale.setScalar($),Et.position.y=it,S.add(Et),Et}function I(S,B,$,it,yt,Et,It=Math.random){const mt=[];for(let Pt=0;Pt<B;Pt++){const $t=It()*Fn,Yt=Math.sqrt(It())*$;mt.push(Math.sin($t)*Yt,It()*it,Math.cos($t)*Yt)}const Ot=new we;Ot.setAttribute("position",new oe(mt,3));const Nt=new yu(Ot,new jo({color:yt,size:Et,map:z,transparent:!0,depthWrite:!1,blending:Ls}));return S.add(Nt),Nt}const K=I(l,2600,8,11,16768415,.073);I(l,2600,14,3,11656703,.12).position.y=8.5;const ut=[];for(let S=0;S<3;S++)N(l,1.25+S*.28,4.8,.019).rotation.set(.55+S*.9,S*1.7,.4);const ht=M(l,new Ve(.44,36,24),b({color:16772541}),0,4.8);Z(ht,16759912,4,0,.83);for(let S=0;S<12;S++){const B=S*Fn/12,$=M(l,new xe(.1),b({color:16766090}),Math.sin(B)*2.7,5.94,Math.cos(B)*2.7);$.scale.y=1.7}function St(S,B){const $=zc(S.id+S.text),it=B*Fn/12,yt=new Ne;l.add(yt),yt.position.set(Math.sin(it)*4,0,-Math.cos(it)*4);const Et=new Jt(S.hue).offsetHSL(($()-.5)*.12,0,-.09);for(const[$e,Be,Jn,Ei,Ws]of[[.47,.56,.08,.16,g],[.22,.37,.48,.68,g],[.44,.22,.87,.17,y],[.46,.46,.98,.09,g]])M(yt,new Ue($e,Be,Ei,32),Ws,0,Jn);for(const[$e,Be]of[[.55,.065],[.47,.16],[.32,.4],[.245,.74],[.46,1.025]])N(yt,$e,Be);N(yt,.34,1.03,.012,b({color:Et}));const It=new Ne;yt.add(It),It.position.y=1.56;const mt=.24+$()*.105,Ot=.85+$()*.42,Nt=$()*.13,Pt=[[0,-.31],[.16,-.3],[mt,-.21],[mt+.028,-Nt],[mt,.08],[.12,.24],[.085,.29],[.09,.39]],$t=new nl(Pt.map(([$e,Be])=>new Bt($e,Be*Ot))),Yt=new il($t.getPoints(44),48),Se=new Mn({transparent:!0,depthWrite:!1,uniforms:{tint:{value:Et}},vertexShader:`
 varying vec3 N,V;
 void main(){vec4 p=modelViewMatrix*vec4(position,1.);N=normalMatrix*normal;V=-p.xyz;gl_Position=projectionMatrix*p;}`,fragmentShader:`
 varying vec3 N,V;uniform vec3 tint;
 void main(){vec3 n=normalize(N),v=normalize(V);float f=pow(1.-abs(dot(n,v)),2.);
 float s=pow(max(0.,dot(reflect(-v,n),normalize(vec3(-.6,.7,.3)))),28.);
 gl_FragColor=vec4(tint*(.52+f)+vec3(f*.85+s),.23+.73*f+.68*s);
 #include <colorspace_fragment>
 }`});M(It,Yt,Se);const on=M(It,new Vs(.084+$()*.04,0),new cd({color:Et,emissive:Et,emissiveIntensity:.65,flatShading:!0})),Je=N(It,.177,0,.005);Je.rotation.z=$()*3,Je.rotation.x=$()*2,I(It,85,mt*.74,.34,16777215,.026,$).position.y=-.18,Z(It,Et,1.6,0,.48),Z(It,Et,.68,0,.95);const ln=.39*Ot;for(const $e of[ln,ln-.085])N(It,.104,$e,.019);M(It,new Ue(.083,.07,.112,20),y,0,ln+.052),M(It,new xe(.058),b({color:Et}),0,ln+.15),N(It,.161,-.298*Ot,.014);const cn=M(It,new Ve(.43,12,8),b({visible:!1}));cn.userData.i=B,ut.push({base:yt,body:It,core:on,hit:cn,phase:$()*Fn})}const et=Math.floor(m/12)*12;t.slice(et,et+12).forEach(St);const at=new Ne;l.add(at);for(let S=0;S<36;S++){const B=Fn*S/36,$=2.5+Math.sin(7*B)*1.3,it=M(at,new xe(.06),b({color:S%2?16768161:10091263}),Math.sin(B)*$,3.4+Math.cos(B*5)*.64,Math.cos(B)*$);it.scale.y=1.8,Z(it,it.material.color,.78,0,.7)}const At=Te("#help"),Q=Te("#focusDream"),st=Te("#stick"),J=new Set,gt=new Bt,W=new Iu,Y=getComputedStyle(st).display!=="none";function pt(S){if(m=(S+t.length)%t.length,Math.floor(m/12)*12!==et){a({idx:m,pos:new X(0,1.56,0),yaw:-m%12*Fn/12,pitch:0});return}_=ut[m-et].base.position.clone().multiplyScalar(.51),_.y=1.56,s(460+m%12*24)}let xt=!1,wt,ct=null,Dt=null,Mt,Rt=0;const Ct=Te("#room"),Zt=Te("#back");let Tt=null;const Lt=document.createElement("button");Lt.id="gate",Lt.textContent=ye("✧ 伙伴家园");const H=vf(Ct,Lt,t.length>0),re=qc(Te("#tourBar"),Kt),Wt=df(Te("#tourBar"),t,S=>{const B=S%12*Fn/12;a({idx:S,yaw:-B,pitch:0,pos:new X(Math.sin(B)*2,1.56,-Math.cos(B)*2),direct:!0})});function Kt(S,B){var yt;if(["home","plant","wish","decor"].includes(S)&&H.invite()){Tt&&bt();return}if(S==="dream"){Tt&&bt(),H.close(),Q.click();return}Tt||Lt.click();const $=Te("#haven");if(!$)return;const it={expand:"expand",plant:"tab1",decor:"tab2",home:"tab0"}[S];it&&!(S==="home"&&$.querySelector("#starterTask:not([hidden])"))&&((yt=$.querySelector('[data-action="'+it+'"]'))==null||yt.click()),(S==="gather"||S==="wish")&&($.querySelector('[data-life="open"]').click(),S==="wish"&&Te("#islandLife [data-life=tab4]").click()),$.querySelector("section p").textContent=B}function bt(){try{re(Gn()),Wt()}catch{}Tt==null||Tt.dispose(),Tt=null,Ct.classList.remove("visiting")}Lt.onclick=()=>{ct||Tt||Dt||(A(),H.close(),Ct.classList.add("visiting"),Tt=E_(Ct,o,Z,I,n,s,bt,J,gt,A,Kt))};function jt(S){H.close();const B=t[S],$=ut[S-et];ff(B),Mt={idx:S,pos:u.clone(),yaw:f,pitch:d},_=null,A(),vt=null,o.shadowMap.enabled=!h,o.shadowMap.type=ws,ct=G_(B,zc(B.id+B.text),Z,I,h),wt=w_(Ct,ct.quest,s,()=>xt=!1);const it=$.body.getWorldPosition(new X),yt=new Ke(68,c.aspect,.04,80);if(yt.position.set(0,ct.flying?5:1.6,c.aspect<.6?5.35:4),ct.flying){const Ot=document.createElement("div");Ot.id="flight",Ot.innerHTML='<button aria-label="Up">↑</button><button aria-label="Down">↓</button>',Ct.append(Ot);for(const[Nt,Pt]of[...Ot.children].entries()){const $t=Nt?"lower":"raise";Pt.onpointerdown=Yt=>{Pt.setPointerCapture(Yt.pointerId),J.add($t)},Pt.onlostpointercapture=()=>J.delete($t)}}const Et=new xn(h?384:640,h?384:640),It=M(l,new ts(1,64),b({map:Et.texture,transparent:!0,depthTest:!1,fog:!1}));It.renderOrder=100,It.position.copy(it),Dt={begin:performance.now(),center:it,view:yt,rt:Et,portal:It,from:c.quaternion.clone(),to:null};const mt=c.clone();mt.lookAt(it),Dt.to=mt.quaternion,Ct.className="entering",Zt.textContent="‹ Museum",Zt.onclick=()=>a(Mt),Te("#add").textContent="Journal",Te("#add").onclick=()=>r(B,Mt),Te(".heading").firstChild.textContent="✧　"+ye(B.title)+"　✧",Te(".heading div").textContent="",Q.textContent="Follow light",Q.onclick=()=>{if(B.id==="SKY"&&(ct.passed>=7||!ct.nearest))return a(Mt);ct.quest.stop(),xt=!xt},i.setAttribute("aria-label","Dream world")}function Gt(){if(!Dt)return;const{rt:S,portal:B}=Dt;l.remove(B),B.geometry.dispose(),B.material.dispose(),S.dispose(),Dt=null}function qt(S){const{begin:B,center:$,view:it,rt:yt,portal:Et,from:It,to:mt}=Dt,Ot=n?1:Math.min(1,Math.max(0,(S-B)/2700)),Nt=Ot*Ot*(3-2*Ot);u.lerpVectors(Mt.pos,$,Nt*.982),c.quaternion.slerpQuaternions(It,mt,Math.min(1,Nt*3)),Et.quaternion.copy(c.quaternion),Et.scale.setScalar(.105+.32*Nt),Et.material.opacity=Math.min(1,Ot*4);const Pt=c.aspect;it.aspect=Pt,it.updateProjectionMatrix();const $t=2*u.distanceTo($)*Math.tan(c.fov*Math.PI/360),Yt=Et.scale.x*2/$t;yt.texture.repeat.set(Yt/Pt,Yt),yt.texture.offset.set(.5-Yt/Pt/2,.5-Yt/2),ct.update(n?0:Ot,it.position,S,s),o.setRenderTarget(yt),o.render(ct.scene,it),o.setRenderTarget(null),o.render(l,c),(Yt>Math.hypot(1,Pt)||Ot===1)&&(Gt(),f=d=0,u.copy(it.position),Rt=n?0:Ot,Ct.className="dreaming",A(),s(1046))}function L(S){if(ct)return;const B=ut[S-et];if(Math.hypot(u.x-B.base.position.x,u.z-B.base.position.z)>2.65){pt(S);return}s(880),jt(S)}Te("#prev").onclick=()=>pt(m-1),Te("#next").onclick=()=>pt(m+1),Q.onclick=()=>t.length?L(m):Te("#add").click();for(const S of["#prev","#next"])Te(S).hidden=t.length<2;p(window,"keydown",S=>{if(!document.querySelector("#friends,#islandLife[open],#weekBook[open],#album[open]")){if(Tt){S.code==="Escape"?bt():J.add(S.code);return}if(S.code==="KeyE"&&t.length&&!S.repeat){ct&&!Dt?wt.activate():L(m);return}if(ct&&S.code==="Escape"){a(Mt);return}ct!=null&&ct.flying&&S.code==="Space"&&S.preventDefault(),J.add(S.code)}}),p(window,"keyup",S=>J.delete(S.code));function A(){J.clear(),gt.set(0,0),st.firstChild.style.transform=""}p(window,"blur",A);function rt(S){const B=st.getBoundingClientRect();gt.set(S.clientX-B.left-48,S.clientY-B.top-48).clampLength(0,34),st.firstChild.style.transform="translate("+gt.x+"px,"+gt.y+"px)",gt.divideScalar(34)}st.onpointerdown=S=>{st.setPointerCapture(S.pointerId),rt(S)},st.onpointermove=S=>{st.hasPointerCapture(S.pointerId)&&rt(S)},st.onlostpointercapture=()=>{gt.set(0,0),st.firstChild.style.transform=""};let vt;i.onpointerdown=S=>{vt||(i.setPointerCapture(S.pointerId),Tt==null||Tt.start(S),vt={x:S.clientX,y:S.clientY,id:S.pointerId,total:0})},i.onpointermove=S=>{if((vt==null?void 0:vt.id)!==S.pointerId)return;const B=S.clientX-vt.x,$=S.clientY-vt.y;if(vt.total+=Math.hypot(B,$),vt.x=S.clientX,vt.y=S.clientY,Tt)return Tt.move(S,B,$,vt.total);vt.total>5&&(_=null,f-=B*.005,d=Os.clamp(d-$*.004,-1.18,1.4))},i.onpointercancel=S=>{S.pointerId===(vt==null?void 0:vt.id)&&(Tt==null||Tt.finish(!0),vt=null)},i.onpointerup=S=>{if((vt==null?void 0:vt.id)!==S.pointerId)return;const B=vt.total<6;if(vt=null,Tt==null||Tt.finish(B),!B||Dt)return;if(Tt)return Tt.tap(S);if(W.setFromCamera(new Bt(2*S.clientX/innerWidth-1,1-2*S.clientY/innerHeight),c),ct){ct.touch(W,performance.now(),s);return}const $=W.intersectObjects(ut.map(it=>it.hit),!1)[0];$&&L(et+$.object.userData.i)};let j=performance.now();const ot=new X,k=new X,V=new X(0,1,0);let G=0,nt=0;function dt(S){var $t;const B=Math.min(.075,(S-j)/1e3);if(j=S,Tt)return Tt.frame(S);if(Dt){qt(S);return}if(h&&!document.hidden&&(G++,nt+=B,G===60)){const Yt=nt>2.25?Math.max(.85,x-.2):nt<1.25?Math.min(1.25,x+.1):x;Yt!==x&&(x=Yt,w()),G=nt=0}const $=n?0:S*.001;K.rotation.y=$*.018,at.rotation.y=$*.038;const it=Yt=>Number(J.has(Yt)),yt=it("ArrowLeft")-it("ArrowRight");if(f+=yt*B*1.8,ot.set(it("KeyD")-it("KeyA")+gt.x,0,it("KeyS")-it("KeyW")+it("ArrowDown")-it("ArrowUp")+gt.y).clampLength(0,1),ct!=null&&ct.quest.talk.current){xt=!1,A(),wt.update();const Yt=u.clone(),Se=c.quaternion.clone();ct.quest.frameSpeaker(c),o.render(ct.scene,c),u.copy(Yt),c.quaternion.copy(Se);return}if(ct){const Yt=ct.flying?Math.sign(it("Space")+it("raise")-it("ShiftLeft")-it("ShiftRight")-it("lower")):0;(ot.lengthSq()||yt||vt||Yt)&&(xt=!1,ct.quest.stop());const Se=ct.quest.destination||(xt?ct.nearest:null);if(Se){ot.subVectors(Se,u),ct.flying||(ot.y=0);const Be=Math.atan2(-ot.x,-ot.z)-f;f+=Math.atan2(Math.sin(Be),Math.cos(Be))*(n?1:1-Math.exp(-B*5)),d*=Math.exp(-B*5);const Jn=ot.length(),Ei=ct.quest.destination?ct.quest.stopDistance:.6;u.addScaledVector(ot.normalize(),n?Math.max(0,Jn-Ei):Math.min(Jn,B*4.4*ct.quest.boost))}else ct.flying&&(ot.applyAxisAngle(new X(1,0,0),d),Yt&&(ot.y=Yt)),u.addScaledVector(ot.applyAxisAngle(V,f),B*(ct.flying?6.4:4.2));c.rotation.set(d,f,0,"YXZ"),Rt+=n?0:B;const[on,Je]=ct.update(Rt,u,S,s,f);wt.update(),(on.startsWith("「")||!ct.nearest)&&(xt=!1);const ln=(($t=t[m])==null?void 0:$t.id)==="SKY"&&(ct.passed>=7||!ct.nearest);Q.hidden=!ln&&(!ct.nearest||on.startsWith("「"));const cn=ln?"✧ My museum":xt?"Stop":"Follow light";Q.textContent!==cn&&(Q.textContent=cn),At.textContent!==on&&(At.textContent=on);const $e=ct.flying?(Y?"Hold ↑ ↓ to fly":"Space up · Shift down")+"　"+u.y.toFixed(1)+" m　✦ "+Je+"　◎ "+ct.passed+"/7":"Fragments　"+Je;Te(".heading div").textContent!==$e&&(Te(".heading div").textContent=$e),o.render(ct.scene,c);return}if((ot.lengthSq()||yt)&&(_=null),_){const Yt=n?1:1-Math.exp(-B*5);u.lerp(_,Yt);const Se=Math.atan2(-_.x,-_.z)-f;f+=Math.atan2(Math.sin(Se),Math.cos(Se))*Yt,d*=1-Yt,u.distanceTo(_)<.01&&Math.cos(Se)>.999&&(_=null)}else u.addScaledVector(ot.applyAxisAngle(V,f),B*2.9);u.y=0,u.clampLength(0,7.35);for(const Yt of ut)ot.subVectors(u,Yt.base.position),ot.length()<.83&&u.copy(Yt.base.position).add(ot.setLength(.83));u.y=1.56,c.rotation.set(d,f,0,"YXZ"),c.getWorldDirection(k);let Et=.86;ut.forEach(({body:Yt,base:Se,core:on,phase:Je},ln)=>{Yt.position.y=1.56+.053*Math.sin($*1.45+Je),Yt.rotation.y=$*.47+Je,on.rotation.x=$+Je,ot.subVectors(Se.position,u),ot.y=0;const cn=ot.normalize().dot(k);!_&&cn>Et&&(Et=cn,m=et+ln)});const It=ut[m-et],mt=It&&Math.hypot(u.x-It.base.position.x,u.z-It.base.position.z)<=2.65,Ot=It?(mt?"Visit":"Approach")+" · "+ye(t[m].title):"Write a dream",Nt=t[m],Pt=Nt?(t.length>12?"Room "+(et/12+1)+" · ":"")+Nt.date+"　·　"+Nt.symbols.split(" · ")[0]+"　·　"+(m+1)+" / "+t.length:"Write a dream to light a bottle";Te(".heading div").textContent!==Pt&&(Te(".heading div").textContent=Pt),Q.textContent!==Ot&&(Q.textContent=Ot,At.textContent=Y?"Move with joystick · Drag to look · Tap a bottle":"WASD to move · Drag to look · Press E"),o.render(l,c)}return e!=null&&e.direct&&(c.rotation.set(d,f,0,"YXZ"),jt(m)),e!=null&&e.direct||H.start(),o.setAnimationLoop(dt),()=>{Gt(),bt(),ct==null||ct.dispose(),v.abort(),o.setAnimationLoop(null),l.traverse(S=>{var B,$;(B=S.geometry)==null||B.dispose(),($=S.material)==null||$.dispose()}),D.forEach(S=>S.dispose()),z.dispose(),o.dispose(),o.forceContextLoss()}}export{X_ as explore};
