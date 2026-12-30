const games=Array.from(document.querySelectorAll("#library article"),card=>({
 card,id:card.querySelector(".start").getAttribute("href").replace(/^\/en\//,"/"),title:card.querySelector("h2").textContent,path:card.querySelector(".start").getAttribute("href")
}))
// Sample once so filtering keeps each game's size and flight path.
// Stable prominence by game, independent of filtering and card order.
const route=["luna","dream","claw","forest","pop","spark","squishy","fate"]
games.sort((a,b)=>route.indexOf(a.id.split("/")[1])-route.indexOf(b.id.split("/")[1]))
const sizes={fate:.85,squishy:1,luna:1.1,pop:1.1,claw:.96,dream:.84,spark:.70,forest:.53}
const stagger=Math.random()<.5?1:-1
const lean=Array.from({length:3},()=>Math.random()<.5?-1:1)
for(const [index,{card,id}] of games.entries()){
 const set=(name,value)=>card.style.setProperty("--"+name,value)
 const game=id.split("/")[1]
 set("factor",sizes[game] ?? .76)
 card.dataset.game=game
 set("period",12+Math.random()*10+"s")
 set("phase",-Math.random()*22+"s")
 set("direction",Math.random()<.5?"normal":"reverse")
 set("range",.5+Math.random()*.46)
 set("lean",lean[index%3]*(index%6<3?1:-1)*(.56+Math.random()*.18))
 set("rise",stagger*(index%3===1?-1:1)*(.55+Math.random()*.44))
}
const $=s=>document.querySelector(s)
const key="bublaxy:favorites"
let saved=new Set(),only=false,timer
try{saved=new Set(JSON.parse(localStorage.getItem(key)||"[]"))}catch{}
function toast(message){
 clearTimeout(timer)
 $("output").textContent=message
 timer=setTimeout(()=>$("output").textContent="",2200)
}
function render(){
 finishFlights()
 const root=$("#library")
 root.replaceChildren()
 root.scrollTop=0
 $("#all").setAttribute("aria-pressed",!only)
 $("#favorites").setAttribute("aria-pressed",only)
 games.forEach((g,i)=>{
 if(only&&!saved.has(g.id))return
 const node=g.card.cloneNode(true)
 const el=s=>node.querySelector(s)
 el(".actions").append($("template").content.cloneNode(true))
 node.append($("#preview").content.cloneNode(true))
 el(".planet").setAttribute("aria-label","Explore "+g.title)
 const mode=new URLSearchParams(location.search).getAll('ads')
 const destination=g.path+(mode.length===1 && ['test','off'].includes(mode[0])?'?ads='+mode[0]:'')
 el(".planet").href=el(".start").href=destination
 const cover=new Image()
 cover.alt=""
 cover.decoding="async"
 cover.loading=i<3?"eager":"lazy"
 cover.src="/covers"+g.id.slice(0,-1)+".webp"
 el(".orb").append(cover)
 for(const link of [el(".planet"),el(".start")])link.onclick=e=>{
   window.bublaxyEvent?.("open_"+g.id.split("/")[1].replaceAll("-","_"))
   if(paused||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
   e.preventDefault()
   link.closest("article").classList.add("launch");document.body.classList.add("enter")
   setTimeout(()=>location.assign(destination),240)
 }
 const heart=el(".heart")
 heart.setAttribute("aria-pressed",saved.has(g.id))
 heart.onclick=()=>{
 window.bublaxyEvent?.("favorite_toggle",g.id.split("/")[1])
 const add=!saved.has(g.id)
 if(add)saved.add(g.id);else saved.delete(g.id)
 try{localStorage.setItem(key,JSON.stringify([...saved]));toast(add?"Saved":"Removed")}catch{toast("Saved for this visit only")}
 if(only)render();else heart.setAttribute("aria-pressed",add)
 }
 el(".share").onclick=async()=>{
 const url=new URL(g.path,location.href).href
 try{await navigator.clipboard.writeText(url);window.bublaxyEvent?.("share",g.id.split("/")[1]);toast("Link copied")}catch{prompt("Copy game link",url)}
 }
 const group=document.createElement("div")
 group.className="game-group"
 const details=document.createElement("div")
 details.className="details"
 details.append(el("p"),el(".actions"))
 el(".info").append(details)
 const title=document.createElement("a")
 title.href=destination
 title.onclick=el(".planet").onclick
 title.textContent=g.title
 el("h2").replaceChildren(title)
 group.append(el(".info"),el(".planet"))
 node.append(group)
 root.append(node)
 })
 if(!root.children.length){
 root.innerHTML='<article><div><h2>No favorites yet</h2><button class="start">Explore</button></div></article>'
 root.querySelector('button').onclick=()=>$("#all").click()
 }
}
$("#all").onclick=()=>{only=false;render()}
$("#favorites").onclick=()=>{only=true;render()}
let paused=matchMedia("(prefers-reduced-motion: reduce)").matches
const canvas=$("canvas"),c=canvas.getContext("2d"),host=$(".host")
let w,h,x0,y0,last=0,id,elapsed=0
const balls=[],drops=[],mouse={x:-500,y:-500}
function bubble(initial){
 const r=10+Math.random()**2*Math.min(w*.06,68)
 return {x:initial?Math.random()*w:x0,y:initial?Math.random()*h:y0,r,age:initial?4:0,vx:90+Math.random()*w*.43,vy:35+Math.random()*58,phase:Math.random()*7,hue:Math.random()*115+228}
}
function pop(b){
 for(let k=0;k<15;k++){
 const a=2*Math.PI*k/15,v=60+Math.random()*90
 drops.push({x:b.x,y:b.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:0,hue:b.hue})
 }
 Object.assign(b,bubble(false))
}
function draw(b,r){
 c.save();c.translate(b.x,b.y)
 const g=c.createRadialGradient(0,0,0,0,0,r)
 const color='hsla('+b.hue+',60%,78%,'
 g.addColorStop(0,color+'.09)');g.addColorStop(.73,color+'.23)');g.addColorStop(.91,color+'.59)');g.addColorStop(1,'#fff9')
 c.fillStyle=g;c.strokeStyle='#fffd';c.lineWidth=1.4
 c.beginPath();c.arc(0,0,r,0,7);c.fill();c.stroke()
 c.beginPath();c.lineCap='round';c.lineWidth=r*.1;c.arc(0,0,r*.8,3.7,4.32);c.stroke()
 c.fillStyle='white';c.beginPath();c.arc(.02*r,-.8*r,.07*r,0,7);c.fill()
 c.beginPath();c.strokeStyle='#ffd4ef';c.arc(0,0,r*.84,.62,1.56);c.stroke();c.restore()
}
function frame(t){
 const dt=paused?0:Math.min(.045,(t-last)/1000)
 last=t;elapsed+=dt;c.clearRect(0,0,w,h)
 const orb=$('.planet')?.getBoundingClientRect()
 for(const b of balls){
 b.age+=dt
 const dx=b.x-mouse.x,dy=b.y-mouse.y,d=Math.hypot(dx,dy)+1
 const force=Math.max(0,b.r+85-d)*2
 b.x+=dt*(b.vx*Math.exp(-b.age*.33)+30*Math.sin(elapsed+b.phase)+dx/d*force)
 b.y+=dt*(-b.vy+dy/d*force)
 if(b.y< -b.r||b.x>w+b.r||b.x< -b.r)Object.assign(b,bubble(false))
 const r=b.r*Math.min(1,b.age*1.7)*(1+.045*Math.sin(3*elapsed+b.phase))
 const nearFace=Math.hypot(b.x-x0,b.y-y0)<x0*.74
 const nearGame=orb&&Math.abs(b.x-w/2)<orb.width*.57+r&&b.y<orb.bottom+190
 c.globalAlpha=nearGame?.05:nearFace?.08:.48
 draw(b,r)
 }
 c.globalAlpha=1
 for(let i=drops.length-1;i>=0;i--){
 const a=drops[i];a.t+=dt;a.x+=a.vx*dt;a.vy+=260*dt;a.y+=a.vy*dt
 if(a.t>.55)drops.splice(i,1);else draw(a,5*(1-a.t/.55))
 }
 if(!paused)id=requestAnimationFrame(frame)
}
function resize(){
 finishFlights()
 w=canvas.clientWidth;h=canvas.clientHeight
 const scale=Math.min(devicePixelRatio,1.5)
 canvas.width=w*scale;canvas.height=h*scale;c.setTransform(scale,0,0,scale,0,0)
 const box=host.getBoundingClientRect()
 x0=box.left+box.width*.85;y0=box.top+scrollY+box.height*.35
 balls.length=0
 for(let i=0;i<Math.min(12,Math.ceil(w/95));i++)balls.push(bubble(true))
 reset()
}
function reset(){
 if(paused)finishFlights()
 cancelAnimationFrame(id)
 document.body.classList.toggle("paused",paused)
 $("#motion").textContent=paused?"Resume":"Pause"
 last=performance.now();frame(last)
}
addEventListener("pointermove",e=>{mouse.x=e.pageX;mouse.y=e.pageY})
addEventListener("pointerdown",e=>{
 if(paused||e.target.closest("a,button"))return
 for(const b of balls)if(Math.hypot(e.pageX-b.x,e.pageY-b.y)<b.r+10){pop(b);break}
})
addEventListener("pageshow",()=>{document.body.classList.remove("enter");$(".launch")?.classList.remove("launch")})
$("#motion").onclick=()=>{paused=!paused;reset()}
// Animate copies outside the scroll container, leaving the real links in place.
const flights=new Set()
function finishFlights(){
 for(const flight of flights)flight.finish()
}
function blowGames(){
 if(paused||flights.size)return
 const area=$("#library").getBoundingClientRect()
 const gum=$(".gum")
 const mouth=gum.getBoundingClientRect()
 const startX=mouth.left+mouth.width*.16,startY=mouth.top+mouth.height*.5
 const links=Array.from(document.querySelectorAll(".planet"))
 const shots=links.map(link=>({link,box:link.getBoundingClientRect()}))
  .filter(({box})=>box.top>=area.top&&box.bottom<=area.bottom)
  .sort((a,b)=>b.box.left-a.box.left)
 const beat=330
 if(!shots.length)return
 const breath=gum.animate([{scale:".86"},{scale:"1.09",offset:.58},{scale:".83",offset:.86},{scale:".86"}],
  {duration:beat,iterations:shots.length,easing:"ease-in-out"})
 flights.add(breath)
 breath.onfinish=()=>flights.delete(breath)
 for(const [i,{link,box}] of shots.entries()){
  const copy=link.querySelector(".orb").cloneNode(true)
  copy.setAttribute("aria-hidden","true")
  const radius=box.width/2
  const dx=box.left+radius-startX,dy=box.top+radius-startY
  const neck=Math.min(mouth.width*.76,dx*.36)
  Object.assign(copy.style,{position:"fixed",inset:"auto",left:startX-radius+"px",top:startY-radius+"px",width:box.width+"px",height:box.height+"px",zIndex:5})
  document.body.append(copy)
  const group=link.closest(".game-group")
  group.classList.add("arriving")
  // Form a small pink bubble, then follow a curved path with a soft landing.
  const seed=mouth.width*.55/box.width
  const frames=Array.from({length:61},(_,j)=>{
   const t=j/60,u=Math.max(0,(t-.18)/.82),v=1-u
   const swell=Math.min(1,t/.18)
   const x=neck*swell+(dx-neck)*(1-v*v*(1+u*.55))
   const y=dy*u*u*(3-2*u)-Math.min(64,Math.abs(dx)*.15)*4*u*v
   const k=seed*swell+(1-seed)*u*u*(3-2*u)
   const stretch=.14*Math.sin(Math.PI*swell)
   return {transform:"translate("+x+"px,"+y+"px) scale("+k*(1+stretch)+","+k*(1-stretch)+")"}
  })
  const timing={duration:1050+Math.abs(dx)*.25,delay:i*beat,fill:"both"}
  const flight=copy.animate(frames,timing)
  const reveal=copy.querySelector("img").animate([{opacity:0},{opacity:0,offset:.24},{opacity:1,offset:.62},{opacity:1}],timing)
  flights.add(flight)
  copy.onmouseenter=()=>{if(flight.currentTime>timing.delay+timing.duration*.32){flight.pause();reveal.pause()}}
  copy.onmouseleave=()=>{if(flight.playState==="paused"){flight.play();reveal.play()}}
  copy.onclick=()=>link.click()
  flight.onfinish=()=>{
   flights.delete(flight)
   copy.remove()
   group.classList.remove("arriving")
  }
 }
}
$("#library").addEventListener("scroll",finishFlights)
render();resize();addEventListener("resize",resize)
if(!paused)blowGames()
$(".host").onclick=()=>{if(!paused){blowGames()}}
