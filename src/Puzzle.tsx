import {completion,dailyBoard,dailyKey,victory} from "./records"
import {useEffect,useState} from "react"
import {Heart,Sun,Moon,Cloud,Star,Zap,RotateCcw} from "lucide-react"
const faces=[Heart,Sun,Moon,Cloud,Star,Zap]
const names=["Heart","Sun","Moon","Cloud","Star","Bolt"]
function shuffle(){
 const cards=Array.from({length:12},(_,i)=>i%6)
 for(let i=11;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   ;[cards[i],cards[j]]=[cards[j],cards[i]]
 }
 return cards
}
function turn(mask:number,i:number){
 for(const j of [i,i-4,i+4,i-1,i+1]){
   if(j>=0&&j<16&&(Math.abs(j-i)!==1||Math.floor(j/4)===Math.floor(i/4)))mask^=1<<j
 }
 return mask
}
// Construct every board from a solved grid using legal moves.
function board(day?:number){
 const random=day===undefined?Math.random:dailyBoard(day)
 let bits=0
 while(bits.toString(2).split("1").length-1<6){
   const cells=Array.from({length:16},(_,i)=>i)
   bits=0
   for(let i=0;i<5;i++)bits=turn(bits,cells.splice(Math.floor(random()*cells.length),1)[0])
 }
 return bits
}
export default function Puzzle({pairs,day}:{pairs:boolean;day?:number}){
 const [deck,deal]=useState(shuffle),[lit,lights]=useState(()=>board(day))
 const [up,flip]=useState<number[]>([]),[found,keep]=useState<number[]>([])
 const [moves,count]=useState(0)
 const daily=day!==undefined
 const key=daily?dailyKey(day):pairs?"jgb-pairs-best":"jgb-switch-best"
 const [best,record]=useState(()=>{try{return Number(localStorage.getItem(key))||0}catch{return 0}})
 const remaining=lit.toString(2).split("1").length-1
 const won=pairs?found.length===12:!lit
 useEffect(()=>{
   if(up.length!==2)return
   const timer=setTimeout(()=>flip([]),850)
   return ()=>clearTimeout(timer)
 },[up])
 useEffect(()=>{
  if(won&&(!best||moves<best)){
   record(moves)
   try{localStorage.setItem(key,String(moves))}catch{}
  }
 },[won,moves,best,key])
 function pick(i:number){
   if(won)return
   if(!pairs){
     const next=turn(lit,i)
     if(next===0){if(day!==undefined)completion(day,moves+1);else victory(2)}
     lights(next);count(moves+1);return
   }
   if(up.length===2||up.includes(i)||found.includes(i))return
   if(!up.length){flip([i]);return}
   count(moves+1)
   if(deck[i]===deck[up[0]]){if(found.length===10)victory(1);keep([...found,up[0],i]);flip([])}
   else flip([...up,i])
 }
 function reset(){deal(shuffle());lights(board(day));flip([]);keep([]);count(0)}
 return <div className="puzzle">
   <h3>{daily?"Daily Switchboard":pairs?"Pocket Pairs":"Switchboard"}</h3>
   <p>{daily&&"Goal: five moves or fewer. "}{pairs?"Find six matching pairs in as few turns as possible.":"Tap a square to switch it and its direct neighbors. Turn all the lights off."}</p>
   <div className="stats"><span>{pairs?"Turns":"Moves"} {moves}</span><span>Best {best||"—"}</span>
   <button onClick={reset}><RotateCcw size={15}/>{daily?"Retry":"New round"}</button></div>
   <div className={pairs?"tiles pairs":"tiles lights"}>
   {Array.from({length:pairs?12:16},(_,i)=>{
    const known=found.includes(i),shown=known||up.includes(i)
    const Face=faces[deck[i]], on=!!(lit&(1<<i))
    return <button key={i} onClick={()=>pick(i)} aria-disabled={won||pairs&&(shown||up.length===2)}
      aria-label={'Tile '+(i+1)+' '+(pairs?shown?names[deck[i]]+(known?" matched":""):"hidden":on?"on":"off")}
      className={pairs?known?"match":shown?"up":"":on?"glow":""}>
      {pairs?(shown?<Face/>:"?"):(on?<Sun/>:<Moon/>)}
    </button>
   })}</div>
   <div className="result" role="status">{won?"Solved in "+moves+(pairs?" turns!":" moves!") :pairs?found.length/2+" of 6 pairs found":remaining+(remaining===1?" light on":" lights on")}</div>
 </div>
}
