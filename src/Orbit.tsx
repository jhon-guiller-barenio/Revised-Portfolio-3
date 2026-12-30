import {useEffect,useRef,useState} from "react"
import {bestKeys,read,victory,write} from "./records"
type Phase="ready"|"playing"|"paused"|"won"|"lost"
export default function Orbit(){
 const [phase,set]=useState<Phase>("ready")
 const [score,points]=useState(0),[lives,life]=useState(3)
 const [best,record]=useState(()=>Number(read(bestKeys[3]))||0)
 const [target,aim]=useState(90),[message,say]=useState("Ready?")
 const angle=useRef(0),ship=useRef<SVGGElement>(null)
 const busy=useRef(false)
 const running=phase==="playing",paused=phase==="paused"
 const radius=25-score*2
 function start(){
  if(!paused){angle.current=0;points(0);life(3);aim(90);say("Watch the orbit")}
  set("playing")
 }
 function tap(){
  if(!running||busy.current)return
  busy.current=true
  if(Math.abs((angle.current-target+540)%360-180)<=radius){
    const next=score+1
    points(next);say("On target!")
    if(next>best){record(next);write(bestKeys[3],next)}
    if(next===5){set("won");victory(3);say("Perfect orbit!")}
  }else{
    life(lives-1);say("Missed!")
    if(lives===1){set("lost");say("Out of lives")}
  }
  aim(Math.round(angle.current+125+Math.random()*100)%360)
 }
 useEffect(()=>{
  if(!running)return
  let frame=0,prev=performance.now()
  function draw(t:number){
    angle.current=(angle.current+Math.max(0,Math.min(t-prev,50))*(.095+score*.018))%360
    ship.current?.setAttribute("transform","rotate("+angle.current+" 140 140)")
    prev=t;busy.current=false;frame=requestAnimationFrame(draw)
  }
  frame=requestAnimationFrame(draw)
  const pause=()=>set("paused")
  function key(e:KeyboardEvent){
    if(e.target instanceof HTMLSelectElement||e.target instanceof HTMLInputElement||e.ctrlKey||e.altKey||e.metaKey)return
    if(e.key.toLowerCase()==="p")pause()
  }
  window.addEventListener("keydown",key);window.addEventListener("blur",pause)
  document.addEventListener("visibilitychange",pause)
  return ()=>{cancelAnimationFrame(frame);window.removeEventListener("keydown",key);window.removeEventListener("blur",pause);document.removeEventListener("visibilitychange",pause)}
 },[running,score])
 return <div className="puzzle orbit">
   <h3>Orbit Dash</h3>
   <p>Hit the orange arc five times before you run out of lives. Tap the dial or focus it and press Space.</p>
   <div className="stats"><span>Hits {score}/5</span><span>Lives {lives}</span><span>Best {best}/5</span></div>
   <button className="dial" aria-label={running?"Hit target":paused?"Resume orbit":phase==="ready"?"Start orbit":"Play again"} onClick={()=>running?tap():start()} onKeyDown={e=>{if(e.repeat)e.preventDefault()}}>
    <svg aria-hidden="true" viewBox="0 0 280 280">
     <circle cx="140" cy="140" r="137" fill="#212044"/>
     <circle cx="140" cy="140" r="120" fill="none" stroke="#7971ac" strokeWidth="4" strokeDasharray="2 11"/>
     <circle cx="140" cy="140" r="99" fill="none" stroke="#514e7b" strokeWidth="18"/>
     <circle cx="140" cy="140" r="99" fill="none" stroke="#ff874a" strokeWidth="20" pathLength="360" strokeDasharray={radius*2+" 360"} transform={"rotate("+(target-90-radius)+" 140 140)"}/>
     <g ref={ship}><circle cx="140" cy="41" r="11" fill="#ffffef" stroke="#211939" strokeWidth="3"/></g>
     <text x="140" y="136" textAnchor="middle" fontSize="18" fill="#fff" fontWeight="bold">{running?message:paused?"Paused":phase==="ready"?"Start orbit":message}</text>
     <text x="140" y="160" textAnchor="middle" fontSize="13" fill="#ffbf95">{running?"Tap to hit":paused?"Resume":phase==="ready"?"Tap to play":"Play again"}</text>
    </svg>
   </button>
   <span role="status" className="sr">{message} {score} hits, {lives} lives</span>
   {running&&<button className="arcAction" onClick={()=>set("paused")}>Pause orbit</button>}
 </div>
}
