import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/data";
import { Back, Arrow, Github } from "@/components/Icons";

export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }
export function generateMetadata({ params }) {
  const p = projects.find((x) => x.slug === params.slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default function Project({ params }) {
  const i = projects.findIndex((x) => x.slug === params.slug);
  if (i < 0) notFound();
  const p = projects[i], next = projects[(i + 1) % projects.length], prev = projects[(i - 1 + projects.length) % projects.length];
  return (
    <article className="wrap pb-24 pt-32">
      <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent"><Back /> All projects</Link>
      <p className="mt-8 font-mono text-sm text-signal">{p.year} · {p.cat.join(" · ")}</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">{p.title}</h1>
      <p className="mt-6 max-w-2xl text-lg text-muted">{p.summary}</p>
      <div className="mt-6 flex flex-wrap gap-2">{p.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>

      <div className="mt-12 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <section className="card p-6 sm:p-8">
          <h2 className="text-xl font-bold">Highlights</h2>
          <ul className="mt-5 space-y-3 text-muted">{p.highlights.map((h) => <li key={h} className="flex gap-3"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{h}</li>)}</ul>
        </section>
        <aside className="card p-6 sm:p-8">
          <h2 className="text-xl font-bold">Code</h2>
          {p.repos.length ? (
            <ul className="mt-5 space-y-2">{p.repos.map((r) => <li key={r.url}><a href={r.url} target="_blank" rel="noreferrer" className="btn w-full justify-between"><span className="flex items-center gap-2"><Github /> {r.label}</span><Arrow /></a></li>)}</ul>
          ) : <p className="mt-4 text-sm text-muted">This project was built for work and the code isn’t public.</p>}
        </aside>
      </div>

      <nav className="mt-16 grid gap-4 sm:grid-cols-2" aria-label="More projects">
        <Link href={`/projects/${prev.slug}`} className="card glow-card p-6 transition hover:border-accent"><span className="text-xs text-muted">Previous</span><div className="mt-1 font-bold">{prev.title}</div></Link>
        <Link href={`/projects/${next.slug}`} className="card glow-card p-6 text-right transition hover:border-accent"><span className="text-xs text-muted">Next</span><div className="mt-1 font-bold">{next.title}</div></Link>
      </nav>
    </article>
  );
}
