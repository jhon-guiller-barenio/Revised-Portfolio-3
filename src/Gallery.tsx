import {useState,useRef,useEffect,type ReactNode} from 'react'
import {AnimatePresence,motion} from 'framer-motion'
import {Plus,X,Heart,Search,Link2,MonitorCog,Database,Maximize2,FileText,ZoomIn,ZoomOut} from 'lucide-react'
import {siHtml5,siCss,siJavascript,siReact,siVite,siRuby,siCplusplus,siArduino,siGithub,siVercel} from 'simple-icons'
import {certificates,projects,resume,projectNotes} from './content'

export function Modal({close,label,children}:{close:()=>void,label:string,children:ReactNode}){
 const dialog=useRef<HTMLDialogElement>(null)
 useEffect(()=>{
  const last=document.activeElement as HTMLElement;const el=dialog.current!
  el.showModal();document.documentElement.classList.add('locked')
  return()=>{el.close();last?.focus({preventScroll:true});document.documentElement.classList.remove('locked')}
 },[])
 return <dialog ref={dialog} aria-label={label} onCancel={close} data-lenis-prevent>
  <button className="exit disc" onClick={close} aria-label="Close"><X/></button>
  <motion.div initial={{opacity:0}} animate={{opacity:1}} className="viewer">{children}</motion.div>
 </dialog>
}
type Project=typeof projects[number]
const slug=(p:Project)=>p.title.toLowerCase().replaceAll(' ','-').replace('é','e')
function projectFromUrl(){
 const id=new URL(location.href).searchParams.get('project')
 return projects.find(p=>slug(p)===id)
}
function projectLink(p?:Project){
 const url=new URL(location.href)
 if(p){url.searchParams.set('project',slug(p));url.hash='work'}
 else url.searchParams.delete('project')
 return url.href
}
export function Projects(){
 const [filter,pick]=useState('All'),[item,setItem]=useState(projectFromUrl)
 const [query,search]=useState(''),[copy,status]=useState('')
 const [saved,save]=useState<string[]>(()=>{
  try{const list=JSON.parse(localStorage.getItem('jgb-favorites')||'[]');return Array.isArray(list)?list:[]}catch{return []}
 })
 const normalize=(text:string)=>text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
 const visible=projects.filter(p=>(filter==='All'||p.type===filter||(filter==='Saved'&&saved.includes(p.title)))&&
  normalize([p.title,p.tag,p.description,p.type,...projectNotes[p.title].features,projectNotes[p.title].tech].join(' ')).includes(normalize(query.trim())))
 useEffect(()=>{
  const sync=()=>{status('');setItem(projectFromUrl())}
  window.addEventListener('popstate',sync)
  return()=>window.removeEventListener('popstate',sync)
 },[])
 function select(p?:Project){
  status('');setItem(p)
  if(p&&!item)history.pushState({opened:true},'',projectLink(p))
  else if(!p&&history.state?.opened)history.back()
  else history.replaceState(history.state,'',projectLink(p))
 }
 function favorite(title:string){
  const next=saved.includes(title)?saved.filter(t=>t!==title):[...saved,title]
  save(next)
  try{localStorage.setItem('jgb-favorites',JSON.stringify(next))}catch{}
 }
 async function share(p:Project){
  const url=projectLink(p)
  try{await navigator.clipboard.writeText(url);status('Link copied')}catch{status(url)}
 }
 const step=(d:number)=>{if(item)select(visible[(visible.indexOf(item)+d+visible.length)%visible.length])}
 return <section id="work"  className="section">
  <div className="line title reveal"><h2>Selected work</h2>
  <div className="filters flex gap-5" role="group" aria-label="Filter projects">
   {['All','Web','Games','Hardware','Saved'].map(f=><button key={f} aria-pressed={filter===f} onClick={()=>pick(f)}>{f}{f==='Saved'?' ('+saved.length+')':''}</button>)}
  </div></div>
  <div className="findProjects"><Search size={18}/><input type="search" value={query} onChange={e=>search(e.target.value)} placeholder="Search projects or features" aria-label="Search projects"/><small aria-live="polite">{visible.length} / {projects.length}</small></div>
  {!visible.length&&<div className="noResults"><p>{filter==='Saved'&&!saved.length?'Use the heart on a project to save it here.':'No matching projects.'}</p><button className="action" onClick={()=>{search('');pick('All')}}>Show all projects</button></div>}
  <div className="gallery">
   <AnimatePresence mode="popLayout">
   {visible.map(p=>
    <motion.article layout key={p.title} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} exit={{opacity:0}} transition={{duration:.36}}>
    <button className="project" onClick={()=>select(p)}
     onPointerMove={e=>{
      if(e.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion: reduce)').matches)return
      const r=e.currentTarget.getBoundingClientRect()
      e.currentTarget.style.setProperty('--light',(e.clientX-r.left)+'px '+(e.clientY-r.top)+'px')
      e.currentTarget.style.setProperty('--turn',((e.clientX-r.left)/r.width-.5)*7+'deg')
      e.currentTarget.style.setProperty('--tilt',((e.clientY-r.top)/r.height-.5)*-7+'deg')
     }} onPointerLeave={e=>{e.currentTarget.style.cssText=''}}>
     <motion.span initial={{clipPath:"inset(0 0 80% 0)"}} whileInView={{clipPath:"inset(0 0 0% 0)"}} transition={{duration:.6}} viewport={{once:true}} className="preview"><img src={p.image} alt="" loading="lazy"/></motion.span>
     <span className="line"><span><strong>{p.title}</strong><small>{p.tag}</small></span><Plus/></span>
    </button><button className="favorite" aria-label={'Favorite '+p.title} aria-pressed={saved.includes(p.title)} onClick={()=>favorite(p.title)}><Heart size={19} fill={saved.includes(p.title)?'currentColor':'none'}/></button></motion.article>)}
   </AnimatePresence>
  </div>
  {item&&<Modal label={item.title} close={()=>select(undefined)}>
   <motion.div key={item.title} initial={{opacity:0}} animate={{opacity:1}} className="detail"><img src={item.image} alt={item.title+' project preview'}/><div><small>{item.tag}</small><h2>{item.title}</h2><p>{item.description}</p>
    <ul>{projectNotes[item.title].features.map(f=><li key={f}>{f}</li>)}</ul>
    {projectNotes[item.title].tech&&<small>{projectNotes[item.title].tech}</small>}
    {projectNotes[item.title].repo&&<a className="action" href={projectNotes[item.title].repo}>GitHub repo</a>}
    {item.url?<a href={item.url} target="_blank" rel="noopener noreferrer" className="action">Open live project</a>:item.type==="Hardware"?<small>Physical prototype</small>:null}
    <div className="shareRow"><button aria-pressed={saved.includes(item.title)} onClick={()=>favorite(item.title)}><Heart size={17} fill={saved.includes(item.title)?'currentColor':'none'}/>{saved.includes(item.title)?'Saved':'Save'}</button>
    <button onClick={()=>share(item)}><Link2 size={18}/>Copy link</button></div>
    <div role="status">{copy.startsWith('http')?<input readOnly aria-label="Project link" value={copy} onFocus={e=>e.target.select()}/>:copy}</div></div></motion.div>
    {visible.length>1&&<div className="line switch"><button onClick={()=>step(-1)}>Previous project</button><button onClick={()=>step(1)}>Next project</button></div>}
  </Modal>}
 </section>
}
const skills=[
 ['HTML5',siHtml5,'Semantic page structure and accessible forms.'],
 ['CSS3',siCss,'Responsive layouts, transitions and visual effects.'],
 ['JavaScript',siJavascript,'Browser interactions and game logic.'],
 ['React',siReact,'Reusable interface components and application state.'],
 ['Vite',siVite,'Development tooling and production builds.'],
 ['Ruby',siRuby,'Scripting and programming fundamentals.'],
 ['C++',siCplusplus,'Programming logic for hardware prototypes.'],
 ['Arduino',siArduino,'Sensors, displays and motor control.'],
 ['GitHub',siGithub,'Version control and project collaboration.'],
 ['Vercel',siVercel,'Website deployment and previews.'],
 ['Database integration',null,'Connecting applications to persistent data.'],
 ['IT support',null,'Troubleshooting hardware and software.']
] as const
export function About(){
 const [photo,toggle]=useState(0),[skill,setSkill]=useState(0),[cert,view]=useState(-1)
 const c=certificates[cert]
 const [zoom,enlarge]=useState(1)
 const [grid,change]=useState(false)
 const [capable,enable]=useState(false)
 const nodes=useRef<HTMLDivElement>(null)
 useEffect(()=>{
  const mq=matchMedia('(min-width: 980px) and (pointer:fine) and (prefers-reduced-motion:no-preference)')
  const check=()=>enable(mq.matches)
  check();mq.addEventListener('change',check);return()=>mq.removeEventListener('change',check)
 },[])
 useEffect(()=>{
  if(grid||!capable)return
  let dead=false,stop:(()=>void)|undefined
  import('./orbit').then(({orbit})=>{if(!dead)stop=orbit(nodes.current!)}).catch(()=>change(true))
  return()=>{dead=true;stop?.()}
 },[capable,grid])
 function cycle(dir:number){
  let n=cert
  do{n=(n+dir+certificates.length)%certificates.length}while(!certificates[n].file)
  enlarge(1);view(n)
 }
 return <>
 <section className="section about" id="about">
  <div className="photos"><button className="coast" aria-label="View original beach photo" onClick={()=>toggle(1)}
    onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--light',(e.clientX-r.left)+'px '+(e.clientY-r.top)+'px')}}>
   <img width="460" height="419" loading="lazy" alt="Jhon on the beach beside the sea" src="/coast.webp"/><Maximize2/>
  </button>
  <button className="coast insetPhoto" aria-label="View mirror portrait" onClick={()=>toggle(2)}><img loading="lazy" src="/portrait.webp" alt="Jhon’s mirror portrait"/></button></div>
  <div className="reveal"><h2>About me</h2>
   <p className="lead">I’m Jhon Guiller Entero Barenio, a web developer with a BS in Computer Science.</p>
   <p>My projects range from an English learning platform to an Arduino fan that responds to room temperature. I enjoy the small design decisions in between, like keeping a song playing while someone searches for the next one.</p>
   <p>I’m interested in music discovery, multiplayer games and the way software connects with physical devices.</p>
   <p>I’m looking for web development work where I can build responsive interfaces and learn from the people using them.</p>
   <ol className="history"><li><small>Education</small>BS in Computer Science</li><li><small>Current focus</small>Web development and interactive applications</li></ol>
   {resume&&<a className="action" download href={resume}>Download résumé</a>}</div>
  {photo>0&&<Modal close={()=>toggle(0)} label="Portrait"><img src={photo===1?"/coast.webp":"/portrait.webp"} alt={photo===1?"Jhon standing by the sea":"Jhon’s mirror portrait"} className="full coastFull"/></Modal>}
 </section>
 <section id="skills" className="section">
  <div className="line title"><h2 className="reveal">Skills</h2>
  {capable&&<button className="action" onClick={()=>change(!grid)}>{grid?'Constellation view':'Grid view'}</button>}</div>
  <div className={capable&&!grid?'orbitLayout':''}>
  <div ref={nodes} className={capable&&!grid?'orbit':'skills grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4'}>
  <canvas aria-hidden="true"/>
  {skills.map(([name,icon],i)=><button key={name} title={name} aria-label={name} onPointerEnter={e=>{if(e.pointerType==='mouse')setSkill(i)}} onFocus={()=>setSkill(i)} onClick={()=>setSkill(i)} aria-pressed={skill===i}>
   {icon?<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d={icon.path}/></svg>:i===10?<Database/>:<MonitorCog/>}<span>{name}</span></button>)}</div>
  <div className="skillNote" aria-live="polite"><strong>{skills[skill][0]}</strong><p>{skills[skill][2]}</p></div>
  </div>
 </section>
 <section id="certificates" className="section">
  <h2 className="reveal">Certificates</h2>
  <div className="credentials">{certificates.map((entry,i)=>entry.file?
   <button key={entry.title} onClick={()=>{enlarge(1);view(i)}}>
    {/\.pdf$/i.test(entry.file)?<FileText/>:<img loading="lazy" alt="" src={entry.file}/>}{entry.title}<Maximize2/></button>:
   <div key={entry.title}><FileText aria-hidden="true"/>{entry.title}</div>)}</div>
 {c&&<Modal label={c.title} close={()=>view(-1)}>
   <motion.div key={c.title} initial={{opacity:0}} animate={{opacity:1}} className="certView">
    {/\.pdf$/i.test(c.file)?<iframe title={c.title} src={c.file} className="full"/>:<div className="zoomArea"><img style={{width:zoom*100+'%'}} src={c.file} alt={c.title}/></div>}
    <div className="line certTools"><a href={c.file} download>Download</a>
    {!/\.pdf$/i.test(c.file)&&<><button disabled={zoom===1} aria-label="Zoom out" onClick={()=>enlarge(zoom-.5)}><ZoomOut/></button><button disabled={zoom===3} aria-label="Zoom in" onClick={()=>enlarge(zoom+.5)}><ZoomIn/></button></>}
    {certificates.filter(e=>e.file).length>1&&<><button onClick={()=>cycle(-1)}>Previous</button><button onClick={()=>cycle(1)}>Next</button></>}</div>
   </motion.div>
 </Modal>}
 </section>
 </>
}
