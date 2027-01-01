export function install(game,en){
  if(game==="squishy" && document.querySelector("#tools #share")) return
  if(self!==top || new URLSearchParams(location.search).has('bubble')) return
  const url = location.origin + (en?'/en/':'/') + game + '/'
  const style=document.createElement('style')
  style.textContent=`
    header #copy-game{display:inline-flex;align-items:center;justify-content:center;flex:none;
      width:36px;height:36px;margin:0;padding:0;border:1px solid currentColor;
      background:#fff2;color:inherit;border-radius:50%;pointer-events:auto;cursor:pointer}
    header #copy-game:hover{background:#fff5}
    #copy-notice{position:fixed;left:50%;top:18%;transform:translateX(-50%);z-index:999;
      padding:9px 16px;background:#392339eb;color:white;border-radius:22px;
      pointer-events:none;white-space:nowrap;font:14px system-ui}
    @media(max-width:480px){header #copy-game{width:30px;height:30px;margin-left:0}
      body:has(#go) header :is(a,button):not(#copy-game){padding:7px 8px;font-size:12px}}
    @media(max-width:365px){body:has(#go) header :is(a,button):not(#copy-game){padding:6px 4px;font-size:11px}}
  `
  document.head.append(style)
  function attach(){
    const home=document.querySelector('header a')
    if(!home) return false
    const copy=document.createElement('button')
    copy.id='copy-game'
    copy.type='button'
    copy.title=en?'Copy game link':'复制游戏链接'
    copy.setAttribute('aria-label',copy.title)
    copy.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V2m-5 5 5-5 5 5M6 10H4v11h16V10h-2"/></svg>'
    const notice=document.createElement('div')
    notice.id='copy-notice'
    notice.hidden=true
    notice.setAttribute('role','status')
    document.body.append(notice)
    let timer
    copy.onclick=async()=>{
      try{await navigator.clipboard.writeText(url)}
      catch{prompt(copy.title,url);return}
      window.bublaxyEvent?.('share',game)
      notice.textContent=en?'Game link copied':'已复制游戏链接'
      notice.hidden=false
      clearTimeout(timer)
      timer=setTimeout(()=>notice.hidden=true,1800)
    }
    home.parentElement.append(copy)
    return true
  }
  if(!attach()){
    const observer=new MutationObserver(()=>{if(attach())observer.disconnect()})
    observer.observe(document.documentElement,{subtree:true,childList:true})
    setTimeout(()=>observer.disconnect(),30000)
  }
}
