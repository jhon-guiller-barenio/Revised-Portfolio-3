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
import { projects, social } from "./content";
import { Player } from "./Player";
import {Desktop} from "./Desktop";
import Arcade from "./Arcade";
import Contact from "./Contact";
import { Projects, About, Modal, slug } from "./Gallery";
import "@fontsource-variable/space-grotesk";
import "./site.css";
import "./arcade.css";

const sections = ["Home", "Work", "About", "Experience", "Contact"];
function Header() {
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
      ?.setAttribute("content", theme === "dark" ? "#191917" : "#faf9f5");
    try {
      localStorage.setItem("theme", theme);
    } catch {}
  }, [theme]);
  useEffect(() => {
    const scroll = () =>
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
    addEventListener("scroll", scroll);
    addEventListener("keydown", keys);
    return () => {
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
      <div className="wrap top">
        <a
          className="logo"
          href="#home"
          aria-label="JGB home"
          onClick={() => set(false)}
        >
          <svg aria-hidden="true" width="29" height="29" viewBox="0 0 32 32" stroke="#f56327" strokeWidth="4.5"><path d="M16 0v32M0 16h32M5 5l22 22M5 27L27 5"/></svg>JGB
        </a>
        <button
          className="menu"
          ref={toggle}
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? "opened" : ""}>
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
          <Player />
          <a href="#contact" className="talk" onClick={() => set(false)}>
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
  return (
    <>
      <a className="skip" href="#work">
        Skip to work
      </a>
      <Header />
      <main className="wrap" id="home">
        <section className="hero">
          <div className="intro">
            <div className="available">Available for opportunities</div>
            <h1>Jhon Guiller <span className="surname">Barenio<svg aria-hidden="true" viewBox="0 0 160 12" fill="none">
              <path d="M2 10Q67 -1 157 5Q111 4 90 10" stroke="#f56327" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg></span><span>.</span></h1>
            <p className="role">Web developer &amp; Computer Science graduate</p>
            <p>I build tools for small businesses and games you can play with friends, right in your browser.</p>
            <div className="buttons">
              <a className="primary" href="#work">View projects <ArrowDownRight /></a>
              <a href={social[0].href}><Github size={17} /> GitHub</a>
            </div>
          </div>
          <div className="machine"><Desktop/><Arcade /></div>
        </section>
        <Projects />
        <About />
        <Contact />
      </main>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);


