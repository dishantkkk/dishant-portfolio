import { yearsSince } from "./dates.ts";
// A fixed list of replies. Nothing typed here is ever executed, evaluated or sent anywhere.
export type Action = { type: "go"; href: string } | { type: "open"; url: string } | { type: "clear" } | { type: "close" };
export type Reply = { lines: string[]; action?: Action };
export type Ctx = { github: string; linkedin: string; youtube: string; instagram: string; resume: string; since: string };
type Cmd = { name: string; about: string; hidden?: boolean; run: (c: Ctx) => Reply };

const go = (href: string, ...lines: string[]): Reply => ({ lines, action: { type: "go", href } });
const open = (url: string, ...lines: string[]): Reply => ({ lines, action: { type: "open", url } });

export const commands: Cmd[] = [
  { name: "help", about: "What this thing can do", run: () => ({ lines: [...commands.filter((c) => !c.hidden).map((c) => `${c.name.padEnd(12)}${c.about}`), "", "A few more are undocumented. As is tradition."] }) },
  { name: "whoami", about: "The short version", run: (c) => ({ lines: ["Dishant Kushwaha. Backend engineer.", `Running in production since 2021. Uptime: ${yearsSince(c.since)}+ years, with weekends.`] }) },
  { name: "about", about: "The human behind the APIs", run: () => go("/#about", "Loading human…") },
  { name: "experience", about: "Where I've worked", run: () => go("/#experience", "Fetching professional history… starting from Hello World.") },
  { name: "projects", about: "Things I've built", run: () => go("/#projects", "Opening projects.") },
  { name: "playground", about: "Fight over a movie seat", run: () => go("/#playground", "One seat left. Good luck.") },
  { name: "duck", about: "Report a bug to Debug Singh", run: () => go("/#debug-singh", "Waking up Debug Singh…", "He says this had better be reproducible.") },
  { name: "skills", about: "The tech stack", run: () => go("/#skills", "Opening skills.") },
  { name: "blog", about: "Notes from the backend", run: () => go("/blog", "Opening notes.") },
  { name: "resume", about: "Open the resume", run: () => go("/resume", "Opening the formal version of me.") },
  { name: "contact", about: "Say hello", run: () => go("/#contact", "Opening contact.") },
  { name: "github", about: "Read the source", run: (c) => open(c.github, "Opening GitHub.") },
  { name: "linkedin", about: "The professional one", run: (c) => open(c.linkedin, "Opening LinkedIn.") },
  { name: "youtube", about: "Watch me explain things", run: (c) => open(c.youtube, "Opening YouTube.") },
  { name: "instagram", about: "The shorter videos", run: (c) => open(c.instagram, "Opening Instagram.") },
  { name: "status", about: "System check", run: () => ({ lines: ["system    operational", "location  Bengaluru", "learning  always", "bugs      under investigation"] }) },
  { name: "clear", about: "Clean slate", run: () => ({ lines: [], action: { type: "clear" } }) },
  { name: "exit", about: "Close this", run: () => ({ lines: [], action: { type: "close" } }) },
  { name: "coffee", about: "", hidden: true, run: () => ({ lines: ["418 I'm a teapot", "Chai is available, though."] }) },
  { name: "joke", about: "", hidden: true, run: () => ({ lines: ["There are two hard things in computer science:", "cache invalidation, naming things and off-by-one errors."] }) },
  { name: "sudo hire dishant", about: "", hidden: true, run: () => go("/#contact", "Permission granted.", "Opening contact options…") },
  { name: "git blame", about: "", hidden: true, run: () => ({ lines: ["Every line: Dishant.", "Let's focus on solutions."] }) },
  { name: "rm -rf /", about: "", hidden: true, run: () => ({ lines: ["Nice try. This is a portfolio."] }) },
  { name: "deploy", about: "", hidden: true, run: () => ({ lines: ["Deployment simulated.", "It's Friday somewhere, so that's as far as we go."] }) },
  { name: "ls", about: "", hidden: true, run: () => ({ lines: ["about  experience  projects  playground  duck  skills  blog  contact"] }) },
];

export function runCommand(input: string, ctx: Ctx): Reply {
  const q = input.trim().toLowerCase().replace(/\s+/g, " ");
  if (!q) return { lines: [] };
  const cmd = commands.find((c) => c.name === q);
  if (cmd) return cmd.run(ctx);
  if (q.startsWith("sudo")) return { lines: ["You're not in the sudoers file. This incident will be reported to nobody."] };
  return { lines: [`command not found: ${q.slice(0, 40)}`, "Try help."] };
}
