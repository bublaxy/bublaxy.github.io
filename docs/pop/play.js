const radii=[22,28,35,43,52,63,75,89,104,120,138]
const clamp=(x,r)=>Math.max(r,Math.min(600-r,x))
function ball(k,x,y){
 return {k,x,y,r:radii[k],vx:0,vy:0,age:0,hit:false}
}
function draw(n){
 const v=Math.random()*(n<5?85:100)
 return v<35?0:v<65?1:v<85?2:v<95?3:4
}
function start(lesson=false){
 return {balls:lesson?[ball(0,220,778),ball(1,275,772)]:[],x:lesson?220:300,k:lesson?0:draw(0),next:lesson?0:draw(1),score:0,count:0,danger:0,tick:0,last:-100,chain:0,cool:0,high:0,found:[]}
}
function drop(s){
 if(s.cool||s.danger>=120||s.falling?.y<0)return
 const r=radii[s.k], x=clamp(s.x,r)
 if(s.balls.some(b=>Math.hypot(b.x-x,b.y+r)<r+b.r))return false
 const b=ball(s.k,x,-r)
 s.balls.push(b);s.falling=b;s.cool=27;s.chain=0;s.count++
 s.k=s.next;s.next=draw(s.count+1);s.x=clamp(x,radii[s.k])
 return b
}
function step(s,merge){
 s.tick++;if(s.cool)s.cool--
 const a=s.balls
 for(const b of a){
  b.age++;b.vy=Math.min(1500,b.vy*.993+30);b.vx*=.993
  b.x+=b.vx/60;b.y+=b.vy/60
 }
 const used=new Set(),born=[]
 for(let pass=0;pass<9;pass++){
  for(let i=0;i<a.length;i++){
   const b=a[i]
   if(used.has(b))continue
   for(let j=i+1;j<a.length;j++){
    const c=a[j],r=b.r+c.r,dx=c.x-b.x,dy=c.y-b.y
    if(Math.abs(dx)>r||Math.abs(dy)>r||used.has(c))continue
    const d=Math.hypot(dx,dy)
    if(d>r)continue
    b.hit=c.hit=true
    if(b.k===c.k){
     used.add(b);used.add(c)
     const k=b.k+1,x=(b.x+c.x)/2,y=(b.y+c.y)/2
     if(k<11){
      const n=ball(k,clamp(x,radii[k]),Math.min(y,800-radii[k]))
      n.hit=true;n.vx=(b.vx+c.vx)/2;n.vy=Math.min(300,(b.vy+c.vy)/2)
      born.push(n)
     }
     s.chain=s.tick-s.last<=48?s.chain+1:1;s.last=s.tick
     const pts=10*2**(k-1)*Math.min(3,.5+s.chain*.5)
     s.score+=pts;merge(k,x,y,pts);break
    }
    const nx=d?dx/d:1,ny=d?dy/d:0,w=c.r**2/(b.r**2+c.r**2)
    const push=r-d, impulse=Math.max(0,1.1*((b.vx-c.vx)*nx+(b.vy-c.vy)*ny))
    b.x-=nx*push*w;b.y-=ny*push*w;c.x+=nx*push*(1-w);c.y+=ny*push*(1-w)
    b.vx-=nx*impulse*w;b.vy-=ny*impulse*w;c.vx+=nx*impulse*(1-w);c.vy+=ny*impulse*(1-w)
   }
   if(b.y+b.r>=800){b.hit=true;b.y=800-b.r;b.vy=Math.min(0,-b.vy*.1);b.vx*=.95}
   if(b.x!==clamp(b.x,b.r)){b.x=clamp(b.x,b.r);b.vx*=-.2}
  }
 }
 if(used.size)s.balls=a.filter(b=>!used.has(b)).concat(born)
 if(s.falling&&(s.falling.y>=0||used.has(s.falling)))s.falling=null
 s.danger=s.balls.some(b=>(b.hit||b.age>=72)&&b.y-b.r<110)?s.danger+1:0
}
const $=id=>document.getElementById(id), field=$('field'),ctx=field.getContext('2d'),menu=$('menu'),hero=$('hero')
const preview=self!==top||new URLSearchParams(location.search).has('bubble')
const site=!!$('home')
const track=name=>{if(!preview)window.bublaxyEvent?.(name,'pop')}
let adPaused=false
if(preview)document.body.classList.add('bubble')
else addEventListener('error',()=>track('pop_error'))
await hero.decode().catch(()=>track('pop_error'))
const colors=['#59c6ff','#ff638a','#ff996f','#ae7beb','#62d9bc','#ff94cb','#91b0ff','#ffbd61','#ff8ead','#a282ff','#ffc138']
const sprites=colors.map((color,k)=>{
 const el=document.createElement('canvas');el.width=el.height=320
 const c=el.getContext('2d');c.translate(160,160);c.scale(1.55,1.55)
 function oval(x,y,a,b,col,rot=0){c.fillStyle=col;c.beginPath();c.ellipse(x,y,a,b,rot,0,7);c.fill()}
 const g=c.createRadialGradient(-23,-34,5,0,0,100)
 ;['#ffffff',color+'88',color,'#fff8f4',color].forEach((t,i)=>g.addColorStop([0,.62,.87,.96,1][i],t))
 oval(0,0,100,100,g)
 if(k>=7&&hero.naturalWidth){
  c.save();c.beginPath();c.arc(0,0,79,0,7);c.clip()
  if(k===7)c.drawImage(hero,225,725,250,250,-80,-80,160,160)
  else c.drawImage(hero,90,60,700,700,-80,-80,160,160)
  c.restore()
 }
 if(k===1)for(let i=-1;i<=1;i++)oval(i*24,-66,12,25,'#51b288',i*.94)
 if(k===3)for(const [x,y] of [[-25,-27],[26,-27],[0,13]]){oval(x,y,26,26,'#9661d5');oval(x-7,y-10,8,6,'#ffffffba')}
 if(k===4){c.beginPath();for(let t=0;t<14;t+=.1)c.lineTo(4*t*Math.cos(t),4*t*Math.sin(t));c.lineWidth=10;c.strokeStyle='#fff';c.stroke()}
 if([2,5,6,9,10].includes(k)){c.font='bold 94px system-ui';c.textAlign='center';c.fillStyle='#ff668f';c.fillText(({2:'♥',5:'🌸',6:'☁️',9:'🌈',10:'👑'})[k],0,k>6?-22:29)}
 if(k<7){
  for(const x of [-1,1]){oval(x*31,12,8,11,'#61394f');oval(x*31-2,8,3,3,'white');oval(x*47,30,12,7,'#ff739aab')}
  c.beginPath();c.arc(0,20,11,.2,Math.PI-.2);c.strokeStyle='#61394f';c.lineWidth=5;c.stroke()
 }
 oval(-50,-57,23,11,'#ffffffed',-.64);oval(-70,-28,7,7,'white');oval(58,52,16,6,'#ffffffa0',-.8)
 return el
})
let data={}
try{if(!preview)data=JSON.parse(localStorage.getItem('bublaxy.pop.1'))||{}}catch{}
let {en=false,best=0,seen=[],mute=false,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches}=data
if(site)en=location.pathname.startsWith('/en/')
if(!Array.isArray(seen))seen=[]
if(data.save&&(!['tick','count','score','x','danger','cool','chain','last','high'].every(k=>Number.isFinite(data.save[k]))||!Array.isArray(data.save.balls)||!Array.isArray(data.save.found)||!radii[data.save.k]||!radii[data.save.next]||data.save.balls.some(b=>!b||b.r!==radii[b.k]||!Number.isFinite(b.x+b.y+b.vx+b.vy)))){data.save=null;track('pop_error')}
let s=data.save||start(!data.played),fx=[],pointer=null,audio,notice='',until=0
if(s.falling)s.falling=s.balls.at(-1)
const t=(a,b)=>en?b:a
const names=()=>t('小泡泡 草莓 蜜桃 葡萄 糖果 樱花 棉花云 小朵朵 小云云 彩虹云云 皇冠云云','Bubble Berry Peach Grape Candy Sakura Cloud Duoduo Yunyun Rainbow Crown').split(' ')
function save(){
 if(preview)return
 try{localStorage.setItem('bublaxy.pop.1',JSON.stringify({played:true,en,best,seen,mute,reduce,save:s.danger>=120?null:s}))}catch{$('mini').textContent=t('无法保存','Save unavailable')}
}
function album(target){
 target.innerHTML=''
 names().forEach((name,i)=>{
  const row=document.createElement('div'),icon=document.createElement('canvas')
  row.className='row';icon.width=icon.height=88;icon.style.width='40px'
  icon.getContext('2d').drawImage(sprites[i],0,0,88,88)
  row.append(icon,name);const mark=document.createElement('span');mark.textContent=seen.includes(i)?'✓':'·';row.append(mark);target.append(row)
 })
}
function labels(){
 document.documentElement.lang=en?'en':'zh-CN'
 $('pause').ariaLabel=t('暂停','Pause')
 $('sound').ariaLabel=mute?t('开启声音','Enable sound'):t('静音','Mute')
 field.ariaLabel=t('拖动瞄准，松手落下。也可用方向键和空格。','Drag and release, or use arrow keys and Space.')
 const dict={title:t('泡泡大合成','Cloud bubbles'),how:t('同款相碰就升级<br>别让泡泡越过粉线','Merge matching bubbles.<br>Stay below the line.'),lang:t('English','中文'),points:t('本局','Score'),record:t('最高','Best'),next:t('下一颗','Next'),book:t('图鉴','Book'),album:t('进化图鉴','Collection')+' · '+seen.length+'/11',sound:mute?'🔇':'🔊'}
 for(const [id,v] of Object.entries(dict))$(id).innerHTML=v
 album($('list'));hud()
}
function hud(){
 $('score').textContent=s.score;$('best').textContent=best
 const c=$('peek').getContext('2d');c.clearRect(0,0,96,96);c.drawImage(sprites[s.next],4,4,88,88)
}
function discover(k){
 s.high=Math.max(k,s.high)
 if(!seen.includes(k)){seen.push(k);s.found.push(k);labels()}
}
function beep(k){
 if(mute||!audio)return
 const o=audio.createOscillator(),g=audio.createGain(),a=audio.currentTime
 o.frequency.value=320+90*k;o.frequency.exponentialRampToValueAtTime(800+130*k,a+.105)
 g.gain.value=.07;g.gain.exponentialRampToValueAtTime(.0001,a+.17)
 o.connect(g).connect(audio.destination);o.start();o.stop(a+.18)
}
function message(str){notice=str;until=performance.now()+1800}
function merged(k,x,y,pts){
 best=Math.max(best,s.score);if(k<11)discover(k)
 fx.push({x,y,pts,age:0,chain:s.chain,k});hud();beep(k)
 if(s.count===1)message(t('同款碰到就升级！','Match to upgrade!'))
}
function release(){
 if(menu.open||preview||adPaused)return
 if(!mute&&window.AudioContext){audio??=new AudioContext();audio.resume()}
 const b=drop(s)
 if(b===false)message(t('换个位置','Try another spot'))
 if(b){if(s.count===1)track("pop_start");discover(b.k);beep(0);hud();save()}
}
function show(mode='pause'){
 pointer=null
 if(!menu.open)menu.showModal()
 save();menu.replaceChildren()
 const over=s.danger>=120
 function add(tag,str,fn){const el=document.createElement(tag);el.textContent=str;if(fn)el.onclick=fn;menu.append(el);return el}
 const btn=(str,f)=>add('button',str,f)
 function restart(){track('pop_replay');s=start();fx=[];until=0;menu.close();hud();save()}
 if(mode==='book'){
  add('h2',$('album').textContent);album(add('div',''));btn(t('返回','Back'),()=>show());return
 }
 if(mode==='confirm'){
  add('h2',t('结束本局并重新开始？','Restart this round?'));btn(t('继续本局','Continue'),()=>menu.close());btn(t('重新开始','Restart'),restart);return
 }
 add('h2',over?t('罐子满啦！','Jar full!'):t('已暂停','Paused'))
 add('p',t('本局 ','Score ')+s.score+t(' · 最高 ',' · Best ')+best)
 if(over){
  add('p',t('最高造型 · ','Top · ')+names()[s.high])
  if(s.found.length)add('p',t('新发现 · ','New · ')+s.found.map(i=>names()[i]).join(' / '))
  const ads=window.GameAds
  if(ads&&!s.revived)btn(ads.label(),async()=>{
   if(!await ads.reward())return
   s.balls=s.balls.filter(b=>b.y-b.r>=160)
   s.danger=0;s.falling=null;s.cool=0;s.revived=true
   menu.close();hud();save()
  })
  btn(t('再来一局','Play again'),async()=>{if(ads)await ads.next();restart()})
 }else btn(t('继续游戏','Resume'),()=>menu.close())
 btn(t('查看图鉴','Collection'),()=>show('book'))
 if(!over){
  btn(t('声音','Sound')+' '+(mute?'OFF':'ON'),()=>{mute=!mute;labels();show()})
  btn(t('减少动效','Reduce motion')+' '+(reduce?'ON':'OFF'),()=>{reduce=!reduce;show()})
  btn(t('重新开始','Restart'),()=>show('confirm'))
 }
 btn(t('English','中文'),switchLanguage)
 if(site)btn(t('返回大厅','Game lobby'),()=>{save();location.assign($('home').href)})
}
menu.oncancel=e=>{if(s.danger>=120)e.preventDefault()}
$('pause').onclick=()=>show();$('book').onclick=()=>show('book')
function switchLanguage(){
 if(site){save();location.assign(en?'/pop/':'/en/pop/');return}
 en=!en;labels();save();if(menu.open)show()
}
$('lang').onclick=switchLanguage
$('sound').onclick=()=>{mute=!mute;labels();save()}
function aim(e){
 const rect=field.getBoundingClientRect(),x=(e.clientX-rect.left)*640/rect.width-20
 s.x=clamp(x,radii[s.k])
 return x>=0&&x<=600&&e.clientY>=rect.top&&e.clientY<=rect.bottom
}
field.onpointerdown=e=>{
 if(pointer!==null||e.button!==0||!e.isPrimary)return
 document.activeElement.blur();pointer=e.pointerId;field.setPointerCapture(pointer);aim(e)
}
field.onpointermove=e=>{if(pointer===e.pointerId||pointer===null&&e.pointerType==='mouse')aim(e)}
field.onpointerup=e=>{if(pointer===e.pointerId){pointer=null;if(aim(e))release()}}
field.onpointercancel=e=>{if(pointer===e.pointerId)pointer=null}
onkeydown=e=>{
 if(menu.open||preview||adPaused)return
 if(e.key==='Escape')return show()
 if(e.target.tagName==='BUTTON')return
 if(e.key==='ArrowLeft'||e.key==='ArrowRight')s.x=clamp(s.x+(e.key==='ArrowLeft'?-16:16),radii[s.k])
 if(e.code==='Space'){e.preventDefault();if(!e.repeat)release()}
}
document.onvisibilitychange=()=>{if(!preview&&document.hidden&&!menu.open)show()}
onpagehide=save
function render(){
 const c=ctx
 c.setTransform(2,0,0,2,40,312);c.clearRect(-20,-156,640,980)
 function box(x,y,w,h,r,fill,stroke,l=2){
  c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill()
  if(stroke){c.lineWidth=l;c.strokeStyle=stroke;c.stroke()}
 }
 function line(x,y,a,b,col,w){
  c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.strokeStyle=col;c.lineWidth=w;c.stroke()
 }
 const glass=c.createLinearGradient(0,0,600,0)
 ;['#c6f7ed','#fffdf4ee','#fff5eae0','#fffdf4ee','#c6f7ed'].forEach((v,i)=>glass.addColorStop([0,.07,.5,.93,1][i],v))
 box(-6,0,612,808,48,glass,'#fff',10)
 box(-3,0,606,802,44,'#ffffff12','#90d9ca',6)
 box(-15,-9,630,30,15,'#aff0de','#fff',5)
 box(-3,-3,605,9,5,'#ffffffcc')
 c.setLineDash([12,10]);line(4,110,596,110,s.danger?'#ea375e':'#fa95ac',4);c.setLineDash([])
 const {x,k}=s,r=radii[k]
 let to=800-r,target
 for(const b of s.balls){
  const dy=Math.sqrt((r+b.r)**2-(x-b.x)**2)
  if(b.y-dy<to){to=b.y-dy;target=b}
 }
 if(!s.cool){
  c.setLineDash([6,10]);line(x,-r,x,to,'#ac78948a',3);c.setLineDash([])
  c.globalAlpha=.29;c.drawImage(sprites[k],x-r,to-r,r*2,r*2);c.globalAlpha=1
 }
 for(const b of s.balls){
  if(!s.cool&&target===b&&b.k===k){c.shadowColor='#ffad32';c.shadowBlur=28}
  const size=b.r*(reduce||!b.hit?1:1+.08*Math.sin(b.age*.55)*Math.max(0,1-b.age/14))
  c.drawImage(sprites[b.k],b.x-size,b.y-size,size*2,size*2);c.shadowBlur=0
 }
 if(!s.cool){
  const side=x>300?-1:1,hx=x+side*(r+54)
  c.save();c.beginPath();c.arc(hx,-79,54,0,7);c.clip();if(hero.naturalWidth)c.drawImage(hero,hx-54,-133,108,152);c.restore()
  c.drawImage(sprites[k],x-r,-75-r,2*r,2*r)
 }
 c.textAlign='center';c.font='bold 32px system-ui'
 for(const f of fx){
  const p=f.age/48,y=f.y-48-(reduce?0:70*p)
  c.globalAlpha=Math.min(1,3-3*p)
  if(!reduce){
   c.beginPath();c.arc(f.x,f.y,(radii[f.k]||138)*(1+p),0,7);c.strokeStyle='#fff';c.lineWidth=5;c.stroke()
   if(f.chain>1||f.k===11)for(let i=0;i<10;i++){c.fillStyle=i%2?'#ff7799':'#ffc047';c.fillText('✦',f.x+Math.sin(i*3.77)*155*p,f.y+Math.cos(i*3.77)*155*p)}
  }
  const str='+'+f.pts+(f.chain>1?'  '+t('连锁','Combo')+' '+f.chain:'')
  c.lineWidth=7;c.strokeStyle='white';c.strokeText(str,clamp(f.x,116),y);c.fillStyle='#c74173';c.fillText(str,clamp(f.x,116),y);c.globalAlpha=1
 }
 if(s.danger)box(0,96,600*s.danger/120,10,5,'#f14e75')
 const hint=s.danger?t('快满了！快合成','Merge quickly!'):performance.now()<until?notice:t('拖动瞄准，松手落下','Drag & release')
 if($('hint').textContent!==hint)$('hint').textContent=hint
}
let last=performance.now(),acc=0
function frame(now){
 acc+=Math.min(83,now-last);last=now
 while(acc>=1000/60){
  acc-=1000/60
  if(menu.open||adPaused||s.danger>=120)continue
  step(s,merged);fx=fx.filter(f=>++f.age<48)
  if(s.danger>=120){track('pop_complete');show()}
  else if(s.tick%120===0&&s.count)save()
 }
 if(!menu.open&&!adPaused)render()
 requestAnimationFrame(frame)
}
if(preview){
 let paused=reduce,time=0
 const paint=()=>{
  ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,1280,1960)
  for(const [k,x,y,r] of [[1,390,1100,219],[3,902,1070,185],[8,668,772,264],[0,348,786,98],[4,754,1290,106]]){
   ctx.drawImage(sprites[k],x-r,y-r+Math.sin(time+k)*24,r*2,r*2)
  }
 }
 paint()
 addEventListener('message',e=>{if(e.origin===location.origin&&typeof e.data?.pause==='boolean')paused=e.data.pause})
 setInterval(()=>{if(!paused&&!document.hidden){time+=.06;paint()}},65)
}else{
 addEventListener('bublaxy:ad',e=>{
  adPaused=e.detail==='pause';pointer=null;field.inert=adPaused
  if(adPaused)audio?.suspend();else if(!mute)audio?.resume()
 })
 labels();render();if(data.save)show();requestAnimationFrame(frame);track('game_ready')
}
