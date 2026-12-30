// Shared local preview rules. No ad requests are sent by this module.
export const limits = {graceMs:180000, cooldownMs:180000, hourly:6}
const next = (event, every) => ({event,every})
const reward = (event,id,zh,en) => ({event,id,zh,en})
export const games = {
  fate:{name:'命运交易所',interstitial:next('next_night',3),avoid:['交易中','赎回中'],rewards:[reward('restock','extra_swap','额外换货一次','One extra restock')]},
  spark:{
  "name": "寻光小屋",
  "interstitial": {
    "event": "next_scene_after_report",
    "every": 3
  },
  "avoid": [
    "找不同与提示",
    "放弃与退出",
    "加时",
    "答案与人格报告",
    "分享与保存"
  ],
  "rewards": [
    {
      "event": "hint_requested",
      "id": "spark_hint",
      "zh": "看广告获得一次提示",
      "en": "Watch an ad for one hint"
    },
    {
      "event": "time_up",
      "id": "spark_time",
      "zh": "看广告加时 30 秒",
      "en": "Watch an ad for 30 more seconds"
    },
    {
      "event": "card_style",
      "id": "spark_card",
      "zh": "看广告解锁本局星夜卡面",
      "en": "Watch an ad for a starlit card this round"
    }
  ]
},
  claw: {
    name:'云朵玩偶小镇', interstitial:next('next_order',3),
    avoid:['自由抓取插屏','移动或下爪','公仔特写','收藏柜浏览'],
    rewards:[
      reward('order_exhausted','extra_grabs','本单再抓两次','Two more grabs this order'),
      reward('three_misses','super_grip','下一抓增强抓力','Boost your next grab'),
      reward('theme_selected','claw_theme','本次体验限定抓爪','Try a limited claw this session')]
  },
  pop: {
    name:'泡泡奇遇岛', interstitial:next('restart_after_loss',2),
    avoid:['拖动瞄准','合成连锁','越线倒计时','复活后立即插屏'],
    rewards:[
      reward('lost','revive','清除顶部泡泡并继续本局','Clear the top layer and continue'),
      reward('paused_remove','remove_one','清除选中的一颗泡泡','Remove one selected bubble'),
      reward('paused_swap','swap','更换下一颗泡泡','Replace the next bubble')]
  },
  'life-reboot': {
    name:'人生重启局', interstitial:next('next_life',2),
    avoid:['人生选择','结局揭晓','免费回溯','对比结果'],
    rewards:[
      reward('talents_shown','reroll','额外刷新一组天赋','Roll another set of talents'),
      reward('ending_read','extra_rewind','额外回溯一次','One bonus rewind'),
      reward('report_style','report_skin','解锁本次报告主题','Unlock a theme for this report')]
  },
  luna: {
    name:'月光许愿湖', interstitial:null,
    avoid:['所有插屏','抽牌或投币','阅读结果','心愿输入与历史'],
    rewards:[
      reward('theme_selected','card_back','本次体验星空牌背','Try starry card backs this session'),
      reward('result_read','bonus_prompt','额外一条自我探索提示','One extra reflection prompt'),
      reward('share_style','card_skin','解锁本次分享卡样式','Unlock a style for this card')]
  },
  forest: {
    name:'白鹿秘境', interstitial:null,
    avoid:['所有插屏','八次选择','首次来信揭晓与阅读'],
    rewards:[
      reward('letter_read','wallpaper','解锁本次森林壁纸','Unlock your forest wallpaper'),
      reward('letter_read','story','解锁一篇角色番外','Read one bonus character story')]
  },
  dream: {
    name:'星夜幻想馆', interstitial:next('next_flight',3),
    avoid:['输入梦境','生成与收藏','查阅档案','飞行中','梦瓶保存后插屏'],
    rewards:[
      reward('flight_lost','revive','从上一道星门继续','Continue from the last gate'),
      reward('bottle_style','bottle_skin','解锁本次梦瓶外观','Unlock a style for this bottle')]
  }
}

// Replay hypothetical decisions, never send an ad request. All timestamps in ms.
// session is shared across games. completions counts distinct eligible rounds per game.
export function decide(session, action) {
  const {now,firstVisit,impressions,lastRewardEnd}=session
  const {game,event,rewardId,round,completions}=action
  if(!Object.hasOwn(games,game)||session.approved!==true||session.consented!==true||
     session.busy!==false||session.preview!==false||action.safe!==true||action.userInitiated!==true||
     !Number.isSafeInteger(now)||!Number.isSafeInteger(firstVisit)||
     firstVisit<0||now-firstVisit<limits.graceMs)return 'skip'
  const rule=games[game]
  if(rewardId) {
    if(!round||!Array.isArray(session.granted))return 'skip'
    const seen=session.granted.some(x=>x.game===game&&x.round===round&&x.rewardId===rewardId)
    return !seen&&rule.rewards.some(r=>r.event===event&&r.id===rewardId)?'reward':'skip'
  }
  const ad=rule.interstitial
  if(!ad||event!==ad.event||!Number.isSafeInteger(completions)||completions<=0||
    completions%ad.every!==0||!Array.isArray(impressions)||
    !Number.isSafeInteger(session.lastAttempt?.[game])||
    completions<=session.lastAttempt[game])return 'skip'
  if(lastRewardEnd!==null&&(!Number.isSafeInteger(lastRewardEnd)||
     now-lastRewardEnd<limits.cooldownMs))return 'skip'
  if(impressions.some(t=>!Number.isSafeInteger(t)||now-t<limits.cooldownMs)||
     impressions.filter(t=>now-t<3600000).length>=limits.hourly)return 'skip'
  return 'interstitial'
}
