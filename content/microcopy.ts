// The jokes live here, in one place, where they can be supervised.
export const heroHints = {
  idle: "The button on the trace is real. The microservices are simulated.",
  work: "Yes, some of it actually works.",
  resume: "The professionally formatted version of my life.",
  connect: "No authentication required.",
};
export const outside = [
  { name: "Boxing", line: "Debugging, but with gloves." },
  { name: "Making videos", line: "Explaining in five minutes what took me five days to understand." },
  { name: "Fitness", line: "Horizontal scaling is easy. I'm trying for vertical." },
  { name: "Travelling", line: "The only time I'm happy about a redirect." },
];
// Debug Singh, the duck. Rubber duck debugging, but he wears a hat and has opinions.
export type Pose = "pointing" | "sleeping" | "shocked" | "laughing";
export type DuckLine = { pose: Pose; line: string };
export const duckOnTrace = {
  idle: { pose: "pointing", line: "Click the button. Then break the database. I need the work." },
  working: { pose: "pointing", line: "Following the request…" },
  fine: { pose: "sleeping", line: "No bugs. Wake me up when something breaks." },
  cached: { pose: "sleeping", line: "Served from cache. Postgres and I are both asleep." },
  down: { pose: "shocked", line: "Postgres is down! Who touched it?" },
  breaker: { pose: "pointing", line: "Breaker is open. Leave Postgres alone, it’s having a day." },
  silly: { pose: "laughing", line: "That’s not a bug. That’s Monday." },
  spam: { pose: "laughing", line: "Clicking harder doesn’t make it faster." },
} satisfies Record<string, DuckLine>;
export const interrogation: (DuckLine & { next: string })[] = [
  { pose: "pointing", line: "So. What did you expect to happen?", next: "It should have worked" },
  { pose: "shocked", line: "And what happened instead?", next: "It did not work" },
  { pose: "pointing", line: "What changed since it last worked?", next: "Nothing!" },
  { pose: "laughing", line: "Nothing. Of course. And what does git diff say?", next: "…one small thing" },
  { pose: "pointing", line: "Did you read the whole error, or only the first line?", next: "Reading it now" },
  { pose: "sleeping", line: "You found it, didn’t you? Case closed. I’ll take the credit.", next: "I have another bug" },
];
export const rateLimited = "Easy there. Rate limiting exists for a reason.";
export const bugLines = ["Bug fixed. Two new bugs discovered.", "Fixed both. Now there are four.", "Closing as \"works as intended\"."];
export const devMode = { on: "Developer mode on. You've unlocked section routes and absolutely nothing else.", off: "Developer mode off. Back to pretending it's magic." };
export const consoleNote = `Hello, fellow developer.

Looking at the source? Good. I would have done the same.
It's all here: https://github.com/dishantkkk/dishant-portfolio

If you find a bug, you're hired as QA. (Kidding. But do say hello.)

Tip: click the logo five times.`;
