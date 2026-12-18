import {useEffect} from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import 'lenis/dist/lenis.css'
gsap.registerPlugin(ScrollTrigger)

export function Effects({reduce}:{reduce:boolean}){
 useEffect(()=>{
  const root=document.documentElement
  if(reduce)return
  const lenis=new Lenis({autoRaf:true,anchors:{offset:-75},duration:1.04,prevent:node=>node.matches('dialog,.mixer,.mobileNav')})
  lenis.on('scroll',ScrollTrigger.update)
  const ctx=gsap.context(()=>{
   gsap.from('h1 b',{yPercent:52,opacity:0,stagger:.025,duration:.72,ease:'power3.out',delay:document.querySelector('.splash')?.isConnected ? .52 : .04})
   gsap.utils.toArray<HTMLElement>('.reveal').forEach(el=>gsap.from(el,{y:35,opacity:0,duration:.75,scrollTrigger:{trigger:el,start:'top 94%',once:true}}))
  })
  const dot=document.querySelector<HTMLElement>('.cursor')!
  const x=gsap.quickTo(dot,'x',{duration:.31,ease:'power3'}),y=gsap.quickTo(dot,'y',{duration:.31,ease:'power3'})
  let last:HTMLElement|null=null
  function move(e:PointerEvent){
   if(e.pointerType!=='mouse')return
   const el=e.target as HTMLElement
   dot.dataset.mode=el.closest('.project')?'view':el.closest('.coast')?'zoom':''
   x(e.clientX);y(e.clientY);dot.style.opacity='1'
   dot.classList.toggle('over',!!el.closest('button,a,input,textarea'))
   root.style.setProperty('--px',e.clientX+'px');root.style.setProperty('--py',e.clientY+'px')
   root.style.setProperty('--shift',((e.clientX/innerWidth-.5)*14)+'px')
   const m=el.closest<HTMLElement>('.magnetic')
   if(last&&last!==m)last.style.translate=''
   if(m){const r=m.getBoundingClientRect();m.style.translate=(e.clientX-r.left-r.width/2)*.14+'px '+(e.clientY-r.top-r.height/2)*.14+'px'}
   last=m
  }
  function hide(){dot.style.opacity='0'}
  window.addEventListener('pointermove',move);document.addEventListener('mouseleave',hide)
  return()=>{ctx.revert();lenis.destroy();hide();window.removeEventListener('pointermove',move);document.removeEventListener('mouseleave',hide)}
 },[reduce])
 return <><div className="cursor"/><div className="spot"/><div className="grain"/></>
}
