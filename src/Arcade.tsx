import {bestKeys,dayNumber,dailyKey,read,streak,titles,wins} from "./records"
import {Desktop} from "./Desktop"
import {createPortal} from "react-dom"
import {lazy,Suspense,useEffect,useRef,useState} from "react"
import {Gamepad2,ArrowLeft,ArrowUpRight,Trophy,CalendarDays,ChevronRight} from "lucide-react"
import {Modal} from "./Gallery"
import "./cabinet.css"
const Orbit=lazy(()=>import("./Orbit"))
const Game=lazy(()=>import("./Game"))
const Puzzle=lazy(()=>import("./Puzzle"))
const games=[
  ["Solar Drift","Race through the sunset and catch 12 crystals.","Racing"],
  ["Pocket Pairs","Flip the tiles and match six pairs.","Memory"],
  ["Switchboard","Turn off every light on the board.","Puzzle"],
  ["Orbit Dash","Time five hits on a spinning dial.","Timing"]
]
function Cover({id}:{id:number}){
 if(id===3)return <svg viewBox="0 0 200 140" aria-hidden="true" className="cartArt">
   <rect width="200" height="140" fill="#c5b6fa"/>
   <g fill="#62509b"><path d="M20 20h5v15h-5zM15 25h15v5H15zM175 105h5v15h-5zM170 110h15v5h-15z"/></g>
   <circle cx="100" cy="70" r="58" fill="#212044"/>
   <circle cx="100" cy="70" r="44" stroke="#575486" fill="none" strokeWidth="10"/>
   <path d="M111 27Q136 34 143 60" fill="none" stroke="#ff8d53" strokeWidth="11"/>
   <circle cx="70" cy="103" r="8" fill="#fffcec"/>
   <circle cx="100" cy="70" r="19" fill="#ff9368"/>
   <ellipse cx="100" cy="70" rx="30" ry="8" fill="none" stroke="#ffde9c" strokeWidth="3" transform="rotate(-30 100 70)"/>
 </svg>
 return <svg viewBox="0 0 200 140" aria-hidden="true" className="cartArt">
 {id===0?<><rect width="200" height="140" fill="#272046"/>
 <circle cx="100" cy="64" r="42" fill="#ff9f56"/>
 {[50,58,66,74].map(y=><rect key={y} x="57" y={y} width="86" height="3" fill="#272046"/>)}
 <path fill="#14122b" d="M0 69L33 44 57 65 69 57 95 80 130 56 150 68 170 47 200 73V140H0Z"/>
 <path stroke="#fa7652" strokeWidth="3" d="M0 80H200M75 80L5 140M125 80L195 140"/>
 <path stroke="#fff" strokeDasharray="9 6" d="M101 81V140"/>
 <path stroke="#fff2d6" strokeWidth="2" fill="#f77b44" d="M100 90L122 124 100 116 78 124Z"/>
 <path fill="#65ffff" d="M100 101L108 114H92Z"/></>:id===1?<><rect width="200" height="140" fill="#ffd2a3"/>
 {[0,1].map(i=><g key={i} transform={i?'translate(92 19) rotate(13 34 49)':'translate(36 21) rotate(-13 34 49)'}>
 <rect x="3" y="4" width="69" height="96" rx="9" fill="#322442"/>
 <rect width="69" height="96" rx="9" fill={i?'#fff7df':'#ff795b'} stroke="#322442" strokeWidth="3"/>
 <path fill={i?'#ff6040':'#fff7df'} stroke="#322442" strokeWidth="2" d="M15 35h6v-6h9v6h8v-6h10v6h6v13h-6v6h-6v6h-5v6h-6v-6h-5v-6h-5v-6h-6z"/></g>)}</>:<>
 <rect width="200" height="140" fill="#96d4c0"/>
 <rect x="44" y="14" width="112" height="115" rx="14" fill="#162f32"/>
 {Array.from({length:9},(_,i)=><rect key={i} x={54+i%3*32} y={24+Math.floor(i/3)*32} width="28" height="28" rx="6" fill={i%2?'#426166':'#ffdb62'}/>)}</>}
 </svg>
}
function Records({day}:{day:number}){
 const units=["crystals","turns","moves","hits"]
 return <div className="records">
   <p>Personal bests on this device</p>
   {titles.map((name,i)=><div key={name} className="recordRow">
     <Cover id={i}/><div><strong>{name}</strong><small>{wins(i)} {wins(i)===1?"win":"wins"}</small></div>
     <b>{Number(read(bestKeys[i]))?read(bestKeys[i])+" "+units[i]:"—"}</b>
   </div>)}
   <p>Daily streak · {streak(day)} {streak(day)===1?"day":"days"}</p>
   <small>Wins count completed rounds. Daily replays count once. Clearing site data clears these records.</small>
 </div>
}
function Cabinet({slot}:{slot:(el:HTMLDivElement|null)=>void}){
 const [id,choose]=useState(-1)
 const [day,today]=useState(()=>dayNumber())
 useEffect(()=>{
   if(id!==-1)return
   const sync=()=>today(dayNumber())
   sync()
   const timer=setInterval(sync,15000)
   return ()=>clearInterval(timer)
 },[id])
 const dailyScore=Number(read(dailyKey(day)))
 const focus=useRef<HTMLHeadingElement>(null)
 useEffect(()=>{focus.current?.focus();focus.current?.closest('dialog')?.scrollTo(0,0)},[id])
 return <div className="cabinet">
   <div className="cabHead">
    {id>=0&&<button onClick={()=>choose(-1)}><ArrowLeft size={17}/>All games</button>}
    <h2 ref={focus} tabIndex={-1} className={id<0||id===5?"":"sr"}>{id<0?"Pick a game":id===5?"My stats":id===4?"Daily Switchboard":games[id][0]}</h2>
    {id<0?<button className="statsLink" onClick={()=>choose(5)}><Trophy size={17}/>My stats</button>:id!==5&&<small>JGB / ARCADE</small>}
   </div>
   {id<0?<><button className="dailyBanner" onClick={()=>{today(dayNumber());choose(4)}}>
    <CalendarDays size={23}/><span><strong>Daily Switchboard</strong>
    <small>{dailyScore?"Solved in "+dailyScore+" moves · Try again":"Can you clear the board in five moves?"}</small></span>
    <b>{streak(day)}-day streak</b><ChevronRight size={18}/>
   </button><div className="carts">{games.map(([title,desc,tag],i)=>
     <button key={title} aria-label={title} onClick={()=>choose(i)}>
      <Cover id={i}/><span className="cartInfo"><small>0{i+1} / {tag}</small>
      <strong>{title} <ArrowUpRight size={16}/></strong><span>{desc}</span></span>
     </button>)}</div></>:id===5?<Records day={day}/>:<Suspense fallback={<p>Loading game…</p>}>{id===0?<Game/>:id===3?<Orbit/>:<Puzzle key={id} pairs={id===1} day={id===4?day:undefined}/>}</Suspense>}
   <div ref={slot}/>
 </div>
}
export default function Arcade({slot}:{slot:(el:HTMLDivElement|null)=>void}){
 const [open,set]=useState(false), [on,power]=useState(true)
 return <div className={on?"desk":"desk asleep"}>
   <button className="arcadeStart" onClick={()=>on?set(true):power(true)}>
     <Desktop/>
     <span className="launch"><Gamepad2 size={19}/>{on?"Play games":"Wake up"}</span>
   </button>
   <button className="switch" aria-label="Monitor power" aria-pressed={on} onClick={()=>power(!on)} />
   {open&&createPortal(<Modal label="JGB Arcade" close={()=>set(false)}><Cabinet slot={slot}/></Modal>,document.body)}
 </div>
}
