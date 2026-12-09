// Minimal markdown: ## headings, - lists, ``` code fences, paragraphs.
export default function Md({ text }) {
  const out = []; const lines = text.split("\n"); let i = 0, k = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (l.startsWith("```")) { const buf = []; i++; while (i < lines.length && !lines[i].startsWith("```")) buf.push(lines[i++]); i++; out.push(<pre key={k++}><code>{buf.join("\n")}</code></pre>); }
    else if (l.startsWith("## ")) { out.push(<h2 key={k++}>{l.slice(3)}</h2>); i++; }
    else if (l.startsWith("- ")) { const it = []; while (i < lines.length && lines[i].startsWith("- ")) it.push(lines[i++].slice(2)); out.push(<ul key={k++}>{it.map((x, n) => <li key={n}>{x}</li>)}</ul>); }
    else if (l.trim() === "") i++;
    else { const buf = []; while (i < lines.length && lines[i].trim() !== "" && !/^(## |- |```)/.test(lines[i])) buf.push(lines[i++]); out.push(<p key={k++}>{buf.join(" ")}</p>); }
  }
  return <div className="prose-md">{out}</div>;
}
