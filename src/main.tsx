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
      return localStorage.getItem("theme") === "light" ? "light" : "dark";
    } catch {
      return "dark";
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
      ?.setAttribute("content", theme === "dark" ? "#09090b" : "#f8f8f6");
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
          JGB<span>.</span>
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
function FormStudy() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let dispose: (() => void) | undefined,
      alive = true;
    const canvas = ref.current!;
    function activate() {
      if (
        !matchMedia("(prefers-reduced-motion: reduce)").matches &&
        window.WebGL2RenderingContext
      )
        import("./sculpture")
          .then(({ mount }) => {
            if (alive) dispose = mount(canvas);
          })
          .catch(() => {});
    }
    canvas.parentElement!.addEventListener("pointermove", activate, {
      once: true,
    });
    return () => {
      canvas.parentElement?.removeEventListener("pointermove", activate);
      alive = false;
      dispose?.();
    };
  }, []);
  return (
    <div className="formStudy" aria-hidden="true">
      <div className="mesh">
        <canvas ref={ref} />
        <img
          width="1260"
          height="1020"
          fetchPriority="high"
          src="/knot.webp"
          alt=""
        />
      </div>
      <span>FIG. 01 &nbsp; / &nbsp; TORUS KNOT</span>
      <i />
      <i />
      <i />
      <i />
    </div>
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
            <h1>
              Jhon Guiller
              <br />
              Barenio<span>.</span>
            </h1>
            <p className="role">
              Web Developer &amp; Computer Science Graduate
            </p>
            <p>
              I build web apps and games, from tools for running a shop to chess
              rooms you can share with a friend.
            </p>
            <div className="buttons">
              <a className="primary" href="#work">
                Explore my work <ArrowDownRight />
              </a>
              <a href="#contact">
                Get in touch <ArrowUpRight />
              </a>
            </div>
            <div className="extras">
              <a href={social[0].href}>
                <Github size={17} /> GitHub
              </a>
              <Arcade />
            </div>
          </div>
          <FormStudy />
        </section>
        <Projects />
        <About />
        <Contact />
      </main>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
