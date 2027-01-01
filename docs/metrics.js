;(() => {
  if (location.hash.startsWith("#gift=") && /\/squishy\//.test(location.pathname)) return
  if (window.bublaxyRedirecting || self !== top || new URLSearchParams(location.search).has('bubble')) return
  const adParams = new URLSearchParams(location.search).getAll('ads')
  const testing = adParams.includes('test')
  const id = !testing && (document.querySelector('meta[name="ga4"]')?.content ||
    (['bublaxy.github.io','bublaxy.top','www.bublaxy.top'].includes(location.hostname) ? 'G-C5Y42MLZWE' : ''))
  const en = location.pathname.startsWith('/en/')
  const game = location.pathname.match(/^\/(?:en\/)?(fortune|fate|squishy|spark|dream|life-reboot|pop|forest|claw|luna)\/(?:index.html)?$/)?.[1]
  // Consume the hall marker before analytics or sharing can see it.
  let arrival
  if(game==='fate' && /^#hall-(map|list|favorites)$/.test(location.hash)){
    const entry=location.hash.slice(6)
    history.replaceState(history.state,'',location.pathname+location.search)
    const ref=document.referrer && new URL(document.referrer)
    const nav=performance.getEntriesByType('navigation')[0]?.type
    if(ref && ref.origin===location.origin && /^\/(?:en\/)?(?:index\.html)?$/.test(ref.pathname)
       && (!nav||nav==='navigate')) arrival=entry
  }
  if (game) {
    import('/game-tools.js?v=brand1').then(m=>m.install(game,en)).catch(console.warn)
    if (game!=='fortune' && testing && adParams.length === 1 && (location.origin==='https://bublaxy.github.io'||['localhost','127.0.0.1'].includes(location.hostname)))
      import('/preview-ads.js?v=fate27').then(m=>m.install(game,en)).catch(console.warn)
  }
  const events = new Set('ad_request ad_show ad_reward ad_unavailable site_view open_fortune fortune_start fortune_complete fortune_poster fortune_replay fortune_error open_fate fate_start fate_trade fate_complete fate_replay fate_fuse fate_redeem fate_steal open_squishy squishy_start squishy_complete open_spark spark_start spark_complete spark_hint spark_card spark_error spark_replay open_dream open_life_reboot open_pop dream_start dream_complete dream_flight dream_replay life_start life_rewind life_compare life_error life_run_complete life_rewind_complete life_first_start life_first_complete life_first_rewind life_first_branch life_first_compare life_first_replay life_replay pop_error pop_start pop_complete pop_replay open_forest forest_start forest_complete forest_replay open_luna open_claw favorite_toggle game_ready order_album order_view order_interact order_reveal order_wish order_decor order_photo order_shelf order_share order_craft order_collect order_prize order_save order_reason order_short order_practice order_risk order_bonus order_bonus_end order_break order_nudge order_offcenter order_use order_daily order_task order_protect order_buy order_start order_clear order_fail order_boost order_medal grab_start grab_win grab_miss draw_start draw_complete wish_saved share'.split(' '))
  const key = 'bublaxy:analytics'
  // Resolve approved campaign codes only after consent. Keep raw URLs out of GA.
  const campaignKey = 'bublaxy:campaign:v1'
  const channels = {
    source: new Set('reddit x twitter facebook instagram tiktok youtube discord wechat weixin weibo xiaohongshu douyin bilibili zhihu telegram pinterest threads bluesky github producthunt hackernews google bing baidu newsletter email linkedin whatsapp line qr friend partner'.split(' ')),
    medium: new Set('social organic paid_social cpc ppc email referral display video affiliate qr share banner link community'.split(' ')),
    campaign: new Set('launch beta release spring summer autumn fall winter festival share homepage fortune fate squishy spark dream life-reboot pop forest claw luna bublaxy cloud_claw seasonal'.split(' '))
  }
  function approved(name, value) {
    if (typeof value !== 'string') return
    const code = value.toLowerCase()
    if (channels[name].has(code)) return code
    if (name==='campaign' && /^(?:(?:fortune|fate|squishy|spark|dream|life-reboot|pop|forest|claw|luna|bublaxy)[_-])?(?:launch|release|spring|summer|fall|autumn|winter|festival|share|v[0-9]{1,2})(?:[_-](?:20[0-9]{2}|v?[0-9]{1,2}))?$/.test(code)) return code
  }
  function forgetCampaign() {
    try { sessionStorage.removeItem(campaignKey) } catch {}
  }
  function campaignFields() {
    const now = Date.now()
    const ref = document.referrer && new URL(document.referrer)
    const internal = ref && ref.origin===location.origin
    const reload = performance.getEntriesByType('navigation')[0]?.type==='reload'
    let saved
    try { saved = JSON.parse(sessionStorage.getItem(campaignKey)) } catch {}
    const recent = saved && saved.until>now && saved.until<=now+1800000
    function extract(search) {
      const params = new URLSearchParams(search)
      return Object.fromEntries(Object.keys(channels).map(name=>{
        const values=params.getAll('utm_'+name)
        return [name,values.length===1 ? approved(name,values[0]) : undefined]
      }))
    }
    // A same-site transition must not replace the original acquisition channel.
    // The referrer can recover an unrecorded landing when consent was delayed.
    const codes = (internal||reload)&&recent ? saved : extract(internal ? ref.search : location.search)
    const source = approved('source',codes.source)
    if (!source) { forgetCampaign(); return {} }
    const medium=approved('medium',codes.medium), campaign=approved('campaign',codes.campaign)
    try { sessionStorage.setItem(campaignKey,JSON.stringify({source,medium,campaign,until:now+1800000})) } catch {}
    return {campaign_source:source,...(medium&&{campaign_medium:medium}),...(campaign&&{campaign_name:campaign})}
  }
  let active = false
  function enable() {
    if (active) return
    active = true
    window['ga-disable-'+id]=false
    window.dataLayer ||= []
    window.gtag = function(){ window.dataLayer.push(arguments) }
    // Apply privacy and attribution defaults before the tag can auto-send a page view.
    const settings = {
      ...campaignFields(),
      send_page_view:false,
      allow_google_signals:false,
      allow_ad_personalization_signals:false,
      page_location:location.origin+location.pathname,
      page_referrer:document.referrer.split(/[?#]/)[0]
    }
    window.gtag('set', {...settings})
    window.gtag('js', new Date())
    window.gtag('config', id, settings)
    const script = document.createElement('script')
    script.src = 'https://www.googletagmanager.com/gtag/js?id='+id
    document.head.append(script)
  }
  window.bublaxyEvent = (name, target) => {
    if (!events.has(name)) return
    if(name==='open_fate'){
      if(!arrival)return
      target=arrival
      arrival=null
    }
    const info = {page_path:location.pathname,locale:en?'en':'zh'}
    const candidate = name.startsWith('open_') ? name.slice(5).replace('life_reboot','life-reboot') : target
    const item = game || (['fortune','fate','squishy','spark','dream','life-reboot','pop','forest','claw','luna'].includes(candidate) ? candidate : null)
    if(item) Object.assign(info,{game_id:item,content_type:'game',item_id:item})
    if(name==='open_fate')info.entry_point=target
    if(game==='fate'&&Number.isInteger(target)&&target>=0&&target<15){
      if(name==='fate_complete')info.ending_id=target
      if(name==='fate_fuse')info.recipe_id=target
      if(name==='fate_redeem')info.trait_id=target
    }
    if(game==='claw'&&name.startsWith('order_')&&target&&typeof target==='object'){
      if(Number.isSafeInteger(target.level))info.order_level=target.level
      if(['precision','normal','rainbow','boss','royal','mystery','twins'].includes(target.type))info.order_type=target.type
      if(Number.isInteger(target.reward))info.order_reward=target.reward
      if(['aim','swap','shield','hat','bow','claw','sky','ice','nebula','boost','stars','shards','chest','prism','dust','crown','moon','accuracy','empty','quota'].includes(target.item))info.order_item=target.item
    }
    if(name==='share') info.method='copy_link'
    window.dispatchEvent(new CustomEvent('bublaxy:event',{detail:{name,...info}}))
    if (active) window.gtag('event',name === 'site_view' ? 'page_view' : name,info)
  }
  if (/^G-[A-Z0-9]+$/.test(id) && location.protocol==='https:') {
    let choice
    try { choice=localStorage.getItem(key) } catch {}
    if (choice==='yes') enable()
    else forgetCampaign()
    window.addEventListener('storage',e=>{
      if ((e.key===key && e.newValue!=='yes') || e.key===null) {
        active=false
        window['ga-disable-'+id]=true
        forgetCampaign()
      }
    })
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
          if(value==='no'){forgetCampaign();active=false;window['ga-disable-'+id]=true}
        }
        box.append(button)
      }
      document.body.append(box)
    })
  }
  window.bublaxyEvent('site_view')
  if(arrival)window.bublaxyEvent('open_fate')
})()
