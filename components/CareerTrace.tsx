import { experience, type Job } from "@/content/experience";
import { monthIndex, monthLabel } from "@/lib/dates";
import { Chevron } from "./Icons";

const nowYm = () => new Date().toISOString().slice(0, 7);
const period = (r: Job["roles"][number]) => `${monthLabel(r.from)} – ${monthLabel(r.to)}`;

/** The career, drawn the way a tracing tool would draw a request. */
export function CareerTrace() {
  const start = 2016 * 12, end = monthIndex(nowYm()) + 1, pct = (m: number) => ((m - start) / (end - start)) * 100;
  const rows = [
    { name: "B.Tech", href: "#education", early: true, spans: [{ title: "B.Tech", from: "2016-08", to: "2020-08" }] },
    ...[...experience].reverse().map((j) => ({ name: j.company.replace(/ (Institute.*|Foundation|IT Solutions)$/, ""), href: j.kind === "job" ? `#${j.id}` : "#early-career", early: j.kind === "early", spans: [...j.roles].reverse() })),
  ];
  const years = Array.from({ length: Math.floor((end - start) / 12) + 1 }, (_, i) => 2016 + i);
  return (
    <figure className="panel mt-10 p-4 sm:p-6">
      <div className="space-y-1">
        {rows.map((r) => (
          <a key={r.name} href={r.href} className="group grid grid-cols-[7.2rem_1fr] items-center gap-3 rounded py-1 text-[13px] sm:grid-cols-[9rem_1fr] sm:text-sm">
            <span className={`truncate ${r.early ? "text-muted" : "font-semibold"} group-hover:text-accent`}>{r.name}</span>
            <span className="relative h-5">
              {r.spans.map((s, i) => {
                const a = pct(monthIndex(s.from)), b = pct(s.to ? monthIndex(s.to) + 1 : end);
                return <span key={s.from} title={`${s.title}, ${period(s)}`} className={`absolute inset-y-0.5 rounded-sm ${r.early ? "bg-muted/45" : i ? "bg-accent" : r.spans.length > 1 ? "bg-accent/55" : "bg-accent"}`} style={{ left: `${a}%`, width: `calc(${b - a}% - 2px)` }} />;
              })}
            </span>
          </a>
        ))}
      </div>
      <div className="ml-[calc(7.2rem+0.75rem)] mt-2 border-t border-line pt-1 sm:ml-[calc(9rem+0.75rem)]" aria-hidden="true">
        <div className="relative h-5 text-xs text-muted">{years.map((y, i) => <span key={y} className={`absolute ${i % 2 ? "hidden sm:block" : ""} ${i && i === years.length - 1 ? "-translate-x-1/2" : ""}`} style={{ left: `${pct(y * 12)}%` }}>{y}</span>)}</div>
      </div>
      <figcaption className="mt-3 text-sm text-muted">My career as a trace. Where a bar changes shade, I was promoted. The last one is still running.</figcaption>
    </figure>
  );
}

export function Jobs() {
  const jobs = experience.filter((j) => j.kind === "job"), early = experience.filter((j) => j.kind === "early");
  return (
    <>
      <div className="mt-6 divide-y divide-line">
        {jobs.map((j) => (
          <article key={j.id} id={j.id} className="grid gap-6 py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)] lg:gap-12">
            <div>
              <h3 className="text-2xl font-bold tracking-tight">{j.company}</h3>
              <p className="text-sm text-muted">{j.place}</p>
              <ul className="mt-4 space-y-2.5">{j.roles.map((r) => <li key={r.title}><p className="font-semibold leading-snug">{r.title}</p><p className="text-sm text-muted">{period(r)}</p></li>)}</ul>
            </div>
            <div>
              <p className="text-lg font-semibold">{j.gist}</p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-muted marker:text-accent">{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <p className="mt-4 text-sm text-muted"><span className="font-semibold text-ink">Stack:</span> {j.stack.join(", ")}</p>
            </div>
          </article>
        ))}
      </div>
      <Disclosure id="early-career" title="View my origin story" hint="Internship and training, 2018 to 2020">
        <div className="grid gap-8 pb-2 pt-4 md:grid-cols-3">
          {early.map((j) => <article key={j.id}><h3 className="font-bold leading-snug">{j.company}</h3><p className="mt-1 text-sm">{j.roles[0].title}</p><p className="text-sm text-muted">{period(j.roles[0])}</p>{j.points.map((p) => <p key={p} className="mt-3 text-sm text-muted">{p}</p>)}</article>)}
        </div>
      </Disclosure>
    </>
  );
}

export function Disclosure({ id, title, hint, children }: { id?: string; title: string; hint: string; children: React.ReactNode }) {
  return (
    <details id={id} className="group border-y border-line">
      <summary className="flex min-h-[64px] items-center justify-between gap-4 py-3 hover:text-accent">
        <span><span className="block font-semibold">{title}</span><span className="block text-sm text-muted">{hint}</span></span>
        <Chevron className="shrink-0 transition-transform group-open:rotate-180" />
      </summary>
      <div className="pb-6">{children}</div>
    </details>
  );
}
