const sky=document.createElement('div')
sky.className='sky'
let seed=83
const random=()=> (seed=seed*16807%2147483647)/2147483647
for(let i=0;i<225;i++){
 const dot=document.createElement('i')
 dot.style.cssText='left:'+random()*100+'%;top:'+random()*93+'%;--s:'+(i%17?1+random()*2:6+random()*7)+'px;animation-delay:-'+random()*5+'s'
 if(!(i%17))dot.textContent='✦'
 sky.append(dot)
}
document.body.prepend(sky)
for(const button of document.querySelectorAll('main button')){
 const globe=document.createElement('div')
 globe.className='globe'
 globe.innerHTML=button.id!=='castle'?'<div class="toy"></div>':'<img src="/cloud-kids.webp" alt="">'
 button.prepend(globe)
 if(button.id==='castle'){
 button.querySelector('b').textContent=t('全部游戏','All games')
 button.querySelector('span').textContent=games.size
 }
}
const motion=document.createElement('button')
motion.textContent='Ⅱ'
motion.setAttribute('aria-label',t('暂停或继续动效','Toggle motion'))
motion.onclick=()=>motion.textContent=document.body.classList.toggle('still')?'▷':'Ⅱ'
document.querySelector('header').insertBefore(motion,favorites)

const world=document.querySelector('main')
const viewport=document.createElement('div')
viewport.className='viewport'
world.before(viewport)
viewport.append(world)
const controls=document.createElement('div')
controls.className='controls'
controls.innerHTML='<button aria-label="'+t('缩小','Zoom out')+'">−</button><output>100%</output><button aria-label="'+t('放大','Zoom in')+'">+</button><button>'+t('回到全景','Reset')+'</button>'
viewport.after(controls)
const hint=document.createElement('div')
hint.className='hint'
hint.textContent=t('拖动探索 · 滚轮或双指缩放 · 点击地标进入','Drag to explore · Scroll or pinch to zoom · Select a landmark')
controls.before(hint)
for(let i=0;i<150;i++){
 const star=document.createElement('i')
 star.style.cssText='left:'+(random()*200-50)+'%;top:'+(random()*200-50)+'%;--s:'+(random()*3+1)+'px'
 world.prepend(star)
}
let camera={x:0,y:0,k:1},previous=null,active=null
const clamp=(n,max)=>Math.max(-max,Math.min(max,n))
function draw(animated=false){
 const {x,y,k}=camera
 world.classList.toggle('moving',animated)
 world.style.transform='translate('+x+'px,'+y+'px) scale('+k+')'
 controls.querySelector('output').textContent=Math.round(k*100)+'%'
}
function bound(){
 const {k}=camera
 camera.x=clamp(camera.x,world.clientWidth*.46*k)
 camera.y=clamp(camera.y,world.clientHeight*.46*k)
}
function zoom(factor,x=0,y=0,animated=false){
 const k=Math.min(3,Math.max(.65,camera.k*factor))
 camera.x=x+(camera.x-x)*k/camera.k
 camera.y=y+(camera.y-y)*k/camera.k
 camera.k=k
 bound();draw(animated)
}
const [minus,plus,reset]=controls.querySelectorAll('button')
minus.onclick=()=>zoom(.8,0,0,true)
plus.onclick=()=>zoom(1.25,0,0,true)
reset.onclick=()=>{camera={x:0,y:0,k:1};draw(true)}
viewport.addEventListener('wheel',e=>{
 e.preventDefault()
 const rect=viewport.getBoundingClientRect()
 zoom(Math.exp(-e.deltaY*(e.deltaMode?.04:.0018)),e.clientX-rect.width/2,e.clientY-rect.top-rect.height/2)
},{passive:false})
const points=new Map()
let dragged=false,start
function gesture(){
 const [a,b=a]=points.values()
 return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.hypot(a.x-b.x,a.y-b.y)}
}
viewport.onpointerdown=e=>{
 if(e.button!==0)return
 if(!points.size){dragged=false;start=e}
 else dragged=true
 points.set(e.pointerId,e)
 e.target.setPointerCapture(e.pointerId)
}
viewport.onpointermove=e=>{
 if(!points.has(e.pointerId))return
 if(!dragged&&Math.hypot(e.x-start.x,e.y-start.y)<6)return
 dragged=true
 const old=gesture()
 points.set(e.pointerId,e)
 const cur=gesture(),r=viewport.getBoundingClientRect()
 camera.x+=cur.x-old.x;camera.y+=cur.y-old.y
 zoom(old.d?cur.d/old.d:1,cur.x-r.width/2,cur.y-r.top-r.height/2)
}
viewport.onpointerup=viewport.onpointercancel=viewport.onlostpointercapture=e=>points.delete(e.pointerId)
viewport.addEventListener('click',e=>{
 if(dragged&&e.detail){e.preventDefault();e.stopPropagation()}
},true)
function focusPlanet(){
 const w=world.clientWidth,h=world.clientHeight
 const narrow=matchMedia('(max-width:740px) and (orientation:portrait)').matches
 const k=Math.min(2.6,Math.min(w*(narrow?.52:.36),h*(narrow?.33:.64))/active.querySelector('.globe').offsetWidth)
 camera={x:(narrow?0:-.23*w)-(active.parentElement.offsetLeft+active.offsetLeft-active.parentElement.offsetWidth/2-w/2)*k,y:(narrow?-.30*h:0)-(active.parentElement.offsetTop+active.offsetTop-active.parentElement.offsetHeight/2-h/2)*k+16*k,k}
 draw(true)
}
for(const button of world.querySelectorAll('button:not(#castle)')){
 const open=button.onclick
 button.onclick=()=>{
  previous={...camera};active=button
  world.classList.add('inside');button.classList.add('chosen')
  panel.classList.add('zone')
  panel.querySelector('button').textContent=t('← 返回星域','← Back')
  panel.querySelector('button').setAttribute('aria-label',t('返回星域','Back to map'))
  focusPlanet();open()
 }
}
panel.onclose=()=>{
 if(!active)return
 active.classList.remove('chosen');world.classList.remove('inside')
 panel.classList.remove('zone')
 panel.querySelector('button').textContent='×'
 panel.querySelector('button').setAttribute('aria-label',t('关闭','Close'))
 camera=previous;active=null;bound();draw(true)
}
window.addEventListener('resize',()=>{if(active)focusPlanet();else{bound();draw()}})
const allButton=document.querySelector('#castle')
allButton.textContent=t('全部游戏','All games')
favorites.before(allButton)
const host=document.createElement('div')
host.className='host'
host.innerHTML='<img alt="云云" src="/covers/side.webp"><div></div>'+Array.from({length:6},(_,n)=>'<em style="animation-delay:-'+n*1.5+'s"></em>').join('')
world.prepend(host)
const trail=document.createElementNS('http://www.w3.org/2000/svg','svg')
trail.classList.add('trail')
trail.setAttribute('aria-hidden','true')
world.prepend(trail)
for(const [id,zh,en,ids] of areas.slice(0,4)){
 const planet=document.getElementById(id)
 const cluster=document.createElement('div')
 cluster.className='cluster '+id
 planet.before(cluster)
 cluster.append(planet)
 for(const game of ids){
  const card=games.get(game)
  const a=card.querySelector('a').cloneNode(false)
  a.className='little'
  a.textContent=card.querySelector('h2').textContent.replace(' · 试玩','')
  const pic=document.createElement('em')
  pic.style.backgroundImage='url(/covers/'+game+'.webp)'
  a.prepend(pic)
  if(game==='fate')a.hash='hall-map'
  else a.onclick=()=>window.bublaxyEvent?.('open_'+game.replaceAll('-','_'))
  cluster.append(a)
 }
}
function route(){
 const point=el=>[el.offsetLeft,el.offsetTop]
 const [x,y]=point(host.querySelector('div'))
 const start=[x+host.offsetLeft,y+host.offsetTop]
 const order=innerWidth<=740?['bay','sweet','dream','time']:['sweet','dream','time','bay']
 const pts=[start,...order.map(id=>[world.querySelector('.'+id).offsetLeft+(innerWidth>740&&innerWidth>innerHeight?-.14*world.querySelector('.'+id).offsetWidth:0),world.querySelector('.'+id).offsetTop])]
 let d='M'+start
 for(let j=1;j<pts.length;j++){
 const [a,b]=pts[j-1],[c,e]=pts[j]
 const dx=c-a,dy=e-b
 d+=' C'+[a+dx*.48+dy*.24,b+dy*.48-dx*.24]+' '+[c-dx*.45-dy*.22,e-dy*.45+dx*.22]+' '+[c,e]
 }
 trail.innerHTML='<path d="'+d+'" fill="none" stroke="#fff6bd" stroke-width="5" stroke-dasharray="1 14" stroke-linecap="round"/>'
 const path=trail.firstChild
 for(let n=1;n<13;n++){
 const p=path.getPointAtLength(path.getTotalLength()*n/13)
 const star=document.createElementNS(trail.namespaceURI,'path')
 star.setAttribute('d','M0 -11 Q2 -2 10 0 Q2 2 0 11 Q-2 2 -10 0 Q-2 -2 0 -11')
 star.setAttribute('transform','translate('+p.x+' '+p.y+')')
 star.setAttribute('fill','#ffbf54');star.setAttribute('stroke','white');star.setAttribute('stroke-width','2')
 trail.append(star)
 }
}
new ResizeObserver(route).observe(world)
route()

// Local coordinates keep the contours aligned with the moving attractions.
const contours={
 sweet:'M10 52 Q-2 51 5 39 Q7 31 16 28 Q16 18 31 16 Q34 10 43 10 C42 -2 60 -2 59 13 Q75 13 79 24 Q92 25 94 38 Q102 49 91 52 L87 86 Q86 98 50 98 Q13 98 12 86 Z',
 dream:'M11 72 C-2 69 -2 47 9 39 C3 22 18 10 27 14 C31 -1 48 -3 56 10 C66 1 79 8 81 22 C96 17 102 40 95 53 C102 72 86 82 78 78 C74 95 61 101 51 95 C39 102 28 98 24 92 C13 95 7 83 11 72Z',
 bay:'M6 76 C-4 43 14 3 49 3 C84 3 104 43 94 76 L98 88 Q101 96 93 96 H7 Q-1 96 2 88 Z',
 time:'M6 91 L6 44 Q6 41 10 39 L24 22 L24 18 L43 4 Q45 2 47 4 L64 18 V22 L82 22 Q86 22 88 28 L96 42 Q98 46 93 47 V90 Q93 96 87 96 H12 Q6 96 6 91Z'
}
const detail={
 sweet:'<path d="M9 52 Q17 53 23 46 T39 45 T55 46 T72 45 T91 52 M17 28 Q30 30 42 22 T77 24" fill="none"/><path d="M43 10 Q41 0 50 2 Q60 1 59 12 L53 18 Q50 20 43 10" fill="#eb7286"/><path d="M47 5 L42 0 L50 2 L54 -2 L54 3 L60 5 L52 6 L49 10Z" fill="#94be80"/>',
 dream:'<path d="M68 8 Q60 21 73 27 Q63 29 61 20 Q60 11 68 8" fill="#ffda84"/>',
 bay:'<path d="M8 73 C0 37 20 8 49 8 C78 8 100 40 92 73 M6 88 H94" fill="none"/>'+[[6,54],[13,30],[28,12],[49,5],[70,12],[86,30],[94,54]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="2" ry="3.6" fill="#fff3cb"/>`).join(''),
 time:'<path d="M24 22 H64 L45 4Z M64 22 L75 43 H94 M45 4 V-3" fill="#ffc275"/><circle cx="45" cy="15" r="5" fill="#fff6db"/><path d="M45 11 V15 L48 17" stroke="#be7945" fill="none"/>'
}
for(const [id,d] of Object.entries(contours)){
 const region=world.querySelector('.'+id)
 region.insertAdjacentHTML('beforeend',`<svg class="land" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
 <defs><radialGradient id="fill-${id}" cx=".45" cy=".44" r=".6">
 <stop stop-color="#fff" stop-opacity=".67"/><stop offset=".68" stop-color="currentColor" stop-opacity=".54"/><stop offset="1" stop-color="currentColor" stop-opacity=".88"/>
 </radialGradient></defs>
 <path d="${d}" fill="url(#fill-${id})" stroke="#fff" stroke-width="2.5" vector-effect="non-scaling-stroke"/>
 <path d="${d}" transform="translate(2 2) scale(.96)" fill="none" stroke="#ffffff88" stroke-width="1.3" stroke-dasharray="3 5" vector-effect="non-scaling-stroke"/>
 <g class="trim" stroke="#ffffffcf" stroke-width=".55" stroke-linejoin="round">${detail[id]}</g>
 </svg>`)
}
const proportionObserver=new ResizeObserver(entries=>{
 for(const {target,contentRect:r} of entries){
  if(!r.width)continue
  const ratio=Math.min(1.3,r.height/r.width)
  const sweet=target.classList.contains('sweet')
  for(const part of target.querySelectorAll('.trim > :not(:first-child)')){
   const x=sweet?50:45
   part.setAttribute('transform','translate('+x+' 0) scale('+ratio+' 1) translate('+(-x)+' 0)')
  }
 }
})
document.querySelectorAll('.sweet,.time').forEach(region=>proportionObserver.observe(region))
