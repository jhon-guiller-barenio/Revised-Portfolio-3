// A small illustrated computer, built from three oblique planes.
export function Desktop() {
  return <svg className="desktop"
    onPointerMove={event => {
      if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const svg = event.currentTarget;
      const {left,top,width,height} = svg.getBoundingClientRect();
      const x = ((event.clientX-left)/width - .45)*18;
      const y = ((event.clientY-top)/height - .4)*12;
      svg.style.setProperty("--look", `translate(${x}px,${y}px)`);
    }}
    onPointerLeave={event => event.currentTarget.style.removeProperty("--look")} viewBox="-67 0 540 338" aria-hidden="true" fill="#fffaf0" stroke="#201f1c" strokeWidth="2.7" strokeLinejoin="round" strokeLinecap="round">
    <defs>
      <pattern id="dots" patternUnits="userSpaceOnUse" width="4" height="4"><circle cx="2" cy="2" r=".85" stroke="none" fill="#211f19"/></pattern>
      <path id="spark" d="M0 -17Q1 -1 13 0Q1 1 0 17Q-1 1 -13 0Q-1 -1 0 -17Z"/>
    </defs>
    <path fill="url(#dots)" stroke="none" d="M32 283L216 185 451 228 259 324Z"/>
    <g fill="none" stroke="currentColor">
      <path d="M157 190C42 157 51 232 95 228S74 198 59 231S93 271 125 271M331 193C429 171 436 245 373 239S350 210 378 222S381 258 352 267"/>
      <use href="#spark" x="74" y="130"/><use href="#spark" x="397" y="144"/>
      <path d="M111 43l-14 -15m8 30-23 -6m45 -17-5 -19"/>
    </g>
    <use href="#spark" x="386" y="64" fill="#ff612d" stroke="currentColor"/>
    <g className="plant" transform="translate(-57 78)">
      <ellipse cx="63" cy="157" rx="61" ry="12" stroke="none" fill="url(#dots)"/>
      <path d="M54 95Q55 40 27 23M56 91Q60 46 99 29M55 95L54 9" strokeWidth="4" fill="none"/>
      <path d="M53 53Q26 19 58 -3Q79 21 53 53" fill="#73a378"/>
      <path d="M50 68Q4 57 8 20Q50 23 50 68M60 66Q60 21 110 18Q105 57 60 66" fill="#99bc85"/>
      <path d="M55 99Q5 96 0 63Q45 54 55 99M58 90Q73 48 116 64Q102 91 58 90" fill="#407f60"/>
      <path d="M54 44L57 15M42 57L21 34M68 57L92 34M49 94L15 72M65 86L99 70" strokeWidth="2" fill="none"/>
      <path d="M20 104l10 46q25 12 51 0l9 -46" fill="#ff8657"/>
      <path d="M68 109l-4 45 17 -4 9 -46" fill="url(#dots)" stroke="none"/>
      <rect x="13" y="91" width="83" height="19" rx="6" fill="#ffb186"/>
      <path d="M40 120l3 22" stroke="#fff6df" strokeWidth="5"/>
    </g>
    <path d="M123 213v22l164 22 62 -30v-27Z" fill="#23211e"/>
    <path d="M115 55Q115 49 124 46L187 20Q191 18 202 19L357 38Q367 39 367 50V208Q367 215 358 218L296 247Z"/>
    <path d="M297 72L366 42V208Q366 215 358 218L296 247Z" fill="#d4ccba"/>
    <path d="M305 88L366 54V208Q366 215 358 218L296 247Z" fill="url(#dots)" stroke="none"/>
    <g transform="matrix(1 -.45 0 1 314 81)" fill="#242422" stroke="none">
      {Array.from({length:8},(_,i)=><rect key={i} x={i*6} width="3" height="34" rx="1"/>)}
      <path d="M0 71H52V74H0Z"/>
    </g>
    <g transform="matrix(1 .125 0 1 114 46)">
      <rect width="190" height="180" rx="11"/>
      <rect x="13" y="12" width="164" height="121" rx="14" fill="#c1b9a7"/>
      <path d="M19 128L32 113H160L173 129" strokeWidth="1.5"/>
      <rect x="23" y="21" width="144" height="102" rx="18" fill="#20211f"/>
      <path d="M47 25H132L80 118H42Q28 118 28 99V48Q28 25 47 25" fill="#fff" opacity=".045" stroke="none"/>
      <path d="M33 50Q32 31 49 31H65" fill="none" stroke="#545552" strokeWidth="4"/>
      <g className="face" fill="#ff7136" stroke="none">
        <path className="eyes" d="M71 49h10v20H71zM108 49h10v20h-10z"/>
        <path d="M61 80h9v8h9v7h32v-7h9v-8h9v10h-9v8h-9v6H79v-6h-9v-8h-9z"/>
      </g>
      <g className="raceScreen" stroke="none">
        <circle cx="95" cy="68" r="25" fill="#ff7136"/>
        <path d="M69 59h52m-52 7h52m-52 7h52" stroke="#20211f" strokeWidth="3"/>
        <path d="M26 77l22 -19 21 17 13 -10 13 11 18 -9 8 4 21 -14 23 19v21H26Z" fill="#20211f"/>
        <path d="M28 79H162M85 79l-44 36m64 -36 44 36" stroke="#ff7136" strokeWidth="3"/>
        <path d="M95 83v3m0 5v5m0 8v10" stroke="#fffaf0" strokeWidth="3" className="road"/>
        <path d="M46 42h5v5h-5zM129 34h4v4h-4zM147 47h3v3h-3z" fill="#fffaf0"/>
      </g>
      <rect className="screenTarget" x="23" y="21" width="144" height="102" rx="18" fill="transparent" stroke="none"/>
      <rect className="powerLight" x="18" y="145" width="21" height="21" rx="4" fill="#ff612d"/>
      <path d="M23 155l4 -4m-4 4 4 4m7 -8 -4 8" strokeWidth="1.7"/>
      <rect x="94" y="147" width="77" height="6" rx="3" fill="#292924"/>
      <path d="M155 163h13"/><path className="sleep" d="M73 60h16L73 78h16m15 -33h19l-19 21h19" fill="none" stroke="#ffc59c" strokeWidth="5"/>
    </g>
    <g transform="matrix(1 .14 -.98 .52 112 239)">
      <path d="M0 66l15 15h188l-15 -15zM188 66V0l15 15v66Z" fill="#bdb5a6"/>
      <rect width="188" height="66" rx="4"/>
      {Array.from({length:4},(_,row)=>Array.from({length:12},(_,i)=>row===3&&i>2&&i<9?null:
        <rect key={row*12+i} x={8+i*14.5} y={6+row*14} width={row===3&&i===2?98:12} height="11" rx="1.8" strokeWidth="1.7" fill={i===11&&row===2?'#ff612d':'#ede8dc'}/>))}
    </g>
    <path d="M324 303Q309 301 315 288L345 264Q352 259 368 264Q381 268 377 280L350 302Q346 307 324 303Z" fill="#c2bbaa"/>
    <path d="M316 288L345 264Q353 257 369 263Q382 267 372 275L348 295Q341 301 316 288Z"/>
    <path d="M337 271L364 281M351 275l12 -10" strokeWidth="1.7"/>
  </svg>
}



