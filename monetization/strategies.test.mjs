import test from 'node:test'
import assert from 'node:assert/strict'
import {games,decide} from '../docs/strategies.mjs'
import {readFileSync} from 'node:fs'

const base={now:4000000,firstVisit:0,approved:true,consented:true,busy:false,preview:false,granted:[],
  impressions:[],lastRewardEnd:null,lastAttempt:Object.fromEntries(Object.keys(games).map(g=>[g,0]))}
const click={safe:true,userInitiated:true,round:'one'}
const attempt={...click,game:'pop',event:'restart_after_loss',completions:2}
test('all games in the selected hall have a plan',()=>{
  const html=readFileSync(process.env.HALL_FILE||new URL('../docs/index.html',import.meta.url),'utf8')
  const paths=Array.from(html.matchAll(/<a[^>]+class="start"[^>]+href="\/([a-z0-9-]+)\/"/g),m=>m[1])
  assert.ok(paths.length)
  for(const id of paths)assert.ok(Object.hasOwn(games,id),id)
})
for(const [game,plan] of Object.entries(games)){
  test(game+' | choices, exclusions and cadence',()=>{
    assert.ok(plan.avoid.length)
    assert.equal(new Set(plan.rewards.map(r=>r.id)).size,plan.rewards.length)
    for(const {event,id:rewardId,zh,en} of plan.rewards){
      assert.ok(zh&&en)
      const a={...click,game,event,rewardId}
      assert.equal(decide(base,a),'reward')
      for(const deny of [{userInitiated:false},{safe:false},{event:'other'}])
        assert.equal(decide(base,{...a,...deny}),'skip')
      assert.equal(decide({...base,granted:[a]},a),'skip')
      assert.equal(decide({...base,granted:[a]},{...a,round:'two'}),'reward')
    }
    for(const ad of Object.values(games).map(x=>x.interstitial).filter(Boolean)){
      const a={...click,game,event:ad.event,completions:ad.every}
      assert.equal(decide(base,a),ad===plan.interstitial?'interstitial':'skip')
      assert.equal(decide(base,{...a,completions:ad.every-1}),'skip')
      assert.equal(decide({...base,lastAttempt:{[game]:ad.every}},a),'skip')
    }
  })
}
test('global protections across games',()=>{
  for(const override of [{approved:'pending'},{consented:'unknown'},{busy:undefined},{preview:undefined},{approved:false},{consented:false},{preview:true},{busy:true},{now:179999},
    {lastRewardEnd:base.now-179999},{impressions:[base.now-179999]},
    {impressions:[500000,800000,1200000,1600000,2000000,2400000]},{impressions:null}]){
    assert.equal(decide({...base,...override},attempt),'skip')
  }
  assert.equal(decide({...base,now:180000},attempt),'interstitial')
  assert.equal(decide({...base,impressions:[400000,800000,1200000,1600000,2000000,3820000]},attempt),'interstitial')
  assert.equal(decide(base,{...attempt,game:'missing'}),'skip')
})
