import {victory} from "./records"
import {useEffect,useRef,useState} from 'react'
import {ArrowLeft,ArrowRight,Pause,Play,RotateCcw,Maximize2,Minimize2,Volume2,VolumeX} from 'lucide-react'
import {advance,newRace,type Race} from './race'
type Mode='ready'|'running'|'paused'|'won'|'lost'
export default function Game(){
 const [speed,pace]=useState(1),[sound,audible]=useState(false),[full,expand]=useState(false)
 const fx=useRef<AudioContext|null>(null)
 function cue(frequency:number){
   const c=fx.current
   if(!c)return
   const o=c.createOscillator(),g=c.createGain()
   o.frequency.value=frequency
   g.gain.setValueAtTime(.045,c.currentTime)
   g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+.12)
   o.connect(g).connect(c.destination);o.start();o.stop(c.currentTime+.13)
 }
 useEffect(()=>{
   const sync=()=>expand(!!document.fullscreenElement)
   document.addEventListener('fullscreenchange',sync)
   return ()=>{document.removeEventListener('fullscreenchange',sync);fx.current?.close()}
 },[])
 const [notice,notify]=useState('')
 async function fullscreen(){
   try{
     if(document.fullscreenElement)await document.exitFullscreen()
     else await canvas.current!.closest('.viewer')!.requestFullscreen()
   }catch{notify("Full screen isn’t available in this browser.")}
 }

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
   const before=r.score,health=r.lives
   const result=advance(r,speed*Math.max(0,Math.min(.05,(t-prev)/1000)))
   if(sound && r.score>before)cue(730)
   if(sound && r.lives<health)cue(95)
   prev=t;paint(ctx,r)
   points(r.score);life(r.lives)
   if(result==='running')id=requestAnimationFrame(loop)
   else {if(result==="won")victory(0);set(result)}
  }
  paint(ctx,race.current)
  if(mode==='running')id=requestAnimationFrame(loop)
  function key(e:KeyboardEvent){
   if(e.altKey||e.ctrlKey||e.metaKey||e.target instanceof HTMLSelectElement||e.target instanceof HTMLInputElement)return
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
 },[mode,sound,speed])
 useEffect(()=>{if(score>best){record(score);try{localStorage.setItem('solar-best',String(score))}catch{}}},[score,best])
 return <div className="arcade">
  <div className="line"><h2>Solar Drift</h2><small>Best {best} / 12</small></div>
  <div className="settings">
   <div role="group" aria-label="Difficulty">
   {([["Chill",.75],["Classic",1],["Turbo",1.3]] as const).map(([name,value])=><button key={name} disabled={mode==="running"||mode==="paused"} aria-pressed={speed===value} onClick={()=>pace(value)}>{name}</button>)}
   </div>
   <button aria-label="Game sounds" aria-pressed={sound} onClick={()=>{
     if(!sound){try{fx.current??=new AudioContext();void fx.current.resume();cue(550)}catch{notify("Sound unavailable");return}}
     audible(!sound)
   }}>{sound?<Volume2/>:<VolumeX/>}</button>
   {document.fullscreenEnabled&&<button aria-label={full?"Exit fullscreen":"Enter fullscreen"} onClick={fullscreen}>{full?<Minimize2/>:<Maximize2/>}</button>}
  </div>
  {notice&&<p role="status">{notice}</p>}
  <div className="line hud"><span>Crystals {score} / 12</span><span>Lives {lives}</span></div>
  <div className="milestones" aria-label="Achievements">{[4,8,12].map((n,i)=><span className={best>=n?'earned':''} key={n}>{best>=n?'★':'☆'} {['Rookie','Pilot','Ace'][i]} · {n}</span>)}</div>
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
   <button aria-label={mode==='running'?'Pause run':mode==='paused'?'Continue run':'Restart run'} disabled={mode==='ready'} onClick={()=>mode==='running'?set('paused'):start()}>{mode==='running'?<Pause/>:mode==='paused'?<Play/>:<RotateCcw/>}{mode==='running'?'Pause':mode==='paused'?'Resume':'Restart'}</button>
   <button disabled={mode!=='running'} aria-label="Move right" onClick={()=>move(1)}><ArrowRight/></button>
  </div>
  <p>Catch cyan diamonds and dodge red rocks. Swipe, tap either side, or use ← → or A and D to change lanes. Press P to pause.</p>
 </div>
}

function paint(c:CanvasRenderingContext2D,r:Race){
 const sky=c.createLinearGradient(0,0,0,310)
 sky.addColorStop(0,'#150c36');sky.addColorStop(.64,'#672451');sky.addColorStop(1,'#ff7b53')
 c.fillStyle=sky;c.fillRect(0,0,960,630)
 c.fillStyle='#ffebdd';for(let i=0;i<70;i++)c.fillRect((i*383)%950,(i*i*29)%191,i%3+1,2)
 c.save();c.beginPath();c.arc(480,174,114,0,Math.PI*2);c.clip()
 c.fillStyle='#ffbb66';c.fillRect(350,30,260,110)
 for(let i=0;i<8;i++)c.fillRect(350,145+i*16,260,13-i)
 c.restore()
 c.fillStyle='#251440';for(let i=0;i<55;i++){const h=(i*121%85)+12;c.fillRect(i*18,230-h,18,h)}
 c.fillStyle='#140d29';c.fillRect(0,230,960,405)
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



