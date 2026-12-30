import {createPortal} from "react-dom";
import { useState, useRef, useEffect, type PointerEvent } from "react";
import {
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Volume2,
  VolumeX,
  ListMusic,
  X,
  AudioLines,
  Shuffle,
  Repeat,
  FileAudio,
  GripHorizontal,
  Minus,
} from "lucide-react";
import { tracks } from "./content";
import { audioEnergy } from "./signal";
type Song = (typeof tracks)[number] & {artist?:string};
function preference(key:string) {
  try {return localStorage.getItem("jgb-"+key)==="true"} catch {return false}
}
function time(n: number) {
  return Math.floor(n / 60) + ":" + String(Math.floor(n % 60)).padStart(2, "0");
}
function energy(value: number) {
  audioEnergy.level = value;
  document.documentElement.style.setProperty("--beat", String(value));
}
export function Player({slot}:{slot:HTMLDivElement|null}) {
  const audio = useRef<HTMLAudioElement>(null),
    wave = useRef<HTMLCanvasElement>(null),
    panel = useRef<HTMLDivElement>(null),
    windowEl = useRef<HTMLDivElement>(null),
    files = useRef<HTMLInputElement>(null);
  const graph = useRef<{
    c: AudioContext;
    a: AnalyserNode;
    g: GainNode;
  } | null>(null);
  const urls = useRef<string[]>([]),
    timer = useRef(0),
    last = useRef<number[]>([]);
  const [mode, show] = useState<"closed" | "small" | "full">("closed"),
    [list, expand] = useState(false);
  const [songs, update] = useState<Song[]>(tracks),
    [index, set] = useState(0),
    [playing, play] = useState(false),
    [muted, mute] = useState(()=>preference("muted")),
    [error, warn] = useState("");
  const [random, shuffle] = useState(()=>preference("shuffle")),
    [repeat, loop] = useState(()=>preference("repeat")),
    [position, seek] = useState(0),
    [total, length] = useState(0);
  const [volume, level] = useState(() => {
    try {
      return Math.max(
        0,
        Math.min(1, Number(localStorage.getItem("jgb-volume") ?? 0.45)),
      );
    } catch {
      return 0.45;
    }
  });
  useEffect(()=>{
    try {
      for (const [name,value] of Object.entries({shuffle:random,repeat,muted}))
        localStorage.setItem("jgb-"+name,String(value))
    } catch {}
  },[random,repeat,muted])
  const full = mode === "full",
    current = songs[index];
  useEffect(() => {
    audio.current!.volume = volume;
    try {
      localStorage.setItem("jgb-volume", String(volume));
    } catch {}
  }, [volume]);
  useEffect(() => {
    const el = audio.current!;
    const objects = urls.current;
    function reset() {
      if (windowEl.current) windowEl.current.style.cssText = "";
    }
    function close(e: Event) {
      if (!panel.current?.contains(e.target as Node)) show("closed");
    }
    function key(e: KeyboardEvent) {
      if (e.key === "Escape" && windowEl.current) {
        show("closed");
        panel.current?.querySelector("button")?.focus();
      }
    }
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", key);
    window.addEventListener("resize", reset);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", key);
      window.removeEventListener("resize", reset);
      clearTimeout(timer.current);
      el.pause();
      graph.current?.c.close();
      objects.forEach((u) => URL.revokeObjectURL(u));
    };
  }, []);
  function fade(v: number, seconds: number) {
    const audioGraph = graph.current;
    if (!audioGraph) return;
    const { c, g } = audioGraph;
    g.gain.cancelScheduledValues(c.currentTime);
    g.gain.setValueAtTime(g.gain.value, c.currentTime);
    g.gain.linearRampToValueAtTime(v, c.currentTime + seconds);
  }
  function start(to = index) {
    const el = audio.current!;
    clearTimeout(timer.current);
    warn("");
    if (!graph.current && window.AudioContext) {
      try {
        const c = new AudioContext(),
          a = c.createAnalyser(),
          g = c.createGain();
        a.fftSize = 512;
        c.createMediaElementSource(el).connect(a);
        a.connect(g);
        g.connect(c.destination);
        graph.current = { c, a, g };
      } catch {
        graph.current = null;
      }
    }
    graph.current?.c.resume().catch(() => {});
    function begin() {
      if (to !== index) {
        set(to);
        seek(0);
        length(0);
        el.src = songs[to].src;
      } else if (el.ended) el.currentTime = 0;
      if (graph.current) {
        graph.current.g.gain.value = 0;
        fade(1, 0.35);
      }
      el.play().catch((e) => {
        if (e.name !== "AbortError")
          warn("This file can’t play. Choose a different track.");
      });
    }
    if (!el.paused && graph.current) {
      fade(0, 0.12);
      timer.current = window.setTimeout(begin, 135);
    } else begin();
  }
  function toggle() {
    const el = audio.current!;
    if (el.paused) {
      start();
      return;
    }
    clearTimeout(timer.current);
    fade(0, 0.15);
    timer.current = window.setTimeout(() => el.pause(), 160);
  }
  function next() {
    last.current.push(index);
    if (last.current.length > 75) last.current.shift();
    start(
      (index +
        1 +
        (random ? Math.floor(Math.random() * (songs.length - 1)) : 0)) %
        songs.length,
    );
  }
  function drag(e: PointerEvent<HTMLButtonElement>) {
    if (innerWidth <= 1030 || !windowEl.current) return;
    const box = windowEl.current,
      r = box.getBoundingClientRect(),
      dx = e.clientX - r.left,
      dy = e.clientY - r.top;
    const handle = e.currentTarget;
    handle.setPointerCapture(e.pointerId);
    handle.onpointermove = (p) => {

      box.style.right = "auto";
      box.style.left =
        Math.max(8, Math.min(innerWidth - r.width - 8, p.clientX - dx)) +
        "px";
      box.style.top =
        Math.max(8, Math.min(innerHeight - r.height - 8, p.clientY - dy)) +
        "px";
    };
    handle.onlostpointercapture = () => (handle.onpointermove = null);
  }
  useEffect(() => {
    if (windowEl.current) windowEl.current.style.cssText = "";
  }, [mode, list]);
  useEffect(() => {
    const ctx = wave.current?.getContext("2d"),
      a = graph.current?.a;
    if (
      !ctx || !a ||
      !playing ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const data = new Uint8Array(a.fftSize);
    let frame = 0,
      stamp = 0;
    function paint(t: number) {
      frame = requestAnimationFrame(paint);
      if (t - stamp < 40) return;
      stamp = t;
      a!.getByteTimeDomainData(data);
      let power = 0;
      ctx?.clearRect(0, 0, 300, 48);
      if (ctx)
        ctx.fillStyle = getComputedStyle(
          ctx.canvas,
        ).color;
      for (let i = 0; i < 75; i++) {
        const h = Math.abs(data[i * 6] - 128);
        power += h;
        ctx?.fillRect(i * 4, 23 - h * 0.43, 2, 2 + h * 0.86);
      }
      energy(Math.min(1, power / 1300));
    }
    frame = requestAnimationFrame(paint);
    return () => {
      cancelAnimationFrame(frame);
      energy(0);
    };
  }, [full, playing]);
  return (
    <div ref={panel} className="player">
      <button
        className="music"
        aria-label="Background music"
        aria-expanded={mode !== "closed"}
        onClick={() => show(mode === "closed" ? "full" : "closed")}
      >
        <AudioLines size={20} className={playing ? "pulse" : ""} />
        Music
      </button>
      {slot && createPortal(<div className="soundDeck">
        <button className="startAudio" aria-label={playing?"Pause music":"Play music"} onClick={toggle}>{playing?<Pause/>:<Play/>}</button>
        <label>Arcade music
         <select aria-label="Choose music" value={index} onChange={e=>{
           const i=Number(e.target.value)
           if(playing)start(i)
           else {
             clearTimeout(timer.current)
             set(i);warn("");seek(0);length(0);audio.current!.src=songs[i].src
           }
         }}>{songs.map((song,i)=><option key={song.src} value={i}>{song.name}</option>)}</select>
        </label>
        <button aria-label="Loop music" aria-pressed={repeat} onClick={()=>loop(!repeat)}><Repeat/></button>
        <button aria-label={muted?"Unmute music":"Mute music"} onClick={()=>mute(!muted)}>{muted?<VolumeX/>:<Volume2/>}</button>
        <input aria-label="Music volume" type="range" min="0" max="1" step=".01" value={volume}
          onChange={e=>{mute(false);level(+e.target.value)}}/>
        {error&&<p role="alert">{error}</p>}
      </div>,slot)}
      <audio
        ref={audio}
        src={tracks[0].src}
        muted={muted}
        preload="none"
        onTimeUpdate={(e) => seek(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) =>
          length(
            Number.isFinite(e.currentTarget.duration)
              ? e.currentTarget.duration
              : 0,
          )
        }
        onPlay={() => play(true)}
        onPause={() => play(false)}
        onEnded={() => (repeat ? start() : next())}
      />
      {mode !== "closed" && (
        <div
          ref={windowEl}
          className={"mixer " + (full ? "expanded" : "small")}
          data-lenis-prevent
        >
          <div className="line">
            <button
              aria-label="Drag player or activate to reset position"
              onPointerDown={drag}
              onClick={(e) => {
                if (!e.detail) windowEl.current!.style.cssText = "";
              }}
              className="grip"
            >
              <GripHorizontal />
            </button>
            <button
              aria-label={full ? "Minimize player" : "Expand player"}
              onClick={() => show(full ? "small" : "full")}
            >
              {full ? <Minus /> : <AudioLines />}
            </button>
            <button aria-label="Close player" onClick={() => show("closed")}>
              <X />
            </button>
          </div>
          <div className="now">
            <div
              className={"album " + (playing ? "spin" : "")}
              aria-hidden="true"
              style={
                { "--hue": (index % 3) * 77 + "deg" } as React.CSSProperties
              }
            />
            <div>
              <small>{current.artist || current.genre}</small>
              <h3 aria-live="polite" title={current.name}>
                {current.name}
              </h3>
            </div>
          </div>
          {full && (
            <>
              <div className="waveform">
              <canvas
                className={playing ? "" : "quiet"}
                ref={wave}
                width="300"
                height="48"
                aria-hidden="true"
              />
              {!playing && <span aria-hidden="true">{Array.from({length:58},(_,i)=><i key={i} style={{height:4+Math.round(28*Math.abs(Math.sin(i*.23)*Math.cos(i*.87)))}}/>)}</span>}
              </div>
              <input
                aria-label="Seek"
                type="range"
                min="0"
                max={total}
                value={Math.min(total, position)}
                step=".1"
                disabled={!total}
                onChange={(e) => {
                  audio.current!.currentTime = +e.target.value;
                  seek(+e.target.value);
                }}
              />
              <div className="line timing">
                <span>{time(position)}</span>
                <span>{time(total)}</span>
              </div>
            </>
          )}
          <div className="line transport">
            {full && (
              <button
                aria-label="Shuffle"
                aria-pressed={random}
                onClick={() => shuffle(!random)}
              >
                <Shuffle />
              </button>
            )}
            <button
              aria-label="Previous track"
              onClick={() =>
                start(
                  last.current.pop() ??
                    (index + songs.length - 1) % songs.length,
                )
              }
            >
              <SkipBack />
            </button>
            <button
              className="disc"
              aria-label={playing ? "Pause" : "Play"}
              onClick={toggle}
            >
              {playing ? <Pause /> : <Play />}
            </button>
            <button aria-label="Next track" onClick={next}>
              <SkipForward />
            </button>
            {full && (
              <button
                aria-label="Repeat current track"
                aria-pressed={repeat}
                onClick={() => loop(!repeat)}
              >
                <Repeat />
              </button>
            )}
          </div>
          {full && (
            <>
              <div className="line">
                <button
                  aria-label={muted ? "Unmute" : "Mute"}
                  onClick={() => mute(!muted)}
                >
                  {muted ? <VolumeX /> : <Volume2 />}
                </button>
                <input
                  type="range"
                  aria-label="Volume"
                  value={volume}
                  min="0"
                  max="1"
                  step=".01"
                  onChange={(e) => {
                    mute(false);
                    level(+e.target.value);
                  }}
                />
                <button
                  aria-expanded={list}
                  aria-label="Playlist"
                  onClick={() => expand(!list)}
                >
                  <ListMusic />
                </button>
                <button
                  aria-label="Add audio from device"
                  title="Add audio from device"
                  onClick={() => files.current?.click()}
                >
                  <FileAudio />
                </button>
              </div>
              <input
                ref={files}
                hidden
                type="file"
                multiple
                accept="audio/*"
                onChange={(e) => {
                  const more = Array.from(e.target.files || []).map((f) => {
                    const src = URL.createObjectURL(f);
                    urls.current.push(src);
                    const parts = f.name.replace(/\.[^.]+$/, "").split(" - ");
                    return { src, name: parts.length>1 ? parts.slice(1).join(" - "):f.name, artist:parts.length>1?parts[0]:undefined, genre: "On device" };
                  });
                  update([...songs, ...more]);
                  expand(true);
                  e.target.value = "";
                }}
              />
              {list && (
                <div className="songlist">
                  {songs.map((s, i) => (
                    <button
                      key={s.src}
                      className="line song"
                      aria-pressed={i === index}
                      onClick={() => start(i)}
                    >
                      <span>{s.name}</span>
                      <small>{s.genre}</small>
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
          {error && <p role="alert">{error}</p>}
        </div>
      )}
    </div>
  );
}


