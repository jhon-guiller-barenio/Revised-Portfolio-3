import {fieldNotes} from "./notes";
import { study } from "./studies";
import { useState, useRef, useEffect, type ReactNode } from "react";
import {
  ArrowUpRight,
  Star,
  Gamepad2, ChevronLeft, ChevronRight, BadgeCheck,
  Monitor,
  Smartphone,
  ClipboardList,
  X,
  Heart,
  Search,
  Link2,
  Maximize2,
  LayoutGrid,
  List,
  Code2,
  Database,
  Server,
  PenTool,
  Cpu,
  Wrench,
  Braces,
} from "lucide-react";
import { certificates, projects, resume } from "./content";

export function Modal({
  close,
  label,
  children,
  onKeyDown,
}: {
  close: () => void;
  label: string;
  children: ReactNode;
  onKeyDown?: React.KeyboardEventHandler<HTMLDialogElement>;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const last = document.activeElement as HTMLElement;
    const el = dialog.current!;
    el.showModal();
    el.querySelector("input")?.focus();
    document.documentElement.classList.add("locked");
    return () => {
      el.close();
      last?.focus({ preventScroll: true });
      document.documentElement.classList.remove("locked");
    };
  }, []);
  return (
    <dialog onKeyDown={onKeyDown} ref={dialog} aria-label={label} onCancel={close} data-lenis-prevent>
      <button className="exit disc" onClick={close} aria-label="Close">
        <X />
      </button>
      <div className="viewer">{children}</div>
    </dialog>
  );
}
type Project = (typeof projects)[number];
export const slug = (p: Project) =>
  p.title.toLowerCase().replaceAll(" ", "-").replace("é", "e");
function projectFromUrl() {
  const id = new URL(location.href).searchParams.get("project");
  return projects.find((p) => slug(p) === id);
}
function projectLink(p?: Project) {
  const url = new URL(location.href);
  if (p) {
    url.searchParams.set("project", slug(p));
    url.hash = "work";
  } else url.searchParams.delete("project");
  return url.href;
}
const tour = [
  {name:"Dashboard", icon:Monitor, url:"/retail.webp", description:"One workspace for a shop’s online orders and counter sales. Owners can check stock, review payments and follow deliveries."},
  {name:"Storefront", icon:Smartphone, url:"/shop.webp", description:"Customers can browse the menu on their phone, choose items and place an order for pickup or delivery."},
  {name:"Orders", icon:ClipboardList, url:"/orders.webp", description:"Store staff can check incoming orders and update their status from preparation through pickup or delivery."}
];

function Spotlight({open, saved, favorite}: {open:(index:number)=>void; saved:boolean; favorite:()=>void}) {
  const [slide, show] = useState(0);
  const current = tour[slide];
  return <article className="spotlight">
    <div className="story">
      <small><Star size={14} fill="currentColor"/> Featured project</small>
      <h3>BizFlow</h3>
      <p aria-live="polite">{current.description}</p>
      <div className="tourControls" role="group" aria-label="BizFlow screens">
        {tour.map(({name,icon:Icon},i) =>
          <button key={name} aria-pressed={i===slide} onClick={()=>show(i)}><Icon size={15}/>{name}</button>
        )}
      </div>
      <div className="storyLinks">
        <button onClick={()=>open(slide)}>View case study <ArrowUpRight size={16}/></button>
        <a target="_blank" rel="noreferrer" href={projects[0].url}>Live site <ArrowUpRight size={15}/></a>
      </div>
    </div>
    <button className="tourImage" aria-label="Preview BizFlow" onClick={()=>open(slide)}>
      <svg className="rings" preserveAspectRatio="none" viewBox="0 0 600 400" aria-hidden="true">{Array.from({length:16},(_,i)=><ellipse key={i} cx="335" cy="282" rx={60+i*25} ry={45+i*18} fill="none" stroke="#ceffde33"/>)}</svg>
      <picture key={current.url}>
        {slide!==1 && <source type="image/avif" media="(max-width: 760px) and (max-resolution: 2dppx)" srcSet={current.url.replace(".webp","-sm.avif")}/>}
        <img className={slide===1?"portrait":"wide"} src={current.url} alt={current.name+" preview"}/>
      </picture>
      {slide===0 && <picture><source type="image/avif" media="(max-width: 760px)" srcSet="/shop-sm.avif"/><img className="handset" src="/shop.webp" alt=""/></picture>}
    </button>
    <button className="starSave" aria-label="Save BizFlow" aria-pressed={saved} onClick={favorite}>
      <Heart size={18} fill={saved?"currentColor":"none"}/>
    </button>
  </article>
}
function Stack({title}: {title:string}) {
  return <div className="techList">{study(title).tech.split(" · ").map(tool=><span key={tool}>{tool}</span>)}</div>
}

export function Projects() {
  const [firstScreen, setFirstScreen] = useState(0);
  const [filter, pick] = useState("All"),
    [item, setItem] = useState(projectFromUrl);
  const [query, search] = useState(""),
    [copy, status] = useState("");
  const [saved, save] = useState<string[]>(() => {
    try {
      const list = JSON.parse(localStorage.getItem("jgb-favorites") || "[]");
      return Array.isArray(list) ? list : [];
    } catch {
      return [];
    }
  });
  const normalize = (text: string) =>
    text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  const visible = projects.filter(
    (p) =>
      (filter === "All" ||
        p.type === filter ||
        (filter === "Saved" && saved.includes(p.title))) &&
      normalize(
        [
          p.title,
          p.tag,
          p.description,
          p.type,
          ...study(p.title).features,
          study(p.title).tech,
        ].join(" "),
      ).includes(normalize(query.trim())),
  );
  useEffect(() => {
    const sync = () => {
      status("");
      setItem(projectFromUrl());
    };
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  function select(p?: Project, screen=0) {
    setFirstScreen(screen);
    status("");
    if (!p && history.state?.opened) {
      history.back();
      return;
    }
    setItem(p);
    if (p && !item) history.pushState({ opened: true }, "", projectLink(p));
    else history.replaceState(history.state, "", projectLink(p));
  }
  function favorite(title: string) {
    const next = saved.includes(title)
      ? saved.filter((t) => t !== title)
      : [...saved, title];
    save(next);
    try {
      localStorage.setItem("jgb-favorites", JSON.stringify(next));
    } catch {}
  }
  async function share(p: Project) {
    const url = projectLink(p);
    try {
      await navigator.clipboard.writeText(url);
      status("Link copied");
    } catch {
      status(url);
    }
  }
  // Removing the current favorite should leave its case study readable.
  const sequence = item && !visible.includes(item) ? [item, ...visible] : visible;
  const notes = item ? fieldNotes(item.title) : null;
  const related = projects.find(p=>p.title===notes?.related);
  const position = item ? sequence.indexOf(item) : 0;
  const step = (d: number) => {
    if (item && sequence.length > 1)
      select(sequence[(position + d + sequence.length) % sequence.length]);
  };
  const [searchOpen, expandSearch] = useState(false);
  const searchField = useRef<HTMLInputElement>(null);
  const searchButton = useRef<HTMLButtonElement>(null);
  function closeSearch() {
    search("");
    expandSearch(false);
    searchButton.current?.focus();
  }
  const [list, layout] = useState(() => {
    try { return localStorage.getItem("jgb-layout") === "list"; }
    catch { return false; }
  });
  useEffect(() => {
    try { localStorage.setItem("jgb-layout",list ? "list" : "grid"); } catch {}
  }, [list]);
  useEffect(() => {
    const d = document.querySelector("dialog:has(.case)");
    if (d) {
      d.scrollTop = 0;
      (d.querySelector(".exit") as HTMLElement)?.focus({ preventScroll: true });
    }
  }, [item]);
  return (
    <section id="work">
      <div className="line heading">
        <h2>
          Selected work<sup>{String(visible.length).padStart(2, "0")}</sup>
        </h2>
        <div className="views">
          <button className="searchToggle" ref={searchButton}
            aria-label={searchOpen ? "Close search" : "Open search"}
            aria-expanded={searchOpen} aria-controls="projectSearch"
            onClick={() => {
              if (searchOpen) return closeSearch();
              expandSearch(true);
              requestAnimationFrame(() => searchField.current?.focus());
            }}>
            {searchOpen ? <X /> : <Search />}
          </button>
          {[LayoutGrid, List].map((Icon, i) => (
            <button
              key={i}
              aria-label={i ? "List view" : "Grid view"}
              aria-pressed={list === !!i}
              onClick={() => layout(!!i)}
            >
              <Icon />
            </button>
          ))}
        </div>
      </div>
      <div className="line toolbar">
        <div className="filters" role="group" aria-label="Filter projects">
          {["All", "Web", "Games", "Hardware", "Saved"].map((f, i) => (
            <button key={f} aria-pressed={filter === f} onClick={() => pick(f)}>
              {
                [
                  "All",
                  "Web apps",
                  "Games",
                  "Hardware",
                  "Saved (" + saved.length + ")",
                ][i]
              }
            </button>
          ))}
        </div>
        <label id="projectSearch" className={searchOpen || query ? "search expanded" : "search"}>
          <Search size={17} />
          <input
            type="search"
            ref={searchField}
            onKeyDown={e => {
              if (e.key === "Escape") {
                if (searchOpen) closeSearch();
                else search("");
              }
            }}
            placeholder="Search projects"
            aria-label="Search projects"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        </label>
      </div>
      <div className="sr" aria-live="polite">
        {visible.length} projects
      </div>
      {!visible.length && (
        <p className="empty">
          No projects here yet.{" "}
          <button
            onClick={() => {
              search("");
              pick("All");
            }}
          >
            Show all projects
          </button>
        </p>
      )}
      <div className={list ? "catalog" : "grid"}>
        {visible.map((p) => !list && p===projects[0] ?
          <Spotlight key={p.title} open={i=>select(p,i)} saved={saved.includes(p.title)} favorite={()=>favorite(p.title)}/> : (
          <article key={p.title} className={p === projects[0] ? "feature" : ""}>
            {!list && <div className="projectHeading">
              <span className="kind" data-kind={p.type} aria-hidden="true">
                {p.type==="Games"?<Gamepad2 size={19}/>:p.type==="Hardware"?<Cpu size={19}/>:<Monitor size={19}/>}
              </span>
              <h3><button onClick={() => select(p)}>{p.title}</button></h3>
              <i aria-hidden="true"/>
            </div>}
            <button
              className="preview"
              aria-label={"Preview " + p.title}
              onClick={() => select(p)}
            >
              {p === projects[0] ? (
                <>
                  <img
                    width="1440"
                    height="940"
                    alt=""
                    className="laptop"
                    src="/retail.webp"
                  />
                  <img
                    width="390"
                    height="830"
                    alt=""
                    className="phone"
                    src="/shop.webp"
                  />
                </>
              ) : (
                <img
                  width="1200"
                  height="700"
                  loading="lazy"
                  alt=""
                  src={p.image}
                />
              )}
            </button>
            <div className="summary">
              {list && <>
                <small>{p.type} &nbsp; / &nbsp; {p.tag}</small>
                <h3>{p.title}</h3>
              </>}
              <p>{p.description.split(". ")[0].replace(/\.$/, "")}.</p>
              <Stack title={p.title}/>
              <div className="actions">
                <button onClick={() => select(p)}>
                  View case study <ArrowUpRight />
                </button>
                {p.url && (
                  <a target="_blank" rel="noreferrer" href={p.url}>
                    Live site <ArrowUpRight size={14}/>
                  </a>
                )}
              </div>
            </div>
            <button
              className="save"
              aria-label={"Save " + p.title}
              aria-pressed={saved.includes(p.title)}
              onClick={() => favorite(p.title)}
            >
              <Heart fill={saved.includes(p.title) ? "currentColor" : "none"} />
            </button>
          </article>
        ))}
      </div>
      {item && notes && (
        <Modal onKeyDown={event=>{
            if(event.altKey||event.metaKey||event.ctrlKey||event.shiftKey)return;
            if(event.key==="ArrowLeft" || event.key==="ArrowRight"){
              event.preventDefault();
              step(event.key==="ArrowLeft"?-1:1);
            }
          }} label={item.title} close={() => select()}>
          <div key={item.title} className="case">
            <div className="caseBar">
              <small>Case study</small>
              {sequence.length>1 && <div className="switcher">
                <button aria-label="Previous project" aria-keyshortcuts="ArrowLeft" onClick={()=>step(-1)}><ChevronLeft/></button>
                <span aria-live="polite">{String(position+1).padStart(2,"0")} / {String(sequence.length).padStart(2,"0")}</span>
                <button aria-label="Next project" aria-keyshortcuts="ArrowRight" onClick={()=>step(1)}><ChevronRight/></button>
              </div>}
            </div>
            <div className="caseTitle">
              <div><small>{item.tag}</small><h2>{item.title}</h2></div>
              <Stack title={item.title}/>
            </div>
            <Shots project={item} initial={item===projects[0]?firstScreen:0} />
            <div className="caseBody">
              <div>
                <h3>Problem</h3>
                <p>{study(item.title).problem}</p>
                <h3>Solution</h3>
                <p>{item.description}</p>
                <h3>Development challenge</h3>
                <p>{study(item.title).challenge}</p>
                <h3>Design decision</h3>
                <p>{notes.decision}</p>
                <h3>Takeaway</h3>
                <p>{notes.lesson}</p>
              </div>
              <div>
                <h3>Who it’s for</h3>
                <p>{notes.audience}</p>
                <h3>My contribution</h3>
                <p>{notes.role}</p>
                <h3>Features</h3>
                <ul>
                  {study(item.title).features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>

              </div>
            </div>
            {related && <div className="moreWork"><small>Related project</small>
              <button onClick={()=>select(related)}>{related.title} <ArrowUpRight size={16}/></button>
            </div>}
            <div className="actions">
              {item.url && (
                <a
                  className="primary"
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open live project <ArrowUpRight />
                </a>
              )}
              {study(item.title).repo && (
                <a href={study(item.title).repo}>GitHub</a>
              )}
              <button
                aria-pressed={saved.includes(item.title)}
                onClick={() => favorite(item.title)}
              >
                <Heart />
                {saved.includes(item.title) ? "Saved" : "Save"}
              </button>
              <button onClick={() => share(item)}>
                <Link2 />
                Copy link
              </button>
              <span role="status">{copy}</span>
            </div>

          </div>
        </Modal>
      )}
    </section>
  );
}
function Shots({ project, initial }: { project: Project; initial:number }) {
  const [index, pick] = useState(initial),
    [full, zoom] = useState(false);
  const shots =
    project === projects[0]
      ? [
          ["/retail.webp", "Dashboard"],
          ["/shop.webp", "Mobile storefront"],
          ["/orders.webp", "Orders"],
        ]
      : [[project.image, project.title]];
  const [url, label] = shots[index];
  return (
    <div className="shots">
      <button
        className={full ? "enlarged" : ""}
        aria-pressed={full}
        aria-label={full ? "Restore preview" : "Enlarge preview"}
        onClick={() => zoom(!full)}
      >
        <img alt={label + " preview"} src={url} />
        <Maximize2 />
      </button>
      {shots.length > 1 && (
        <div className="actions">
          {shots.map(([, name], i) => (
            <button
              key={name}
              aria-pressed={index === i}
              onClick={() => {
                pick(i);
                zoom(false);
              }}
            >
              {name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
const skills = [
  [
    Code2,
    "Frontend",
    "React, HTML and CSS",
    "I use reusable components for interfaces like the BizFlow order queue.",
  ],
  [
    Server,
    "Backend",
    "Node.js and Next.js",
    "I handle order updates and check staff permissions on the server.",
  ],
  [
    Braces,
    "Languages",
    "TypeScript, JavaScript, C++ and Ruby",
    "TypeScript models order states. C++ connects sensors to motor controls.",
  ],
  [
    Database,
    "Databases",
    "SQLite and PostgreSQL",
    "I keep transactions linked to the correct shop or account.",
  ],
  [
    Wrench,
    "Tools",
    "GitHub, Vite and Vercel",
    "I review changes in Git, build locally and deploy through Vercel.",
  ],
  [
    PenTool,
    "UI and UX",
    "Interaction design and accessibility",
    "I test touch controls, keyboard navigation and responsive layouts.",
  ],
  [
    Cpu,
    "Hardware and IoT",
    "Arduino, LM35 and Bluetooth",
    "I use sensor readings to adjust a fan as the room warms up.",
  ],
] as const;
export function About() {
  return (
    <>
      <section id="about" className="split">
        <h2>About me</h2>
        <div>
          <p className="lead">
            I’m Jhon Guiller Entero Barenio, a Full Stack Developer with a BS in
            Computer Science.
          </p>
          <p>
            I like working on the details that make a product feel natural, like
            keeping music playing while someone searches for their next track.
            I’m looking for a web development role where I can build responsive
            interfaces and learn from the people using them.
          </p>
          {resume && (
            <a className="action" href={resume} download>
              Download résumé
            </a>
          )}
        </div>
      </section>
      <section id="experience" className="split">
        <h2>Experience</h2>
        <div>
          <h3>Independent projects</h3>
          <p>
            My work spans retail software, multiplayer games and electronics. I
            built a storefront and point of sale for BizFlow, a private match
            flow for Chessroom and a temperature-controlled fan with Arduino.
          </p>
          <h3 id="skills">Skills and tools</h3>
          {skills.map(([Icon, name, tools, detail]) => (
            <details key={name}>
              <summary>
                <Icon />
                {name}
              </summary>
              <p>
                <b>{tools}</b> — {detail}
              </p>
            </details>
          ))}
          <h3 id="certificates">Certificates</h3>
          <div className="certs">
            {certificates.map((c) =>
              c.file ? (
                <a key={c.title} href={c.file}>
                  {c.title}
                </a>
              ) : (
                <span key={c.title}><BadgeCheck size={16}/> {c.title}</span>
              ),
            )}
          </div>
        </div>
      </section>
    </>
  );
}




