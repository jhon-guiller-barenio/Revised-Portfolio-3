import { projectNotes } from "./content";
const details: Record<string, [string, string, string, string?]> = {
  BizFlow: [
    "A shop needs to sell at the counter and online without splitting its inventory.",
    "Keeping stock and staff access separate across businesses while both sales channels draw on the same inventory.",
    "Next.js · TypeScript · SQLite · Vercel",
  ],
  "Elite Billiards Pro": [
    "New players need to see how aim and power affect a shot.",
    "Balancing helpful trajectory guides with the precision experienced players expect.",
    "React · Three.js · TypeScript",
    "Billiards-updated",
  ],
  "Tongits Club": [
    "Keeping track of valid combinations can interrupt a turn.",
    "Making it clear which cards a player can combine and which card will be discarded.",
    "JavaScript · Node.js",
    "TongitsGame",
  ],
  Chessroom: [
    "Friends need a quick way to play a timed match remotely.",
    "Keeping the board, game clock and move history in agreement after a turn.",
    "chess.js · Vite · JavaScript",
    "Chess-Game-pt-2",
  ],
  BlueLedger: [
    "A single balance hides where money is coming from and going.",
    "Preserving account and category context when transactions are exported.",
    "Node.js · PostgreSQL · Vercel",
    "blueledger-application",
  ],
  "VERSA Learning": [
    "Learners need a practical way to move from reading rules to everyday use.",
    "Keeping grammar explanations close to the exercises that use them.",
    "HTML · CSS · JavaScript",
    "VERSA-Learning",
  ],
  "Café Noir": [
    "A menu and a staff workspace serve different audiences.",
    "Keeping administrative tasks out of the browsing experience.",
    "HTML · CSS · JavaScript",
    "CafeNoir",
  ],
  SakuraSound: [
    "Finding the next song can interrupt the one already playing.",
    "Keeping playback independent of changes to search results.",
    "HTML · CSS · JavaScript",
    "AnimeOstFinder",
  ],
  "Invoker Lab": [
    "Learning a sequence of spells takes repeated practice.",
    "Showing the result of rapid keyboard input without interrupting the next attempt.",
    "JavaScript",
  ],
  "Arduino Smart Fan": [
    "A fixed fan speed cannot respond to a changing room temperature.",
    "Coordinating sensor readings, motor control and Bluetooth input.",
    "Arduino · LM35 · Bluetooth",
    "IOT-Based-Temperature-Controlled-SmartFan-Arduino-System",
  ],
};
export function study(name: string) {
  const [problem, challenge, tech, repo] = details[name];
  const features =
    name === "BizFlow"
      ? [
          "Multi-business administration",
          "Point of sale and shared inventory",
          "Customer storefronts",
          "Payment verification and QR payments",
          "Opt-in live delivery tracking",
        ]
      : projectNotes[name].features;
  return {
    problem,
    challenge,
    tech,
    features,
    repo: repo ? "https://github.com/jhon-guiller-barenio/" + repo : "",
  };
}
