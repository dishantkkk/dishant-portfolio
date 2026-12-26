import Link from "next/link";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";
import Timeline from "@/components/Timeline";
import ProjectsGrid from "@/components/ProjectsGrid";
import ContactForm from "@/components/ContactForm";
import { Arrow, External } from "@/components/Icons";
import { site, stats, skills, certs, education, posts, moreRepos, videos } from "@/lib/data";

export default function Home() {
  const marquee = skills.flatMap((s) => s.items);
  return (
    <>
      <Hero />

      <section className="wrap -mt-6 pb-8">
        <Reveal className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="card p-6 text-center">
              <div className="grad text-4xl font-extrabold sm:text-5xl"><Counter to={s.to} suffix={s.suffix} /></div>
              <div className="mt-1 text-sm text-muted">{s.label}</div>
            </div>
          ))}
        </Reveal>
      </section>

      <section id="about" className="section">
        <Reveal><h2 className="h2">I like backends that quietly work.</h2></Reveal>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <Reveal delay={0.1} className="space-y-5 text-muted">
            <p>I’m a backend engineer from Ghaziabad, now working in Bengaluru. I started with Java in 2018, trained as a full stack developer, and have worked in production since 2021 across Cognizant, Brillio and JPMorganChase.</p>
            <p>My day to day is designing APIs and services, moving messages through Kafka, and getting everything running on Kubernetes with reliable pipelines. I’ve led a cloud migration, load tested services under real traffic, and built two internal products end to end on my own.</p>
            <p>Lately I’ve been building AI agents that take repetitive engineering work off people’s plates. Outside work I run <a className="text-accent underline" href={site.youtube} target="_blank" rel="noreferrer">{site.channel}</a>, a YouTube channel where I explain the tech behind everyday apps like UPI, Instagram and Blinkit in a fun, simple way, and share life as a software engineer.</p>
          </Reveal>
          <Reveal delay={0.2} className="card p-6 sm:p-8">
            <h3 className="font-bold">Education</h3>
            <p className="mt-3 text-sm"><span className="font-semibold">{education.degree}</span>, {education.period}</p>
            <p className="mt-1 text-sm text-muted">{education.school}. {education.university}. CGPA {education.cgpa}.</p>
            <p className="mt-4 text-sm text-muted">Volunteering: {education.volunteering}.</p>
            <h3 className="mt-6 font-bold">Certifications</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {certs.map((c) => <li key={c.name} className="flex justify-between gap-3"><span><span className="font-semibold">{c.name}</span> <span className="text-muted">· {c.by}</span></span><span className="font-mono text-xs text-signal">{c.date}</span></li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      <section id="experience" className="section">
        <Reveal><h2 className="h2">Experience</h2><p className="sub">From a Java classroom in 2018 to production systems today.</p></Reveal>
        <div className="mt-12"><Timeline /></div>
      </section>

      <section id="projects" className="section">
        <Reveal><h2 className="h2">Projects</h2><p className="sub">Twelve things I’ve built, from college to microservices. Open any card for details and code.</p></Reveal>
        <div className="mt-12"><ProjectsGrid /></div>
        <Reveal className="mt-16">
          <h3 className="text-lg font-bold">Also on GitHub</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {moreRepos.map((r) => <a key={r.name} href={r.url} target="_blank" rel="noreferrer" className="chip gap-1.5">{r.name} <span className="opacity-60">· {r.desc}</span><External /></a>)}
          </div>
        </Reveal>
      </section>

      <section id="skills" className="section">
        <Reveal><h2 className="h2">Skills</h2></Reveal>
        <div className="mask-x mt-10 overflow-hidden" aria-hidden="true">
          <div className="flex w-max animate-marquee gap-3">{[...marquee, ...marquee].map((s, i) => <span key={i} className="chip px-5 py-2 text-sm">{s}</span>)}</div>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {skills.map((g, i) => (
            <Reveal key={g.group} delay={i * 0.06} className="card p-6">
              <h3 className="font-bold">{g.group}</h3>
              <div className="mt-4 flex flex-wrap gap-2">{g.items.map((s) => <span key={s} className="chip">{s}</span>)}</div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="videos" className="section">
        <Reveal><h2 className="h2">{site.channel}</h2><p className="sub">My YouTube channel. It starts with Tech Behind It, animated explainers on the apps you use every day, with software, AI and career videos alongside. Always a work in progress. I’m also on <a className="text-accent underline" href={site.instagram} target="_blank" rel="noreferrer">Instagram</a>.</p></Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {videos.map((v, i) => (
            <Reveal key={v.id} delay={i * 0.08}>
              <a href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noreferrer" className="card glow-card group block h-full overflow-hidden transition hover:border-accent">
                <div className="relative aspect-video overflow-hidden">
                  <img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt={v.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute inset-0 grid place-items-center"><span className="grid h-14 w-14 place-items-center rounded-full bg-red-600/90 text-white shadow-lg transition group-hover:scale-110"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg></span></span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold leading-snug">{v.title}</h3>
                  <p className="mt-2 text-sm text-muted">{v.note}</p>
                </div>
              </a>
            </Reveal>
          ))}
          <Reveal delay={0.1}>
            <a href={site.youtube} target="_blank" rel="noreferrer" className="card glow-card flex h-full min-h-[220px] flex-col items-center justify-center gap-3 p-8 text-center transition hover:border-accent">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-red-600 text-white"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg></span>
              <h3 className="text-lg font-bold">New video every week</h3>
              <p className="text-sm text-muted">UPI, Instagram, Blinkit and more, explained with fun animations.</p>
              <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">Visit the channel <Arrow /></span>
            </a>
          </Reveal>
        </div>
      </section>

      <section id="writing" className="section">
        <Reveal><h2 className="h2">Writing</h2><p className="sub">Short notes from things I’ve learned on the job.</p></Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {posts.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <Link href={`/blog/${p.slug}`} className="card glow-card block h-full p-6 transition hover:border-accent">
                <div className="font-mono text-xs text-signal">{p.date} · {p.read}</div>
                <h3 className="mt-3 text-xl font-bold leading-snug">{p.title}</h3>
                <p className="mt-2 text-sm text-muted">{p.summary}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">Read <Arrow /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="contact" className="section text-center">
        <Reveal>
          <h2 className="h2">Let’s build something.</h2>
          <p className="sub mx-auto">Hiring, collaborating or just curious? Send a message and I’ll get back to you.</p>
        </Reveal>
        <Reveal delay={0.1} className="mt-10"><ContactForm /></Reveal>
        <Reveal delay={0.15} className="mt-8 text-sm text-muted">Prefer email? <a className="text-accent underline" href={`mailto:${site.email}`}>{site.email}</a></Reveal>
      </section>
    </>
  );
}
