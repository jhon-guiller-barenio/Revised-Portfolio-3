// Distances are normalized from the horizon (0) to the ship (1).
export type Gate={lane:number,rock:number,z:number}
export function newRace(){
 return {lane:1,x:1,gates:[] as Gate[],score:0,lives:3,time:0,next:0,flash:0}
}
export type Race=ReturnType<typeof newRace>
export function advance(r:Race,dt:number,rand=Math.random){
 r.time+=dt
 r.flash=Math.max(0,r.flash-dt)
 r.x+=(r.lane-r.x)*(1-Math.exp(-22*dt))
 const speed=.42+Math.min(.43,r.time*.009)
 if(r.time>=r.next){
  const lane=Math.floor(rand()*3)
  r.gates.push({lane,rock:(lane+1+Math.floor(rand()*2))%3,z:0})
  r.next=r.time+Math.max(.92,1.7-r.time*.017)
 }
 for(const g of r.gates){
  const before=g.z
  g.z+=dt*speed
  if(before<1&&g.z>=1){
   if(Math.abs(r.x-g.rock)<.57){r.lives--;r.flash=.27}
   else if(Math.abs(r.x-g.lane)<.58)r.score++
  }
 }
 r.gates=r.gates.filter(g=>g.z<1)
 return r.lives<=0?'lost':r.score>=12?'won':'running'
}
