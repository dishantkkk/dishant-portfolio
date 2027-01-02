import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Back, Github } from "@/components/Icons";
import { projects, type CaseStudy } from "@/content/projects";
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));
const find = async (params: P["params"]) => { const { slug } = await params; return projects.findIndex((x) => x.slug === slug); };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = projects[await find(params)];
  return p ? { title: p.title, description: p.summary, alternates: { canonical: `/projects/${p.slug}` }, openGraph: { title: p.title, description: p.summary, url: `/projects/${p.slug}` } } : {};
}
const bullets = "list-disc space-y-2 pl-5 text-muted marker:text-accent";

export default async function ProjectPage({ params }: P) {
  const i = await find(params);
  if (i < 0) notFound();
  const p = projects[i], next = projects[(i + 1) % projects.length], prev = projects[(i - 1 + projects.length) % projects.length], s = p.study;
  return (
    <article className="wrap pb-24 pt-28">
      <Link href="/#projects" className="inline-flex min-h-[44px] items-center gap-2 text-sm text-muted hover:text-accent"><Back /> All projects</Link>
      <h1 className="mt-5 max-w-3xl text-balance text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">{p.title}</h1>
      <p className="mt-5 max-w-[60ch] text-lg text-muted">{p.summary}</p>
      <dl className="mt-8 grid gap-x-10 gap-y-4 border-y border-line py-5 text-sm sm:grid-cols-[5rem_1fr] sm:[&>dd]:col-start-2">
        <dt className="text-muted">Year</dt><dd>{p.year}</dd>
        {s && <><dt className="text-muted">Status</dt><dd>{s.status}</dd></>}
        <dt className="text-muted">Stack</dt><dd>{p.stack.join(", ")}</dd>
        <dt className="text-muted">Code</dt><dd>{p.repos.length ? <span className="flex flex-wrap gap-x-5">{p.repos.map((r) => <a key={r.url} href={r.url} target="_blank" rel="noreferrer" className="link inline-flex min-h-[32px] items-center gap-1.5"><Github width={16} height={16} />{r.label}</a>)}{p.note && <span className="text-muted">{p.note}</span>}</span> : p.note}</dd>
      </dl>
      {p.image && <figure className="mt-12 grid items-end gap-5 sm:grid-cols-[minmax(0,22rem)_minmax(0,18rem)]"><Image src={p.image.src} alt={p.image.alt} width={p.image.width} height={p.image.height} unoptimized className="w-full rounded-xl border border-line" /><figcaption className="text-sm text-muted">{p.image.caption}</figcaption></figure>}
      {s && <><div className="mt-12 grid gap-10 md:grid-cols-2"><Block title="The problem"><p className="text-muted">{s.problem}</p></Block><Block title="The approach"><p className="text-muted">{s.solution}</p></Block></div><Architecture s={s} /></>}
      <Block title="What it does" className="mt-14"><ul className={`max-w-[68ch] ${bullets}`}>{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul></Block>
      {s && <>
        <Block title="Decisions and their price" className="mt-14"><div className="divide-y divide-line border-y border-line">{s.decisions.map((d) => <div key={d.title} className="grid gap-x-10 gap-y-3 py-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_minmax(0,1.3fr)]"><h3 className="font-semibold">{d.title}</h3><p className="text-sm text-muted"><span className="font-semibold text-good">Why: </span>{d.why}</p><p className="text-sm text-muted"><span className="font-semibold text-signal">Price: </span>{d.cost}</p></div>)}</div></Block>
        <Block title="What I’d improve today" className="mt-14"><p className="mb-4 max-w-[60ch] text-muted">Things I would tell my past self, politely.</p><ul className={`max-w-[68ch] ${bullets}`}>{s.improve.map((h) => <li key={h}>{h}</li>)}</ul></Block>
      </>}
      <nav className="mt-16 flex flex-wrap justify-between gap-6 border-t border-line pt-6" aria-label="More projects">
        <Link href={`/projects/${prev.slug}`} className="hover:text-accent"><span className="block text-sm text-muted">Previous</span><span className="font-bold">{prev.title}</span></Link>
        <Link href={`/projects/${next.slug}`} className="ml-auto text-right hover:text-accent"><span className="block text-sm text-muted">Next</span><span className="font-bold">{next.title}</span></Link>
      </nav>
    </article>
  );
}
function Block({ title, className = "", children }: { title: string; className?: string; children: React.ReactNode }) {
  return <section className={className}><h2 className="mb-4 text-2xl font-bold tracking-tight">{title}</h2>{children}</section>;
}
function Architecture({ s }: { s: CaseStudy }) {
  return (
    <Block title="How the pieces talk" className="mt-14">
      <figure className="panel p-4 sm:p-8">
        {s.layers.map((l, i) => (
          <div key={i}>
            <div className="flex flex-wrap justify-center gap-3">{l.boxes.map((b) => <div key={b.name} className="min-w-[9rem] flex-1 basis-36 rounded-lg border border-accent/60 bg-bg px-4 py-3 text-center sm:max-w-[16rem]"><p className="font-semibold leading-snug">{b.name}</p>{b.note && <p className="text-sm text-muted">{b.note}</p>}</div>)}</div>
            {l.link && <div className="flex flex-col items-center py-1 text-sm text-muted"><span className="h-3 w-px bg-accent" /><span className="py-0.5 text-center">{l.link}</span><svg width="10" height="15" viewBox="0 0 10 15" aria-hidden="true" className="text-accent"><path d="M5 0v13M1 9l4 4 4-4" fill="none" stroke="currentColor" /></svg></div>}
          </div>
        ))}
        {s.supporting && <figcaption className="mt-6 border-t border-line pt-4 text-center text-sm text-muted">Alongside: {s.supporting.join(", ")}</figcaption>}
      </figure>
    </Block>
  );
}
