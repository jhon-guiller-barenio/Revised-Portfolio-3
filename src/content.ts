export const email = "jhonguillerbarenio@gmail.com";
export const social = [
  { label: "GitHub", href: "https://github.com/jhon-guiller-barenio" },
];
// Put optional files in public/. Use a leading slash, e.g. '/resume.pdf'.
export const resume: string = "";
export const certificates = [
  { title: "IT Support Specialist", file: "" },
  { title: "Cybercrime", file: "" },
  { title: "Graphics Design", file: "" },
];
export const projects = [
  {
    title: "BizFlow",
    type: "Web",
    image: "/retail.webp",
    tag: "Retail management & delivery",
    url: "https://bizflow-retail.vercel.app/",
    description:
      "I built BizFlow so independent shops can manage online orders and in-store sales together. Owners can list products or services, track stock and accept QR payments. During delivery, customers and riders can choose to share their live locations.",
  },
  {
    title: "Elite Billiards Pro",
    type: "Games",
    image: "/billiards.svg",
    tag: "Browser pool simulator",
    url: "",
    description:
      "A browser pool game with a computer opponent, local doubles and timed challenges. Drag across the felt to aim, set the power and release to shoot. Adjustable guides help players see where the cue ball will go after contact.",
  },
  {
    title: "Tongits Club",
    type: "Games",
    image: "/tongits.svg",
    tag: "Filipino card game",
    url: "https://tongitsgame1.vercel.app/",
    description:
      "A browser version of Tongits, a Filipino card game. Players draw and discard cards, looking for sets of the same rank or runs in the same suit. A dedicated meld area gives players a place to lay down those combinations.",
  },
  {
    title: "Chessroom",
    type: "Games",
    image: "/chess.webp",
    tag: "Multiplayer chess",
    url: "https://chessroom-source.vercel.app/",
    description:
      "Two friends can start a chess match by choosing a time limit and sharing a private room link. The board sits beside the match status and move history, so players can check the last move without leaving the game.",
  },
  {
    title: "BlueLedger",
    type: "Web",
    image: "/blueledger.svg",
    tag: "Personal finance dashboard",
    url: "https://blueledger-application.vercel.app/",
    description:
      "A personal finance dashboard for tracking income and expenses in Philippine pesos. Users can assign each transaction to an account and category, add a note for context, and export their records for review.",
  },
  {
    title: "VERSA Learning",
    type: "Web",
    image: "/versa.webp",
    tag: "English learning platform",
    url: "https://versa-learning.vercel.app/",
    description:
      "Learners move from short English lessons to guided practice. The dashboard keeps everyday phrases, grammar and exercises together so a learner can pick up where they left off.",
  },
  {
    title: "Café Noir",
    type: "Web",
    image: "/cafe.webp",
    tag: "Storefront & dashboard",
    url: "https://cafe-noir-xi.vercel.app/",
    description:
      "Two sides of a café website. Visitors explore the drinks through a visual storefront, while staff use a separate dashboard to manage the site.",
  },
  {
    title: "SakuraSound",
    type: "Web",
    image: "/sakura.webp",
    tag: "Music discovery",
    url: "https://sakurasound.vercel.app/",
    description:
      "Search for anime opening and ending themes by their music and artwork. A persistent player keeps the current song playing as you browse for the next one.",
  },
  {
    title: "Invoker Lab",
    type: "Games",
    image: "/lab.svg",
    tag: "Keyboard practice game",
    url: "https://jhon-guiller-barenio-portfiolio-v2.vercel.app/projects/invoker-lab/",
    description:
      "A browser playground for practicing spell combinations. Use keyboard inputs to build a sequence and try it against a training dummy.",
  },
  {
    title: "Arduino Smart Fan",
    type: "Hardware",
    image: "/fan.svg",
    tag: "Temperature control prototype",
    url: "",
    description:
      "An LM35 sensor reads the room temperature. An Arduino uses that reading to adjust the motor through a driver. The prototype combines an LCD readout with Bluetooth controls.",
  },
];
export const tracks = [
  { name: "Afterglow Drive", genre: "Arcade", src: "/afterglow.mp3" },
  { name: "Midnight Walk", genre: "Lo-fi", src: "/midnight.mp3" },
  { name: "Still Water", genre: "Ambient", src: "/still.mp3" },
  { name: "After Hours", genre: "Synthwave", src: "/pulse.mp3" },
];

export const projectNotes: Record<
  string,
  { features: string[]; tech?: string; repo?: string }
> = {
  BizFlow: {
    features: [
      "Online storefronts",
      "Point of sale and inventory",
      "Opt-in GPS tracking",
    ],
    tech: "Next.js · TypeScript · SQLite · Vercel",
  },
  "Elite Billiards Pro": {
    features: ["8-ball and 9-ball", "Local doubles", "Custom cues"],
    tech: "React · TypeScript · Three.js",
    repo: "https://github.com/jhon-guiller-barenio/Billiards-updated",
  },
  "VERSA Learning": {
    features: ["English lessons", "Everyday phrases", "Guided practice"],
  },
  "Tongits Club": {
    features: ["Draw and discard", "Sets and runs", "Meld area"],
  },
  Chessroom: {
    features: [
      "Private invitation links",
      "Adjustable game clock",
      "Move history",
    ],
  },
  BlueLedger: {
    features: [
      "Income and expense tracking",
      "Account and category selection",
      "Data export",
    ],
  },
  "Café Noir": { features: ["Drinks storefront", "Separate admin dashboard"] },
  SakuraSound: {
    features: ["Music search", "Cover artwork", "Continuous playback"],
  },
  "Invoker Lab": {
    features: ["Keyboard combinations", "Training dummy"],
    tech: "JavaScript",
  },
  "Arduino Smart Fan": {
    features: ["Temperature sensing", "Automatic speed control", "LCD readout"],
    tech: "Arduino · LM35 · Bluetooth",
  },
};

