import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import { CareerTrace, Jobs, Disclosure } from "@/components/CareerTrace";
import SeatRace from "@/components/SeatRace";
import Interrogation from "@/components/Interrogation";
import SkillsTable from "@/components/SkillsTable";
import ContactForm from "@/components/ContactForm";
import Thumb from "@/components/Thumb";
import JsonLd from "@/components/JsonLd";
import { channel, certs, education, site, social } from "@/content/site";
import { archive, featured, moreRepos } from "@/content/projects";
import { outside } from "@/content/microcopy";
import { latestVideos, publicRepos } from "@/lib/feeds";
import { posts } from "@/lib/posts";
import { longDate, yearsSince } from "@/lib/dates";

export const revalidate = 3600;

export default async function Home() {
  const [videos, repos] = await Promise.all([latestVideos(), publicRepos()]);
  const years = yearsSince(site.inProductionSince);
  const stats = [
    { n: `${years}+`, label: "years in production", aside: "Still learning." },
    { n: "3", label: "companies", aside: "Same Java, different opinions about it." },
    { n: "1", label: "detective duck on staff", aside: "Paid entirely in compliments." },
    { n: "2", label: "clouds in production", aside: "AWS and Azure. Both bill monthly." },
    { n: repos, label: "public repositories", aside: "Some survived the first commit." },
  ];
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ProfilePage", mainEntity: { "@type": "Person", name: site.name, alternateName: site.shortName, url: site.url, image: `${site.url}/dishant.jpg`, jobTitle: site.jobTitle, worksFor: { "@type": "Organization", name: site.employer }, address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" }, alumniOf: { "@type": "CollegeOrUniversity", name: education.school }, knowsAbout: ["Java", "Spring Boot", "Distributed systems", "Apache Kafka", "Kubernetes", "System design"], sameAs: Object.values(social) } }} />
      <Hero />

      <section data-route="GET /numbers" className="border-y border-line" aria-labelledby="numbers">
        <div className="wrap py-10">
          <h2 id="numbers" className="font-semibold">Some numbers, zero vanity metrics</h2>
          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-7 md:grid-cols-3 lg:grid-cols-5">
            {stats.map((s) => <div key={s.label} className="flex flex-col"><dt className="order-2 text-sm font-semibold">{s.label}</dt><dd className="order-1 text-3xl font-bold tabular-nums tracking-tight">{s.n}</dd><dd className="order-3 mt-1 text-sm text-muted">{s.aside}</dd></div>)}
          </dl>
        </div>
      </section>

      <section id="about" data-route="GET /about" className="section">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <h2 className="h2">Hey, I’m Dishant.</h2>
            <div className="mt-6 max-w-[64ch] space-y-5 text-muted sm:text-lg sm:leading-8">
              <p>I grew up in Ghaziabad, wrote my first Java in 2018, and somehow ended up building backend systems in Bengaluru. In between came training, an internship, and enough interviews to know that “we’ll get back to you” is an asynchronous call with no callback.</p>
              <p>I’ve been in production since 2021, at Cognizant, then Brillio, where I led a cloud migration, and now JPMorganChase. My favourite kind of work is owning something from the first diagram to the day it runs without me. What I build at work stays at work, so the code you can open here is personal.</p>
              <p>Lately I’m deep into AI agents, mostly because I’d like a computer to do the boring parts. After hours I make videos about the tech behind everyday things, because explaining a system simply is the best test of whether I understand it.</p>
            </div>
          </div>
          <Image src="/dishant.jpg" alt="Dishant Kushwaha at a hilltop viewpoint at sunset" width={640} height={640} sizes="(min-width: 1024px) 330px, 260px" className="w-64 rounded-xl lg:mt-2 lg:w-full" />
        </div>
        <div className="mt-14">
          <h3 className="text-xl font-bold">Outside the IDE</h3>
          <dl className="mt-4 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">{outside.map((o) => <div key={o.name} className="border-t border-line pt-3"><dt className="font-semibold">{o.name}</dt><dd className="mt-1 text-sm text-muted">{o.line}</dd></div>)}</dl>
        </div>
      </section>

      <section id="experience" data-route="GET /experience" className="section !pt-0">
        <h2 className="h2">From Hello World to production</h2>
        <p className="sub">Different companies, bigger problems, increasingly interesting stack traces.</p>
        <CareerTrace />
        <Jobs />
      </section>

      <section id="projects" data-route="GET /projects" className="section !pt-0">
        <h2 className="h2">Things I’ve built</h2>
        <p className="sub">Some started as ideas. Others started with “how difficult could this possibly be?” These are personal projects, so you can read all the code.</p>
        <div className="mt-10 divide-y divide-line border-t border-line">
          {featured.map((p) => (
            <article key={p.slug} className="grid gap-5 py-9 lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)] lg:gap-16">
              <div>
                <h3 className="text-2xl font-bold tracking-tight"><Link href={`/projects/${p.slug}`} className="hover:text-accent">{p.title}</Link></h3>
                <p className="mt-2 max-w-[60ch] text-lg text-muted">{p.summary}</p>
                <p className="mt-3 max-w-[60ch] text-sm text-muted">{p.study!.status}</p>
              </div>
              <div className="flex flex-col gap-4">
                <p className="text-sm text-muted">{p.stack.slice(0, 7).join(", ")}</p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2"><Link href={`/projects/${p.slug}`} className="btn">Read the case study<span className="sr-only">: {p.title}</span></Link><a href={p.repos[0].url} target="_blank" rel="noreferrer" className="link py-2 text-sm">{p.repos[0].label}</a></div>
              </div>
            </article>
          ))}
        </div>
        <Disclosure title="The GitHub archaeology department" hint={`${archive.length} earlier projects from the learning years`}>
          <ul className="divide-y divide-line">{archive.map((p) => <li key={p.slug}><Link href={`/projects/${p.slug}`} className="group/row grid gap-x-6 py-3 sm:grid-cols-[4rem_16rem_1fr]"><span className="text-sm text-muted">{p.year}</span><span className="font-semibold group-hover/row:text-accent">{p.title}</span><span className="text-sm text-muted">{p.summary}</span></Link></li>)}</ul>
          <p className="mt-5 text-sm text-muted">Dig deeper: {moreRepos.map((r, i) => <span key={r.name}>{i > 0 && ", "}<a href={r.url} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-accent">{r.name}</a></span>)}.</p>
        </Disclosure>
      </section>

      <section id="playground" data-route="POST /playground/seats" className="section !pt-0">
        <h2 className="h2">Ever wondered how that works?</h2>
        <p className="sub">One seat. Two people. Three database problems. Make them both book the last seat in the cinema, then change how the database protects it.</p>
        <SeatRace />
        <p className="mt-4 max-w-[70ch] text-sm text-muted">This is an illustration of locking in general, not of how any particular booking site works. It runs in your browser and nobody’s evening was ruined.</p>
      </section>

      <section id="debug-singh" data-route="POST /debug-singh/complaints" className="section !pt-0">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:gap-16">
          <div>
            <h2 className="h2">Stuck on a bug? Tell the duck.</h2>
            <p className="sub">This is Debug Singh. He’s a rubber duck, and he handles my toughest investigations by asking very annoying questions.</p>
            <p className="sub">It’s a real technique: explain the problem out loud, one step at a time, and you usually hear the mistake yourself. Try him. His rates are reasonable.</p>
            <p className="sub">He also has a real job. I built him into a command-line tool that reads a stack trace and files an FIR against the bug.</p>
            <Link href="/projects/debug-singh" className="btn mt-6">See the Debug Singh project</Link>
          </div>
          <Interrogation />
        </div>
      </section>

      <section id="skills" data-route="GET /skills" className="section !pt-0">
        <h2 className="h2">My technology stack</h2>
        <p className="sub">Tools I use to turn requirements into working software. The underlined ones have opinions attached.</p>
        <SkillsTable />
      </section>

      <section id="content" data-route="GET /videos" className="section !pt-0">
        <h2 className="h2">When I’m not debugging</h2>
        <p className="sub">I’m explaining what happens after someone clicks a button. {channel.name} is my channel about the tech behind everyday apps, software engineering, and the things I’m still figuring out. On LinkedIn I post System Design in Everyday Life, a carousel series that does the same in a few slides.</p>
        <ul className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-3">
          {videos.map((v) => (
            <li key={v.id}>
              <a href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noreferrer" className="group block">
                <span className="relative block aspect-video overflow-hidden rounded-lg border border-line bg-surface"><Thumb id={v.id} /></span>
                <span className="mt-4 block text-lg font-bold leading-snug group-hover:text-accent">{v.title}</span>
                <span className="mt-2 block text-sm text-muted">{v.note}</span>
                <span className="link mt-2 inline-block py-1 text-sm">Watch on YouTube</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3"><a href={channel.url} target="_blank" rel="noreferrer" className="btn btn-p">Visit the channel</a><a href={social.instagram} target="_blank" rel="noreferrer" className="link py-2 text-sm">Instagram</a><a href={social.linkedin} target="_blank" rel="noreferrer" className="link py-2 text-sm">LinkedIn</a><p className="text-sm text-muted">Six minutes of explanation. Several hours of editing.</p></div>

        <h2 className="mt-20 text-2xl font-bold tracking-tight">Notes from the backend</h2>
        <p className="mt-2 max-w-[60ch] text-muted">Things I learned, so you can skip the documentation and seventeen Stack Overflow answers.</p>
        <ul className="mt-6 divide-y divide-line border-y border-line">
          {posts.slice(0, 4).map((p) => <li key={p.slug}><Link href={`/blog/${p.slug}`} className="group grid gap-x-8 gap-y-1 py-5 sm:grid-cols-[11rem_1fr]"><span className="text-sm text-muted">{longDate(p.date)}<br />{p.minutes} min read</span><span><span className="block font-bold group-hover:text-accent">{p.title}</span><span className="mt-1 block text-sm text-muted">{p.summary}</span></span></Link></li>)}
        </ul>
      </section>

      <section id="education" data-route="GET /education" className="section !pt-0">
        <h2 className="text-2xl font-bold tracking-tight">Where it started</h2>
        <div className="mt-6 grid gap-8 text-sm md:grid-cols-2">
          <div><h3 className="text-base font-semibold">{education.degree}, {education.school}</h3><p className="mt-1 text-muted">{education.university}</p><p className="text-muted">{education.period}. CGPA {education.cgpa}.</p><p className="mt-2 text-muted">Volunteering: {education.volunteering}</p></div>
          <div><h3 className="text-base font-semibold">Certifications</h3><ul className="mt-1 text-muted">{certs.map((c) => <li key={c.name}>{c.name}, {c.by}, {c.date}</li>)}</ul></div>
        </div>
      </section>

      <section id="contact" data-route="POST /contact" className="border-t border-line">
        <div className="section grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="h2">Let’s connect before this request times out</h2>
            <p className="sub">Hiring, building something interesting, making videos, or just want to complain about distributed systems? I’d love to hear from you.</p>
            <ul className="mt-6 space-y-1">
              <li><a href={`mailto:${site.email}`} className="link inline-block break-all py-2">{site.email}</a></li>
              <li><a href={social.linkedin} target="_blank" rel="noreferrer" className="link inline-block py-2">LinkedIn</a></li>
              <li><a href={site.resumePdf} download className="link inline-block py-2">Download my resume (PDF)</a></li>
            </ul>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
