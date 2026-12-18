import {PerspectiveCamera,Vector3,Euler} from 'three'

const edges=[[0,1],[0,2],[1,3],[2,3],[3,4],[4,9],[2,5],[5,10],[6,7],[7,11],[8,9],[10,11],[2,8],[6,8]]
export function orbit(box:HTMLDivElement){
 const items=Array.from(box.querySelectorAll('button'))
 const canvas=box.querySelector('canvas')!,ctx=canvas.getContext('2d')!
 const camera=new PerspectiveCamera(40,1,.1,100);camera.position.z=5.5;camera.updateMatrixWorld()
 const points=items.map(()=>new Vector3()),rot=new Euler()
 let phase=0,x=0,y=0,paused=false,frame=0,previous=0,selected=-1
 function move(e:PointerEvent){const r=box.getBoundingClientRect();x=(e.clientX-r.left)/r.width-.5;y=(e.clientY-r.top)/r.height-.5}
 function leave(){x=0;y=0}
 function stop(){paused=true}
 function run(){paused=false}
 box.addEventListener('pointermove',move);box.addEventListener('pointerleave',leave)
 box.addEventListener('focusin',stop);box.addEventListener('focusout',run)
 items.forEach(el=>{el.addEventListener('pointerenter',stop);el.addEventListener('pointerleave',run)})
 function paint(t:number){
  frame=requestAnimationFrame(paint)
  const dt=Math.min(35,t-previous);previous=t
  if(!paused&&!box.matches(':focus-within')){
   rot.y+=(x*.55-rot.y)*.045;rot.x+=(y*.4-rot.x)*.045;phase+=dt*.000048
  }
  const W=box.clientWidth,H=box.clientHeight
  if(canvas.width!==W*2||canvas.height!==H*2){canvas.width=W*2;canvas.height=H*2;ctx.setTransform(2,0,0,2,0,0)}
  selected=items.findIndex(el=>el.getAttribute('aria-pressed')==='true')
  const pos=points.map((p,i)=>{
   const a=i*Math.PI/6+phase
   p.set(1.51*Math.cos(a),1.42*Math.sin(a),.46*Math.sin(a*3)).applyEuler(rot).project(camera)
   const u=(p.x+1)*W/2,v=(p.y+1)*H/2
   items[i].style.transform='translate3d('+u+'px,'+v+'px,0) translate(-50%,-50%)'
   return [u,v]
  })
  ctx.clearRect(0,0,W,H)
  const c=getComputedStyle(box)
  for(const edge of edges){
   const [a,b]=edge
   ctx.strokeStyle=c.getPropertyValue(edge.includes(selected)?'--cyan':'--muted')
   ctx.globalAlpha=edge.includes(selected)?.66:.25
   ctx.beginPath();ctx.moveTo(pos[a][0],pos[a][1]);ctx.lineTo(pos[b][0],pos[b][1]);ctx.stroke()
  }
 }
 const io=new IntersectionObserver(([e])=>{cancelAnimationFrame(frame);if(e.isIntersecting)frame=requestAnimationFrame(paint)})
 io.observe(box)
 return ()=>{io.disconnect();cancelAnimationFrame(frame)
  box.removeEventListener('pointermove',move);box.removeEventListener('pointerleave',leave);box.removeEventListener('focusin',stop);box.removeEventListener('focusout',run)
  items.forEach(el=>{el.removeEventListener('pointerenter',stop);el.removeEventListener('pointerleave',run);el.style.transform=''})}
}
