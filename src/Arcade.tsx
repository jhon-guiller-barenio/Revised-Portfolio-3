import {Desktop} from "./Desktop"
import {createPortal} from "react-dom"
import {lazy,Suspense,useState} from "react"
import {Gamepad2} from "lucide-react"
import {Modal} from "./Gallery"
const Game=lazy(()=>import("./Game"))
export default function Arcade(){
 const [open,set]=useState(false), [on,power]=useState(true)
 return <div className={on?"desk":"desk asleep"}>
   <button className="arcadeStart" onClick={()=>on?set(true):power(true)}>
     <Desktop/>
     <span className="launch"><Gamepad2 size={19}/>{on?"Play game":"Wake up"}</span>
   </button>
   <button className="switch" aria-label="Monitor power" aria-pressed={on} onClick={()=>power(!on)} />
   {open&&createPortal(<Modal label="Solar Drift" close={()=>set(false)}><Suspense fallback={<p>Loading Solar Drift…</p>}><Game/></Suspense></Modal>,document.body)}
 </div>
}
