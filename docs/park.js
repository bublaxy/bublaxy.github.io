const english=location.pathname.startsWith('/en/')
const t=(zh,en)=>english?en:zh
const areas=[
 ['sweet','甜心岛','Candy Island',['squishy']],
 ['dream','梦境森林','Dream Forest',['luna','dream','forest']],
 ['bay','欢乐湾','Bubble Bay',['pop','claw','spark']],
 ['time','时光城','Time City',['fate','fortune']],
 ['castle','星愿城堡','Wish Castle',[]]
]
const games=new Map([...document.querySelectorAll('article')].map(card=>[card.querySelector('.start').pathname.split('/').at(-2),card]))
const panel=document.querySelector('dialog'), list=panel.querySelector('section')
const key='bublaxy:favorites'
let saved=new Set()
try{saved=new Set(JSON.parse(localStorage.getItem(key)||'[]'))}catch{}
function show(name,ids){
 panel.querySelector('h2').textContent=name
 list.replaceChildren()
 for(const id of ids){
  const card=games.get(id), path='/'+id+'/'
  const row=document.createElement('div'), link=card.querySelector('a').cloneNode(false), heart=document.createElement('button')
  link.innerHTML='<strong>'+card.querySelector('h2').textContent+'</strong><small>'+card.querySelector('p').textContent+'</small>'
  const icon=document.createElement('span')
  icon.style.backgroundImage='url(/covers/'+id+'.webp)'
  link.prepend(icon)
  // Fate counts successful arrivals. Keep the copied URL free of launch markers.
  const shareUrl=link.href
  if(id==='fate')link.hash=name===favorites.textContent?'hall-favorites':'hall-list'
  else link.onclick=()=>window.bublaxyEvent?.('open_'+id.replaceAll('-','_'))
  heart.textContent='♥'
  heart.setAttribute('aria-label',t('收藏','Favorite ')+card.querySelector('h2').textContent)
  heart.setAttribute('aria-pressed',saved.has(path))
  heart.onclick=()=>{
   if(saved.has(path))saved.delete(path);else saved.add(path)
   try{localStorage.setItem(key,JSON.stringify([...saved]))}catch{}
   heart.setAttribute('aria-pressed',saved.has(path))
   window.bublaxyEvent?.('favorite_toggle',id)
   if(name===favorites.textContent)favorites.click()
  }
  const share=document.createElement('button')
  share.className='copy'
  share.textContent='↗'
  share.title=t('复制游戏链接','Copy game link')
  share.setAttribute('aria-label',share.title+' '+card.querySelector('h2').textContent)
  share.onclick=async()=>{
   try{
    await navigator.clipboard.writeText(shareUrl)
    window.bublaxyEvent?.('share',id)
    share.textContent='✓'
    setTimeout(()=>share.textContent='↗',1600)
   }catch{prompt(share.title,shareUrl)}
  }
  row.append(link,heart,share);list.append(row)
 }
 if(!list.children.length)list.textContent=t('点游戏旁边的爱心，就能收藏到这里。','Tap a heart to save a game here.')
 if(!panel.open)panel.showModal()
 list.scrollTop=0
}
const favorites=document.querySelector('#favorites')
favorites.onclick=()=>show(favorites.textContent,[...games.keys()].filter(id=>saved.has('/'+id+'/')))
for(const [id,zh,en,ids] of areas){
 const b=document.createElement('button'), name=t(zh,en)
 b.id=id
 b.innerHTML='<b>'+name+'</b><span>'+(ids.length||games.size)+t(' 款',' games')+'  ›</span>'
 b.onclick=()=>show(ids.length?name:t('全部游戏','All games'),ids.length?ids:games.keys())
 document.querySelector('main').append(b)
}
panel.querySelector('button').onclick=()=>panel.close()
panel.onclick=e=>{if(e.target===panel)panel.close()}
