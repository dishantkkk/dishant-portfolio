import fs from "node:fs";
import path from "node:path";
// To publish: add a .md file to content/posts with title, date, summary, category and tags at the top.
export type Post = { slug: string; title: string; date: string; summary: string; category: string; tags: string[]; minutes: number; body: string };
const dir = path.join(process.cwd(), "content/posts");

function read(file: string): Post {
  const raw = fs.readFileSync(path.join(dir, file), "utf8");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`${file}: missing front matter`);
  const meta = Object.fromEntries(m[1].split("\n").map((l) => { const i = l.indexOf(":"); return [l.slice(0, i).trim(), l.slice(i + 1).trim()]; }));
  for (const k of ["title", "date", "summary", "category", "tags"]) if (!meta[k]) throw new Error(`${file}: "${k}" is missing`);
  const body = m[2].trim();
  return { slug: file.replace(/\.md$/, ""), title: meta.title, date: meta.date, summary: meta.summary, category: meta.category, tags: meta.tags.split(",").map((t) => t.trim()), minutes: Math.max(1, Math.ceil(body.split(/\s+/).length / 200)), body };
}
export const posts: Post[] = fs.readdirSync(dir).filter((f) => f.endsWith(".md")).map(read).sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
export const headingId = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const headings = (body: string) => [...body.matchAll(/^## (.+)$/gm)].map((m) => ({ text: m[1], id: headingId(m[1]) }));
