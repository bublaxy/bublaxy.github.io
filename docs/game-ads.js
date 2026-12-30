export function createAds(push,notify,timeout=8000){
  let busy=false
  function play(rewarded,name){
    if(busy)return Promise.resolve('busy')
    busy=true
    return new Promise(resolve=>{
      let done=false,viewed=false,started=false,offered=false,dismissed=false
      function resume(){
        if(started){started=false;notify('resume')}
      }
      function finish(status){
        if(done)return
        done=true
        clearTimeout(timer)
        busy=false
        resume()
        resolve(dismissed?'skipped':viewed?'rewarded':status)
      }
      let timer=setTimeout(()=>finish('unavailable'),timeout)
      const placement={
        type:rewarded?'reward':'next',name,
        beforeAd(){
          if(done||started)return
          started=true
          clearTimeout(timer)
          timer=setTimeout(()=>finish("unavailable"),120000)
          notify('pause')
        },
        afterAd(){resume()},
        adBreakDone(info){console.debug('H5 break',info?.breakStatus);finish(info?.breakStatus==='viewed'?'viewed':'unavailable')}
      }
      if(rewarded)Object.assign(placement,{
        beforeReward(show){
          if(done||offered)return
          offered=true
          try{show()}catch{finish('unavailable')}
        },
        adViewed(){if(!done&&!dismissed)viewed=true},
        adDismissed(){dismissed=true}
      })
      try{push(placement)}catch{finish('unavailable')}
    })
  }
  return {showRewarded:name=>play(true,name),showInterstitial:name=>play(false,name)}
}

// Test-only build. No publisher credentials or production loader.
export function loadGoogleTest(){
  const url=new URL(location.href)
  if(self!==top||(url.origin!=='https://bublaxy.github.io'&&!['localhost','127.0.0.1'].includes(url.hostname))||
     url.searchParams.has('bubble')||url.searchParams.getAll('ads').join()!=='test'||
     window.adsbygoogle||document.querySelector('script[src*="adsbygoogle.js"]'))return null
  const sdk=document.createElement('script')
  sdk.async=true
  sdk.crossOrigin='anonymous'
  sdk.dataset.adbreakTest='on'
  sdk.dataset.adtest='on'
  sdk.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-123456789'
  const queue=window.adsbygoogle=[]
  const ready=new Promise(resolve=>{
    const timer=setTimeout(()=>resolve(false),12000)
    sdk.onerror=()=>{clearTimeout(timer);resolve(false)}
    queue.push({preloadAdBreaks:'on',sound:'off',onReady(){
      clearTimeout(timer);resolve(true)
    }})
  })
  document.head.append(sdk)
  let modal
  const api=createAds(config=>window.adsbygoogle.push(config),action=>{
    if(action==='pause'){
      modal=document.querySelector('dialog:modal')
      if(modal){
        modal.addEventListener('close',e=>e.stopImmediatePropagation(),{once:true,capture:true})
        modal.close()
      }
    }else if(modal?.isConnected&&!modal.open)modal.showModal()
    dispatchEvent(new CustomEvent('bublaxy:ad',{detail:action}))
  })
  return async (reward,name)=>{
    if(!await ready)return 'unavailable'
    return reward?api.showRewarded(name):api.showInterstitial(name)
  }
}
