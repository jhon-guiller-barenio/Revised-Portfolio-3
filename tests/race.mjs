import assert from 'node:assert/strict'
import {advance,newRace} from '../src/race.ts'
for(const hz of [30,60,120]){
 for(const [random,mode] of [[.45,'won'],[0,'lost']]){
  const race=newRace()
  let state='running'
  for(let i=0;i<60*hz&&state==='running';i++)state=advance(race,1/hz,()=>random)
  assert.equal(state,mode)
  assert.equal(race.score,mode==='won'?12:0)
  assert.equal(race.lives,mode==='won'?3:0)
 }
}
const r=newRace()
r.lane=2
for(let i=0;i<180;i++)advance(r,1/60,()=>.87)
assert.equal(r.score,1)
console.log('Race logic passed')
