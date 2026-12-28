import {useEffect,useState,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {MotionConfig,useReducedMotion} from 'framer-motion'
import {Sun,Moon,Eclipse,Menu,X,Orbit,ArrowDownRight,ArrowUpRight,ArrowDown} from 'lucide-react'
import {Player} from './Player'
import Arcade from './Arcade'
import Horizon from './Horizon'
import {Effects} from './Effects'
import {Projects,About} from './Gallery'
import Contact from './Contact'
import '@fontsource-variable/space-grotesk'
import './style.css'
import './studio.css'
import './sunset.css'
import './arcade.css'
import './refresh.css'
import './landscape.css'
import {projects} from './content'

const themes=['sunset','mono','midnight','light']
const links=[['home','Home'],['work','Projects'],['about','About'],['skills','Skills'],['certificates','Certificates'],['contact','Contact']]
function Header(){
 const [active,set]=useState('home'),[theme,change]=useState(()=>{try{return Math.max(0,themes.indexOf(localStorage.getItem('theme')||''))}catch{return 0}})
 const menu=useRef<HTMLDialogElement>(null)
 useEffect(()=>{
  document.documentElement.dataset.theme=themes[theme]
  try{localStorage.setItem('theme',themes[theme])}catch{}
 },[theme])
 useEffect(()=>{
  let progress=0
  function scroll(){
   let here='home'
   for(const [id] of links)if(document.getElementById(id)!.getBoundingClientRect().top<innerHeight*.35)here=id
   if(scrollY+innerHeight>=document.documentElement.scrollHeight-2)here='contact'
   set(here);document.querySelector('header')!.classList.toggle('solid',scrollY>35)
   progress=Math.min(1,Math.max(0,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)))
   document.documentElement.style.setProperty('--progress',String(progress))
  }
  const watch=new ResizeObserver(scroll);watch.observe(document.body)
  scroll();window.addEventListener('scroll',scroll);return()=>{watch.disconnect();window.removeEventListener('scroll',scroll)}
 },[])
 const next='Switch to '+themes[(theme+1)%4]+' theme'
 const items=links.map(([id,label],i)=><a key={id} className="magnetic" aria-current={active===id?'location':undefined} href={'#'+id} style={{animationDelay:i*60+'ms'}} onClick={()=>menu.current?.close()}>{label}</a>)
 return <header><div className="frame line">
  <a className="logo magnetic" href="#home" aria-label="JGB home"><img alt="" src="/jgb.svg"/></a>
  <nav className="desktopNav">{items}</nav>
  <div className="tools flex items-center">
   <button aria-label={next} title={next} className="theme" onClick={()=>change((theme+1)%4)}>{[<Orbit/>,<Eclipse/>,<Moon/>,<Sun/>][theme]}</button>
   <Player/><button className="hamburger" aria-label="Open navigation" onClick={()=>menu.current?.showModal()}><Menu/></button>
  </div>
 </div>
 <dialog ref={menu} className="mobileNav" aria-label="Navigation" data-lenis-prevent>
 <button className="exit" aria-label="Close navigation" onClick={()=>menu.current?.close()}><X/></button>
 <nav>{items}</nav></dialog>
 </header>
}
function Loading(){
 const [n,tick]=useState(0),[shown,show]=useState(true)
 useEffect(()=>{
  let live=true
  const image=new Image();image.src='/ridges.webp'
  const assets=[image.decode(),document.fonts.load('680 64px "Space Grotesk Variable"')]
  const start=performance.now()
  let timer=window.setTimeout(()=>show(false),1550)
  Promise.allSettled(assets.map(p=>p.finally(()=>live&&tick(x=>x+1)))).then(()=>{
   if(!live)return
   clearTimeout(timer);timer=window.setTimeout(()=>show(false),Math.max(0,630-performance.now()+start))
  })
  try{localStorage.setItem('jgb-seen','1')}catch{}
  return()=>{live=false;clearTimeout(timer)}
 },[])
 return <div aria-hidden="true" className={'splash '+(shown?'':'done')}><img src="/jgb.svg" alt=""/><div><i style={{transform:'scaleX('+n/2+')'}}/></div></div>
}
function Spotlight(){
 const picks=projects.slice(0,3)
 const [index,setIndex]=useState(0)
 const project=picks[index]
 const change=(step:number)=>setIndex(i=>(i+step+picks.length)%picks.length)
 return <aside className="spotlight" aria-label="Featured projects">
  <a aria-live="polite" href={'?project='+project.title.toLowerCase().replaceAll(' ','-')+'#work'}>
   <img key={project.title} src={project.image} alt=""/>
   <div><small>Featured · 0{index+1} / 0{picks.length}</small>
   <strong>{project.title} <ArrowUpRight size={16}/></strong></div>
  </a>
  <button aria-label="Previous featured project" onClick={()=>change(-1)}>‹</button>
  <button aria-label="Next featured project" onClick={()=>change(1)}>›</button>
 </aside>
}
function App(){
 const reduce=!!useReducedMotion()
 const [first]=useState(()=>{try{return !localStorage.getItem('jgb-seen')&&!location.hash}catch{return false}})
 return <MotionConfig reducedMotion="user">
 <a href="#work" className="skip">Skip to projects</a>
 {first&&!reduce&&<Loading/>}
 <Effects reduce={reduce}/><Header/>
 <main className="frame" id="home">
 <section className="hero">
  <Horizon reduce={reduce}/>
  <div className="introBlock">
   <div className="available">Available for opportunities</div>
   <h1 aria-label="Jhon Guiller Barenio">{['Jhon Guiller','Barenio'].map(word=><span key={word}>{word.split('').map((letter,i)=><b key={i}>{letter===' '?' ':letter}</b>)}</span>)}</h1>
   <p>Web Developer <em>/</em> Computer Science Graduate</p>
   <div className="links"><a className="primary magnetic" href="#work">View projects <ArrowDownRight size={19}/></a><a className="magnetic" href="#contact">Get in touch <ArrowUpRight size={17}/></a></div>
  </div>
  <Spotlight/>
  <div className="footline line"><a href="#work"><ArrowDown size={15}/>Scroll to explore</a><span/><Arcade/><span/><a href="https://github.com/jhon-guiller-barenio" rel="noopener noreferrer" target="_blank">GitHub <ArrowUpRight size={15}/></a></div>
 </section>
 <Projects/><About/><Contact/>
 </main></MotionConfig>
}
createRoot(document.getElementById('root')!).render(<App/>)
