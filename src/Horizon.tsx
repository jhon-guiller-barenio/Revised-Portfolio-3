import {useEffect,useRef} from 'react'

// Keep the sky, solar disc and ridges on separate depth planes.
export default function Horizon({reduce}:{reduce:boolean}){
 const ref=useRef<HTMLDivElement>(null)
 useEffect(()=>{
  const sky=ref.current!
  const canvas=sky.querySelector('canvas')!
  const ctx=canvas.getContext('2d')
  if(!ctx)return
  function draw(){
   const w=canvas.width=sky.clientWidth*1.5,h=canvas.height=sky.clientHeight*1.5
   let seed=315
   const rand=()=> (seed=seed*16807%2147483647)/2147483647
   for(let i=0;i<w*h/6200;i++){
    ctx!.fillStyle='rgba(255,238,210,'+(.14+rand()*.66)+')'
    ctx!.beginPath();ctx!.arc(rand()*w,rand()*h*.73,.38+rand()**4*1.15,0,Math.PI*2);ctx!.fill()
   }
  }
  const resize=new ResizeObserver(draw);resize.observe(sky)
  function drift(e:PointerEvent){
   if(e.pointerType!=='mouse')return
   sky.style.setProperty('--drift',((e.clientX/innerWidth-.5)*20)+'px')
  }
  if(!reduce)window.addEventListener('pointermove',drift)
  return()=>{resize.disconnect();window.removeEventListener('pointermove',drift)}
 },[reduce])
 return <div className="horizon" aria-hidden="true" ref={ref}>
  <canvas/><div className="sunset"><i/><i/><i/></div>
  <img src="/ridges.webp" alt="" fetchPriority="high"/>
 </div>
}
