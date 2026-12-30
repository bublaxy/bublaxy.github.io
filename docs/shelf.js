;(()=>{
 const shelf=document.querySelector('#library')
 const nav=document.createElement('div')
 nav.className='shelf-nav'
 const en=document.documentElement.lang==='en'
 const controls=[-1,1].map((dir,i)=>{
   const button=document.createElement('button')
   button.setAttribute('aria-label',(en?['Previous game','Next game']:['上一款游戏','下一款游戏'])[i])
   button.textContent=i?'→':'←'
   button.onclick=()=>{
     const [first,second]=shelf.children
     if(second)shelf.scrollBy({left:dir*(second.offsetLeft-first.offsetLeft),behavior:document.body.classList.contains('paused')?'instant':'smooth'})
   }
   nav.append(button)
   return button
 })
 function update(){
   const end=shelf.scrollWidth-shelf.clientWidth
   nav.hidden=end<2||shelf.children.length<2
   controls[0].disabled=shelf.scrollLeft<2
   controls[1].disabled=shelf.scrollLeft>=end-2
 }
 shelf.after(nav)
 shelf.addEventListener('scroll',update,{passive:true})
 new ResizeObserver(update).observe(shelf)
 new MutationObserver(update).observe(shelf,{childList:true})
 update()
})()
