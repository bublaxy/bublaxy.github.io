// Local-only H5 Games Ads test integration. There is deliberately no live mode.
export function createAds(push,notify,timeout=8000){
  let busy=false
  function play(rewarded,name){
    if(busy)return Promise.resolve('busy')
    busy=true
    return new Promise(resolve=>{
      let done=false,viewed=false,started=false
      const finish=status=>{
        if(done)return
        done=true
        clearTimeout(timer)
        busy=false
        if(started)notify('resume')
        resolve(viewed?'rewarded':status)
      }
      const timer=setTimeout(()=>finish('unavailable'),timeout)
      const placement={
        type:rewarded?'reward':'next',name,
        beforeAd(){
          if(done||started)return
          started=true
          clearTimeout(timer)
          notify('pause')
        },
        afterAd(){if(started){started=false;notify('resume')}},
        adBreakDone(info){finish(info?.breakStatus || 'unavailable')}
      }
      if(rewarded)Object.assign(placement,{
        beforeReward(show){if(!done)show()},
        adViewed(){if(!done)viewed=true},
        adDismissed(){if(!done)viewed=false}
      })
      try{push(placement)}catch{finish('unavailable')}
    })
  }
  return {showRewarded:name=>play(true,name),showInterstitial:name=>play(false,name)}
}

export function startTest(game,en){
  const params=new URLSearchParams(location.search)
  if(self!==top || params.has('bubble') || params.get('ads')!=='test' ||
      !['localhost','127.0.0.1'].includes(location.hostname))return
  const queue=window.adsbygoogle ||= []
  const sdk=document.createElement('script')
  sdk.async=true
  sdk.crossOrigin='anonymous'
  sdk.dataset.adbreakTest='on'
  sdk.dataset.adtest='on'
  sdk.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-123456789'
  const panel=document.createElement('div')
  panel.id='ad-test'
  panel.style.cssText='position:fixed;bottom:0;left:0;z-index:500;background:#20182b;color:white;font:12px system-ui;padding:4px;max-width:100%;border-radius:0 10px 0 0'
  const status=document.createElement('span')
  status.setAttribute('role','status')
  status.textContent=en?'Test · Loading':'测试 · 加载中'
  panel.append(status)
  document.body.append(panel)
  let ready=false,playing=false,locked=false
  const buttons=[]
  const update=()=>buttons.forEach(b=>b.disabled=!ready||playing||locked)
  if(game==='life-reboot'){
    const sync=()=>{playing=document.body.hasAttribute('data-life-playing');panel.hidden=playing;update()}
    addEventListener('life:screen',sync)
    sync()
  }
  const ads=createAds(o=>queue.push(o),state=>{
    document.body.toggleAttribute('data-ad-paused',state==='pause')
    window.dispatchEvent(new CustomEvent('bublaxy:ad',{detail:state}))
  })
  window.GameAds=ads
  addEventListener('bublaxy:event',e=>{
    const name=e.detail.name
    if(['pop_start','grab_start','draw_start'].includes(name))playing=true
    if(['pop_complete','pop_replay','grab_win','grab_miss','draw_complete'].includes(name))playing=false
    update()
  })
  addEventListener('keydown',e=>{if(locked||panel.contains(e.target))e.stopImmediatePropagation()},true)
  function add(label,reward){
    const button=document.createElement('button')
    button.textContent=label
    button.style.cssText='font:12px system-ui;color:white;background:#65518b;border:0;border-radius:10px;padding:6px;margin:2px;cursor:pointer'
    button.onclick=async()=>{
      if(locked||playing||!ready)return
      locked=true
      update()
      status.textContent=en?'Test · Waiting':'测试 · 等待中'
      const result=reward?await ads.showRewarded(game+'_aurora'):await ads.showInterstitial(game+'_break')
      locked=false
      if(result==='rewarded'){
        const theme=document.createElement('style')
        theme.textContent=game==='life-reboot'?'body{background:#dce7fa}.art,.strip{filter:hue-rotate(80deg)}':'body canvas{filter:hue-rotate(55deg) saturate(1.25)}'
        document.head.append(theme)
        button.remove()
        status.textContent=en?'Test · Aurora unlocked':'测试 · 已解锁极光色'
      }else status.textContent='TEST · '+result
      update()
    }
    buttons.push(button)
    panel.append(button)
  }
  add(en?'Watch to unlock Aurora':'看广告解锁极光色',true)
  add(en?'Interstitial':'插屏测试',false)
  update()
  const unavailable=()=>{if(!ready)status.textContent=en?'Test · SDK unavailable':'测试 · SDK 不可用'}
  sdk.onerror=unavailable
  setTimeout(unavailable,12000)
  queue.push({preloadAdBreaks:'on',sound:'off',onReady(){
    ready=true
    status.textContent=en?'Test · Ready':'测试 · 就绪'
    update()
  }})
  document.head.append(sdk)
}
