const games=[{title:"今日宜",path:"/luna/",cover:"brand.jpg",type:"LUNA · 东方幻想",intro:"泛舟月下，抽一张塔罗，求一支灵签。\n在金色神树下，留个愿望给明天。"}]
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
 if(only&&!saved.has(g.path))return
 const node=$("template").content.cloneNode(true)
 const el=s=>node.querySelector(s)
 el("h1").textContent=g.title
 el("p").textContent=g.intro
 el("small").textContent="✦　游戏 "+String(i+1).padStart(2,"0")+"　·　"+g.type
 el(".planet").setAttribute("aria-label","进入"+g.title)
 el(".planet").href=el(".start").href=g.path
 el(".orb").style.backgroundImage='url('+g.cover+')'
 const heart=el(".heart")
 heart.setAttribute("aria-pressed",saved.has(g.path))
 heart.onclick=()=>{
 const add=!saved.has(g.path)
 if(add)saved.add(g.path);else saved.delete(g.path)
 try{localStorage.setItem(key,JSON.stringify([...saved]));toast(add?"已收藏":"已取消收藏")}catch{toast("收藏仅在本次访问有效")}
 render()
 }
 el(".share").onclick=async()=>{
 const url=new URL(g.path,location.href).href
 try{await navigator.clipboard.writeText(url);toast("已复制游戏链接")}catch{prompt("复制游戏链接",url)}
 }
 root.append(node)
 })
 if(!root.children.length){
 root.innerHTML='<article><div><h2>还没有收藏的游戏</h2><button class="start">回到游戏大厅</button></div></article>'
 root.querySelector('button').onclick=()=>$("#all").click()
 }
}
$("#all").onclick=()=>{only=false;render()}
$("#favorites").onclick=()=>{only=true;render()}
render()
const canvas=$("canvas"),ctx=canvas.getContext("2d")
const stars=Array.from({length:420},()=>[Math.random(),Math.random(),Math.random()**4])
let paused=matchMedia("(prefers-reduced-motion: reduce)").matches,id
function frame(t){
 ctx.clearRect(0,0,innerWidth,innerHeight)
 stars.forEach(([x,y,z],i)=>{
 ctx.fillStyle=i%2?"#ffe2fb":"#c6ebff"
 ctx.globalAlpha=.52+.4*Math.sin(t*.001+i)
 const a=x*innerWidth,b=y*innerHeight,s=z*1.45+.35
 ctx.fillRect(a,b,s,s)
 if(z>.965){ctx.fillRect(a-4,b,10,1);ctx.fillRect(a,b-4,1,10)}
 })
 if(!paused)id=requestAnimationFrame(frame)
}
function reset(){
 cancelAnimationFrame(id)
 canvas.width=innerWidth;canvas.height=innerHeight
 document.body.classList.toggle("paused",paused)
 $("#motion").textContent=paused?"开启动效":"暂停动效"
 frame(0)
}
$("#motion").onclick=()=>{paused=!paused;reset()}
addEventListener("resize",reset);reset()
