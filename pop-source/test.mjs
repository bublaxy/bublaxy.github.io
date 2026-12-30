import {test} from 'node:test'
import assert from 'node:assert/strict'
import {start,drop,step,ball} from './src/game.js'
const advance=(s,n)=>{for(let i=0;i<n;i++)step(s,()=>{})}
test('first combo',()=>{
 const s=start(true);drop(s);assert.ok(!drop(s));advance(s,100)
 assert.equal(s.score,40);assert.equal(s.balls.length,1)
})
test('crowns clear',()=>{
 const s=start();s.balls=[ball(10,140,662),ball(10,415,662)];advance(s,1)
 assert.equal(s.score,10240);assert.equal(s.balls.length,0)
})
test('danger resets and expires',()=>{
 const s=start();const b=ball(1,50,80);b.hit=true;s.balls=[b]
 const hold=n=>{for(let i=0;i<n;i++){b.y=80;b.vy=0;advance(s,1)}}
 hold(119);assert.equal(s.danger,119);b.y=500;advance(s,1);assert.equal(s.danger,0);hold(120);assert.equal(s.danger,120)
})
test('four equal bubbles pair once per step and chain next step',()=>{
 const s=start()
 s.balls=[0,1,2,3].map(i=>ball(0,200+i*25,778))
 advance(s,1);assert.equal(s.balls.length,2)
 advance(s,1);assert.equal(s.balls.length,1);assert.equal(s.score,65)
})
test('merging crowns on last danger step rescues the round',()=>{
 const s=start();s.danger=119
 s.balls=[ball(10,140,210),ball(10,415,210)]
 advance(s,1);assert.equal(s.danger,0)
})
