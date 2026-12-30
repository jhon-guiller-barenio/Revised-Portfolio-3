import {Desktop} from "./Desktop"
import {createPortal} from "react-dom"
import {useEffect,useRef,useState} from 'react'
import {Gamepad2,ArrowLeft,ArrowRight,Pause,Play,RotateCcw} from 'lucide-react'
import {Modal} from './Gallery'
import {advance,newRace,type Race} from './race'

type Mode='ready'|'running'|'paused'|'won'|'lost'
export default function Arcade(){
 const [open,set]=useState(false)
 return <><button className="arcadeStart" onClick={()=>set(true)}>
    <Desktop/>
    <span className="launch"><Gamepad2 size={19}/>Play game</span>
  </button>
 {open&&createPortal(<Modal label="Solar Drift" close={()=>set(false)}><Game/></Modal>,document.body)}</>
}

function Game(){
 const canvas=useRef<HTMLCanvasElement>(null),race=useRef(newRace()),touch=useRef(0)
 const [mode,set]=useState<Mode>('ready')
 const [score,points]=useState(0),[lives,life]=useState(3)
 const [best,record]=useState(()=>{try{return Number(localStorage.getItem('solar-best'))||0}catch{return 0}})
 function start(){
  if(mode!=='paused'){race.current=newRace();points(0);life(3)}
  set('running')
 }
 function move(d:number){
  const r=race.current
  if(mode==='running')r.lane=Math.max(0,Math.min(2,r.lane+d))
 }
 useEffect(()=>{
  const ctx=canvas.current!.getContext('2d')!
  let id=0,prev=performance.now()
  function loop(t:number){
   const r=race.current
   const result=advance(r,Math.max(0,Math.min(.05,(t-prev)/1000)))
   prev=t;paint(ctx,r)
   points(r.score);life(r.lives)
   if(result==='running')id=requestAnimationFrame(loop)
   else set(result)
  }
  paint(ctx,race.current)
  if(mode==='running')id=requestAnimationFrame(loop)
  function key(e:KeyboardEvent){
   if(e.altKey||e.ctrlKey||e.metaKey)return
   const k=e.key.toLowerCase()
   if(['arrowleft','arrowright','a','d','p'].includes(k)){
    e.preventDefault()
    if(e.repeat)return
    if(k==='p'){if(mode==='running')set('paused');else if(mode==='paused')set('running')}
    else move(k==='arrowleft'||k==='a'?-1:1)
   }
  }
  function pause(){if(mode==='running')set('paused')}
  window.addEventListener('keydown',key);window.addEventListener('blur',pause)
  document.addEventListener('visibilitychange',pause)
  return()=>{cancelAnimationFrame(id);window.removeEventListener('keydown',key);window.removeEventListener('blur',pause);document.removeEventListener('visibilitychange',pause)}
 },[mode])
 useEffect(()=>{if(score>best){record(score);try{localStorage.setItem('solar-best',String(score))}catch{}}},[score,best])
 return <div className="arcade">
  <div className="line"><h2>Solar Drift</h2><small>Best {best} / 12</small></div>
  <div className="line hud"><span>Crystals {score} / 12</span><span>Lives {lives}</span></div>
  <div className="playfield">
   <canvas width="960" height="630" ref={canvas} aria-label="Three-lane sunset race" onPointerDown={e=>{touch.current=e.clientX;e.currentTarget.setPointerCapture(e.pointerId)}} onPointerUp={e=>{
    const dx=e.clientX-touch.current
    if(Math.abs(dx)>16)move(Math.sign(dx))
    else move(e.clientX<e.currentTarget.getBoundingClientRect().left+e.currentTarget.clientWidth/2?-1:1)
   }}/>
   {mode!=='running'&&<div className="gameOverlay" role="status">
    <strong>{{ready:'Collect 12 crystals',paused:'Paused',lost:'Out of lives',won:'12 crystals collected'}[mode]}</strong>
    <button onClick={start}><Play size={16}/>{mode==='ready'?'Start run':mode==='paused'?'Resume':'Play again'}</button></div>}
  </div>
  <div className="controls">
   <button disabled={mode!=='running'} aria-label="Move left" onClick={()=>move(-1)}><ArrowLeft/></button>
   <button disabled={mode==='ready'} onClick={()=>mode==='running'?set('paused'):start()}>{mode==='running'?<Pause/>:mode==='paused'?<Play/>:<RotateCcw/>}{mode==='running'?'Pause':mode==='paused'?'Resume':'Restart'}</button>
   <button disabled={mode!=='running'} aria-label="Move right" onClick={()=>move(1)}><ArrowRight/></button>
  </div>
  <p>Catch cyan diamonds and dodge red rocks. Swipe, tap either side, or use ← → or A and D to change lanes. Press P to pause.</p>
 </div>
}

function paint(c:CanvasRenderingContext2D,r:Race){
 c.clearRect(0,0,960,630)
 function shape(points:number[],color:string,stroke='',width=2){
  c.beginPath();c.moveTo(points[0],points[1])
  for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1])
  c.closePath();c.fillStyle=color;c.fill()
  if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
 }
 const road=(lane:number,f:number)=>480+(lane-1)*(35+245*f)
 const h=(f:number)=>230+298*f
 shape([427,230,533,230,1030,635,-70,635],'#0c0a1b')
 for(let i=0;i<=3;i++){
  const l=i-.5
  shape([road(l,0),230,road(l,1.35),633,road(l,1.35)+4,633],i===0||i===3?'#ff7743':'#7362a7')
 }
 for(let i=0;i<13;i++){
  const f=((i+r.time*4)%13/11)**2
  c.fillStyle='#8965f041';c.fillRect(road(-.5,f),h(f),road(2.5,f)-road(-.5,f),1+2*f)
 }
 for(const g of [...r.gates].reverse()){
  const f=g.z**1.6
  for(const lane of [g.lane,g.rock]){
   c.save();c.translate(road(lane,f),h(f));c.scale(.26+.74*f,.26+.74*f)
   if(lane===g.lane){
    c.shadowColor='#19e6ff';c.shadowBlur=24
    shape([0,-53,34,-9,0,34,-34,-9],'#00cfe8','#acffff',4)
    shape([0,-48,0,29,-27,-10],'#ddffff')
   }else{
    shape([-49,22,-38,-27,-7,-49,30,-35,49,11,29,31,-23,35],'#8e1438','#ff6044',5)
    shape([-38,-27,-7,-49,30,-35,8,-14],'#ff664a')
    c.strokeStyle='#fff1cf';c.lineWidth=6;c.beginPath();c.moveTo(-12,-8);c.lineTo(12,16);c.moveTo(12,-8);c.lineTo(-12,16);c.stroke()
   }
   c.restore()
  }
 }
 c.save();c.translate(road(r.x,1),528);c.rotate((r.lane-r.x)*.22)
 shape([-22,19,0,87+7*Math.sin(r.time*31),22,19],'#ff651a')
 shape([-11,18,0,63,11,18],'#fff5ab')
 shape([0,-52,61,38,0,22,-61,38],'#ffa662','#fff3cf',4)
 shape([0,-48,21,26,0,20,-21,26],'#392942')
 shape([0,-24,11,6,-11,6],'#88ffff')
 c.restore()
 if(r.flash){c.strokeStyle='#ff5533';c.lineWidth=24;c.strokeRect(0,0,960,630)}
}

