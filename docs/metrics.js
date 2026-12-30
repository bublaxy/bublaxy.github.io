;(() => {
  if (self !== top || new URLSearchParams(location.search).has('bubble')) return
  const id = document.querySelector('meta[name="ga4"]')?.content ||
    (location.hostname === 'bublaxy.github.io' ? 'G-C5Y42MLZWE' : '')
  const en = location.pathname.startsWith('/en/')
  const game = location.pathname.match(/^\/(?:en\/)?(claw|luna)\/(?:index.html)?$/)?.[1]
  if (game) import('/game-tools.js').then(m=>m.install(game,en)).catch(console.warn)
  const events = new Set('site_view open_luna open_claw favorite_toggle game_ready grab_start grab_win grab_miss draw_start draw_complete wish_saved share'.split(' '))
  const key = 'bublaxy:analytics'
  let active = false
  function enable() {
    if (active) return
    active = true
    window['ga-disable-'+id]=false
    window.dataLayer ||= []
    window.gtag = function(){ window.dataLayer.push(arguments) }
    window.gtag('js', new Date())
    window.gtag('config', id, {send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+location.pathname,page_referrer:document.referrer.split(/[?#]/)[0]})
    const script = document.createElement('script')
    script.src = 'https://www.googletagmanager.com/gtag/js?id='+id
    document.head.append(script)
  }
  window.bublaxyEvent = (name, target) => {
    if (!events.has(name)) return
    const info = {page_path:location.pathname,locale:en?'en':'zh'}
    const item = game || (name==='open_claw'?'claw':name==='open_luna'?'luna':null)
      || (['claw','luna'].includes(target) ? target : null)
    if(item) Object.assign(info,{game_id:item,content_type:'game',item_id:item})
    if(name==='share') info.method='copy_link'
    window.dispatchEvent(new CustomEvent('bublaxy:event',{detail:{name,...info}}))
    if (active) window.gtag('event',name === 'site_view' ? 'page_view' : name,info)
  }
  if (/^G-[A-Z0-9]+$/.test(id) && location.protocol==='https:') {
    let choice
    try { choice=localStorage.getItem(key) } catch {}
    if (choice==='yes') enable()
    document.addEventListener('DOMContentLoaded',()=>{
      const settings=document.querySelector('#analytics')
      if (choice && !settings) return
      const box=settings || document.createElement('div')
      box.style.cssText='position:fixed;bottom:10px;left:5%;width:90%;box-sizing:border-box;z-index:9999;padding:14px;background:white;color:#432;border-radius:16px;text-align:center;font:15px system-ui;display:block;transform:none;top:auto;height:auto'
      box.textContent=en?'Allow Google Analytics cookies for game statistics? ':'允许 Google Analytics 使用 Cookie 统计游玩情况吗？'
      const policy=document.createElement('a')
      policy.href=(en?'/en':'')+'/privacy/'
      policy.textContent=en?'Privacy':'隐私说明'
      box.append(policy)
      for (const value of ['yes','no']) {
        const button=document.createElement('button')
        button.style.cssText='padding:8px;margin:4px;border:1px solid #643;color:#432;background:#fff;border-radius:8px;font:inherit'
        button.textContent=value==='yes'?(en?'Allow':'允许'):(en?'Decline':'拒绝')
        button.onclick=()=>{
          try{localStorage.setItem(key,value)}catch{}
          box.remove()
          if(value==='yes'&&!active){enable();window.bublaxyEvent('site_view')}
          if(value==='no'){active=false;window['ga-disable-'+id]=true}
        }
        box.append(button)
      }
      document.body.append(box)
    })
  }
  window.bublaxyEvent('site_view')
})()
