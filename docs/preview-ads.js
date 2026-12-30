import {games,decide,limits} from './strategies.mjs?v=fate27'

import {loadGoogleTest} from './game-ads.js'
export function install(game,en){
  if((location.origin!=='https://bublaxy.github.io'&&!['localhost','127.0.0.1'].includes(location.hostname))||self!==top||
     new URLSearchParams(location.search).getAll('ads').join()!=='test')return
  const t=(zh,eng)=>en?eng:zh
  const mock=location.hostname!=='bublaxy.github.io'&&new URLSearchParams(location.search).get('mock')==='1'
  const google=mock?null:loadGoogleTest()
  const rule=games[game]
  const offer=rule.rewards[Number(game==='dream'||game==='luna')]
  const key='local-ad-preview-v1'
  const state=JSON.parse(sessionStorage.getItem(key)||'null')||
    {counts:{},lastAttempt:{},impressions:[],lastRewardEnd:null}
  const save=()=>sessionStorage.setItem(key,JSON.stringify(state))
  let busy=false,round=1,granted=[]
  const label=()=>(mock?t('模拟看广告 · ','Demo ad · '):t('Google 测试广告 · ','Google test ad · '))+offer[en?'en':'zh']
  const complete={fate:'fate_complete',claw:'order_clear','life-reboot':'life_run_complete'}[game]
  addEventListener('bublaxy:event',({detail:{name}})=>{
    if(complete && name===complete){
      state.counts[game]=(state.counts[game]||0)+1
      save()
    }
    if(['fate_replay','order_start','pop_replay','life_start','life_replay','draw_start','forest_start','forest_replay','dream_start'].includes(name)){
      round++;granted=[]
    }
  })
  function simulate(reward){
    return new Promise(resolve=>{
      const host=document.createElement('div')
      const root=host.attachShadow({mode:'open'})
      root.innerHTML='<style>dialog{color:#302444;background:#fffaf3;border:none;border-radius:22px;width:min(310px,75vw);text-align:center;font:16px/1.6 system-ui;padding:24px}dialog::backdrop{background:#16122dbb}button{display:block;width:100%;border:0;border-radius:16px;padding:12px;margin:8px auto;font:inherit;cursor:pointer}button:first-of-type{background:#6042ac;color:white}</style><dialog><small></small><h3></h3><button></button><button></button></dialog>'
      const dialog=root.querySelector('dialog')
      dialog.querySelector('small').textContent=t('本地广告模拟 · 无收益','Local simulation · No revenue')
      dialog.querySelector('h3').textContent=reward?offer[en?'en':'zh']:t('局间广告','Between rounds')
      const [yes,no]=dialog.querySelectorAll('button')
      yes.textContent=reward?t('模拟看完并领取','Simulate completion'):t('继续游戏','Continue')
      no.textContent=t('跳过，不领取','Skip without reward')
      no.hidden=!reward
      if(!reward)no.remove()
      const pause=detail=>dispatchEvent(new CustomEvent('bublaxy:ad',{detail}))
      const timer=setTimeout(()=>finish(false),30000)
      function finish(ok){
        clearTimeout(timer)
        dialog.close();host.remove();pause('resume');resolve(ok)
      }
      dialog.oncancel=e=>{e.preventDefault();finish(false)}
      dialog.onkeydown=e=>e.stopPropagation()
      yes.onclick=()=>finish(true)
      no.onclick=()=>finish(false)
      document.body.append(host)
      try{dialog.showModal();pause('pause')}catch{finish(false)}
    })
  }
  async function run(reward){
    const now=Date.now(),completions=state.counts[game]||0
    state.lastAttempt[game]??=0
    // Fixture represents a returning player. Real approval and consent are never set.
    const kind=decide({...state,now,firstVisit:now-limits.graceMs,approved:true,
      consented:true,preview:false,busy,granted},{game,round,completions,
      event:reward?offer.event:rule.interstitial?.event,rewardId:reward?offer.id:null,
      safe:true,userInitiated:true})
    if(kind==='skip')return false
    busy=true
    try{
      if(!reward)state.lastAttempt[game]=completions
      if(mock&&sessionStorage.getItem('simulate-no-fill')==='1'){
        if(reward)alert(t('暂无模拟广告，可继续免费游戏。','No demo available. Keep playing for free.'))
        return false
      }
      const result=mock?(await simulate(reward)?'rewarded':'skipped'):
        await google?.(reward,game+'-'+(reward?offer.id:rule.interstitial.event))
      if(!result||result==='unavailable'){
        if(reward)alert(t('本次没有测试广告，可再试一次或继续免费游戏。','No test ad available. Retry or continue for free.'))
        return false
      }
      if(!reward)state.impressions.push(now)
      const ok=result==='rewarded'
      if(reward){
        state.lastRewardEnd=Date.now()
        if(ok)granted.push({game,round,rewardId:offer.id})
      }
      return ok
    }finally{busy=false;save()}
  }
  window.GameAds={label,reward:()=>run(true),next:()=>{
    // Count the final restart only, so a revived round is counted once.
    if(game==='pop'&&!busy){
      state.counts.pop=(state.counts.pop||0)+1
      save()
    }
    return run(false)
  }}
  const selector={
    luna:'dialog[open] section[data-page="0"] article h3',
    forest:'#poster',dream:'aside div canvas'
  }[game]
  if(!selector)return
  let unlocked=false
  function attach(){
    const anchor=document.querySelector(selector)
    if(!anchor||anchor.dataset.adReady)return
    anchor.dataset.adReady='1'
    const b=document.createElement('button')
    b.type='button';b.textContent=label()
    b.style.cssText='display:block;position:static;width:auto;max-width:100%;height:auto;margin:10px auto;padding:9px 14px;border-radius:16px;background:#453456;color:white;font:14px/1.4 system-ui;white-space:normal;cursor:pointer'
    if(game==='forest')anchor.after(b)
    else anchor.closest('aside,article').append(b)
    function apply(){
      if(game==='dream'){
        anchor.style.filter='drop-shadow(0 0 16px #74faff) hue-rotate(85deg)'
        b.remove()
      }else if(game==='forest'){
        const a=document.createElement('a')
        a.href='/forest/7.webp';a.download='forest.webp'
        a.textContent=t('下载森林壁纸','Download wallpaper')
        a.style.cssText=b.style.cssText
        b.replaceWith(a)
      }else{
        const p=document.createElement('p')
        p.textContent=t('今天有哪件小事，你愿意只为自己做一次？','What small thing could you do just for yourself today?')
        b.replaceWith(p)
      }
    }
    b.onclick=async e=>{
      e.stopPropagation()
      if(await run(true)){unlocked=true;apply()}
    }
    if(unlocked)apply()
  }
  addEventListener('bublaxy:event',e=>{
    if(['draw_start','forest_replay','forest_start'].includes(e.detail.name))unlocked=false
  })
  new MutationObserver(attach).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['open']})
  attach()
}
