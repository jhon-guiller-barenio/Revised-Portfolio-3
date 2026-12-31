import { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  ArrowDownRight,

  Sun,
  Moon,
  Menu,
  X,
  Github,
  Command,
  Search,
} from "lucide-react";
import { Analytics } from "@vercel/analytics/react";
import { projects, social } from "./content";
import { Player } from "./Player";

import Arcade from "./Arcade";
import Contact from "./Contact";
import { Projects, About, Modal, slug } from "./Gallery";
import "@fontsource-variable/space-grotesk";
import "./site.css";
import "./arcade.css";
import "./edition.css";

const sections = ["Home", "Work", "About", "Experience", "Contact"];
function Header({slot}:{slot:HTMLDivElement|null}) {
  const [theme, change] = useState(() => {
    try {
      return localStorage.getItem("theme") === "dark" ? "dark" : "light";
    } catch {
      return "light";
    }
  });
  const [active, select] = useState("Home"),
    [open, set] = useState(false),
    [palette, show] = useState(false),
    [query, type] = useState("");
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector("meta[name=theme-color]")
      ?.setAttribute("content", theme === "dark" ? "#101011" : "#f8f7f4");
    try {
      localStorage.setItem("theme", theme);
    } catch {}
  }, [theme]);
  useEffect(() => {
    const scroll = () => {
      const distance = document.documentElement.scrollHeight-innerHeight;
      document.documentElement.style.setProperty("--read",String(distance>0?Math.max(0,Math.min(1,scrollY/distance)):0));
      select(
        scrollY + innerHeight >= document.documentElement.scrollHeight - 5
          ? "Contact"
          : sections
              .filter(
                (x) =>
                  document
                    .getElementById(x.toLowerCase())!
                    .getBoundingClientRect().top <= 135,
              )
              .pop() || "Home",
      );
    };
    function outside(e:Event) {
      if (open && !(e.target as Element).closest("#sections,.menu")) set(false)
    }
    document.addEventListener("pointerdown",outside)
    document.addEventListener("focusin",outside)
    function keys(e: KeyboardEvent) {
      if (e.key === "Escape" && open) {
        set(false);
        toggle.current?.focus();
      }
      if (
        (e.ctrlKey || e.metaKey) &&
        e.key.toLowerCase() === "k" &&
        !document.querySelector("dialog[open]")
      ) {
        e.preventDefault();
        type("");
        show(true);
        set(false);
      }
    }
    scroll();
    addEventListener("scroll", scroll, {passive:true});
    const size = new ResizeObserver(scroll); size.observe(document.body);
    addEventListener("keydown", keys);
    return () => {
      document.removeEventListener("pointerdown",outside)
      document.removeEventListener("focusin",outside)
      size.disconnect();
      removeEventListener("scroll", scroll);
      removeEventListener("keydown", keys);
    };
  }, [open]);
  const matches = [
    ...sections.map((name) => [name, "#" + name.toLowerCase()]),
    ...projects.map((p) => [p.title, "?project=" + slug(p) + "#work"]),
  ].filter(([name]) => name.toLowerCase().includes(query.toLowerCase()));
  return (
    <header>
      <div className="readLine" aria-hidden="true"/>
      <div className="wrap top">
        <a
          className="logo"
          href="#home"
          aria-label="Jhon Guiller Barenio home"
          onClick={() => set(false)}
        >
          <img src="/j-monogram.svg" width="36" height="36" alt="" />
          <span>Jhon Guiller</span>
        </a>
        <button
          className="menu"
          ref={toggle}
          aria-label="Toggle navigation"
          aria-controls="sections" aria-expanded={open}
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav aria-label="Main" id="sections" className={open ? "opened" : ""}>
          {sections.map((s) => (
            <a
              key={s}
              aria-current={active === s ? "location" : undefined}
              onClick={() => set(false)}
              href={"#" + s.toLowerCase()}
            >
              {s}
            </a>
          ))}
        </nav>
        <div className="tools">
          <button
            className="cmd"
            aria-label="Quick navigation"
            aria-keyshortcuts="Control+k Meta+k"
            onClick={() => {
              type("");
              show(true);
            }}
          >
            <Command size={15} /> K
          </button>
          <button
            aria-label={
              "Use " + (theme === "dark" ? "light" : "dark") + " theme"
            }
            onClick={() => change(theme === "dark" ? "light" : "dark")}
          >
            {theme === "dark" ? <Sun /> : <Moon />}
          </button>
          <Player slot={slot} />
          <a href="#contact" className="talk" aria-current={active === "Contact" ? "location" : undefined} onClick={() => set(false)}>
            Let’s talk <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
      {palette && (
        <Modal label="Quick navigation" close={() => show(false)}>
          <div className="palette">
            <label>
              <Search />
              <input
                autoFocus
                type="search"
                placeholder="Find a page or project"
                aria-label="Find a page or project"
                value={query}
                onChange={(e) => type(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    e.preventDefault();
                    show(false);
                    return;
                  }
                  if (e.key === "Enter") {
                    e.preventDefault();
                    e.currentTarget
                      .closest(".palette")
                      ?.querySelector("a")
                      ?.click();
                  }
                }}
              />
            </label>
            {matches.map(([title, href]) => (
              <a key={href} href={href} onClick={() => show(false)}>
                {title}
                <ArrowUpRight />
              </a>
            ))}
            {!matches.length && <p>No results</p>}
          </div>
        </Modal>
      )}
    </header>
  );
}
function App() {
  const [slot,setSlot]=useState<HTMLDivElement|null>(null)
  return (
    <>
      <a className="skip" href="#work">
        Skip to work
      </a>
      <Header slot={slot} />
      <main className="wrap" id="home">
        <section className="hero">
          <div className="intro">
            <div className="available">Available for opportunities</div>
            <h1>Jhon Guiller <span className="surname">Barenio<svg aria-hidden="true" viewBox="0 0 160 12" fill="none">
              <path d="M2 10Q67 -1 157 5Q111 4 90 10" stroke="#f56327" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg></span><span>.</span></h1>
            <p className="role">Full Stack Developer</p>
            <p>I design interfaces and build the APIs and databases behind them. I built BizFlow so shop owners can manage online orders, in-store sales, and inventory in one place.</p>
            <div className="buttons">
              <a className="primary" href="#work">View projects <ArrowDownRight /></a>
              <a href="#contact">Get in touch <ArrowUpRight/></a>
              <a aria-label="GitHub" className="gitLink" href={social[0].href}><Github size={17} /> GitHub</a>
            </div>
          </div>
          <div className="machine"><Arcade slot={setSlot} /></div>
        </section>
        <Projects />
        <About />
        <Contact />
      </main>
      <Analytics />
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);





