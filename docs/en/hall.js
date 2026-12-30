const games=Array.from(document.querySelectorAll("#library article"),card=>({
 card,id:card.querySelector(".start").getAttribute("href").replace(/^\/en\//,"/"),title:card.querySelector("h2").textContent,path:card.querySelector(".start").getAttribute("href")
}))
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
 const root=$("#library")
 root.replaceChildren()
 $("#all").setAttribute("aria-pressed",!only)
 $("#favorites").setAttribute("aria-pressed",only)
 games.forEach((g,i)=>{
 if(only&&!saved.has(g.id))return
 const node=g.card.cloneNode(true)
 const el=s=>node.querySelector(s)
 el(".actions").append($("template").content.cloneNode(true))
 node.append($("#preview").content.cloneNode(true))
 el(".planet").setAttribute("aria-label","Play "+g.title)
 el(".planet").href=el(".start").href=g.path
 const scene=document.createElement("iframe")
 scene.title=g.title+" preview"
 scene.tabIndex=-1
 scene.loading="lazy"
 scene.src=g.path+"?bubble"
 scene.setAttribute("aria-hidden","true")
 if(!["/dream/","/life-reboot/"].includes(g.id))el(".orb").append(scene)
 for(const link of [el(".planet"),el(".start")])link.onclick=e=>{
   window.bublaxyEvent?.("open_"+g.id.split("/")[1].replaceAll("-","_"))
   if(paused||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
   e.preventDefault()
   link.closest("article").classList.add("launch");document.body.classList.add("enter")
   setTimeout(()=>location.assign(g.path),610)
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
 root.append(node)
 })
 if(!root.children.length){
 root.innerHTML='<article><div><h2>No favorites yet</h2><button class="start">All games</button></div></article>'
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
 if(orb){for(let k=0;k<7;k++){const p=((elapsed*.14+k/7)%1),x=x0+(orb.left+orb.width*.19-x0)*p-(w<850?Math.sin(p*Math.PI)*w*.12:0),y=y0+(orb.top+orb.height*.44-y0)*p-32*Math.sin(p*Math.PI);c.globalAlpha=Math.min(.92,p*8,(1-p)*5);draw({x,y,hue:335},3+orb.width*.071*p*p)}}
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
 w=canvas.clientWidth;h=canvas.clientHeight
 const scale=Math.min(devicePixelRatio,2)
 canvas.width=w*scale;canvas.height=h*scale;c.setTransform(scale,0,0,scale,0,0)
 const box=host.getBoundingClientRect()
 x0=box.left+box.width*.64;y0=box.top+scrollY+box.height*.465
 balls.length=0
 for(let i=0;i<Math.min(12,Math.ceil(w/95));i++)balls.push(bubble(true))
 reset()
}
function reset(){
 cancelAnimationFrame(id)
 document.body.classList.toggle("paused",paused)
 $("#motion").textContent=paused?"Resume":"Pause"
 document.querySelectorAll("iframe").forEach(f=>f.contentWindow.postMessage({pause:paused},location.origin))
 last=performance.now();frame(last)
}
addEventListener("pointermove",e=>{mouse.x=e.pageX;mouse.y=e.pageY})
addEventListener("pointerdown",e=>{
 if(paused||e.target.closest("a,button"))return
 for(const b of balls)if(Math.hypot(e.pageX-b.x,e.pageY-b.y)<b.r+10){pop(b);break}
})
addEventListener("pageshow",()=>{document.body.classList.remove("enter");$(".launch")?.classList.remove("launch")})
$("#motion").onclick=()=>{paused=!paused;reset()}
render();resize();addEventListener("resize",resize)
addEventListener("message",e=>{if(e.origin===location.origin&&e.data==="luna-ready")reset()})
$(".host").onclick=()=>{if(!paused)pop({x:x0,y:y0,hue:330})}
