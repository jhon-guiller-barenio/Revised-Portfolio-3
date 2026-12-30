export const titles=["Solar Drift","Pocket Pairs","Switchboard","Orbit Dash"]
export const bestKeys=["solar-best","jgb-pairs-best","jgb-switch-best","jgb-orbit-best"]
const cache=new Map<string,string>()
export function read(key:string){
 try{return localStorage.getItem(key)??cache.get(key)??""}catch{return cache.get(key)??""}
}
export function write(key:string,value:number){
 cache.set(key,String(value))
 try{localStorage.setItem(key,String(value))}catch{}
}
export const wins=(i:number)=>Number(read("jgb-wins-"+i))||0
export function victory(i:number){write("jgb-wins-"+i,wins(i)+1)}
export function dayNumber(date=new Date()){
 return Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000
}
export const dailyKey=(day:number)=>"jgb-daily-"+day
export function streak(day:number){
 let start=day
 if(!read(dailyKey(start)))start--
 let count=0
 while(read(dailyKey(start-count)))count++
 return count
}
export function dailyBoard(day:number){
 // Apply five distinct legal taps to an empty board. Replays on a given local day use the same sequence.
 let state=day+123
 return ()=>{
   state=(state*1664525+1013904223)>>>0
   return state/4294967296
 }
}
export function completion(day:number,moves:number){
 const prior=Number(read(dailyKey(day)))
 const best=Number(read(bestKeys[2]))
 if(!best||moves<best)write(bestKeys[2],moves)
 if(!prior)victory(2)
 if(!prior||moves<prior)write(dailyKey(day),moves)
}
