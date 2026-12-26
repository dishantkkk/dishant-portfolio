import { highlight } from "@/lib/highlight";
import { headingId } from "@/lib/posts";
import CopyButton from "./CopyButton";
// Minimal markdown: ## headings, - lists, ``` code fences, `code`, **bold**, [links](url) and paragraphs.
const inline = (s: string) => s.split(/(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\((?:https?:\/\/|\/)[^)\s]+\))/).map((t, i) => {
  if (t.startsWith("`")) return <code key={i} className="font-mono text-[.92em] text-signal">{t.slice(1, -1)}</code>;
  if (t.startsWith("**")) return <strong key={i} className="font-semibold text-ink">{t.slice(2, -2)}</strong>;
  const l = t.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
  return l ? <a key={i} href={l[2]} className="link">{l[1]}</a> : t;
});
export default function Md({ text }: { text: string }) {
  const out: React.ReactNode[] = [], lines = text.split("\n"); let i = 0, k = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (l.startsWith("```")) {
      const lang = l.slice(3).trim(), buf: string[] = []; i++;
      while (i < lines.length && !lines[i].startsWith("```")) buf.push(lines[i++]);
      i++; const code = buf.join("\n");
      out.push(<div key={k++} className="panel my-6 overflow-hidden"><div className="flex items-center justify-between border-b border-line pl-4 text-sm text-muted"><span>{lang || "code"}</span><CopyButton text={code} label="Copy code" done="Copied. Please understand before deploying." /></div><pre tabIndex={0} aria-label={`${lang || "Code"} example`}><code>{highlight(code)}</code></pre></div>);
    } else if (l.startsWith("## ")) { out.push(<h2 key={k++} id={headingId(l.slice(3))}>{l.slice(3)}</h2>); i++; }
    else if (l.startsWith("- ")) { const it: string[] = []; while (i < lines.length && lines[i].startsWith("- ")) it.push(lines[i++].slice(2)); out.push(<ul key={k++}>{it.map((x) => <li key={x}>{inline(x)}</li>)}</ul>); }
    else if (!l.trim()) i++;
    else { const buf: string[] = []; while (i < lines.length && lines[i].trim() && !/^(## |- |```)/.test(lines[i])) buf.push(lines[i++]); out.push(<p key={k++}>{inline(buf.join(" "))}</p>); }
  }
  return <div className="prose-md">{out}</div>;
}
