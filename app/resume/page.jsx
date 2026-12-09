import Link from "next/link";
import PrintButton from "@/components/PrintButton";
import { Back } from "@/components/Icons";
import { site, experience, skills, projects, education, certs } from "@/lib/data";

export const metadata = { title: "Resume", description: "Resume of Dishant Kumar Kushwaha, backend engineer." };

const H = ({ children }) => <h2 className="mb-2 mt-7 border-b border-line pb-1 text-base font-bold tracking-tight">{children}</h2>;

export default function Resume() {
  const featured = projects.filter((p) => ["saas-crm-billing", "task-management", "weddington", "smart-healthcare"].includes(p.slug));
  const jobs = experience.filter((e) => e.type === "Full-time");
  const early = experience.filter((e) => e.type !== "Full-time");
  return (
    <div className="resume mx-auto w-full max-w-3xl px-5 pb-24 pt-28 sm:px-8">
      <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-3">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent"><Back /> Back to site</Link>
        <PrintButton />
      </div>
      <header>
        <h1 className="text-3xl font-extrabold tracking-tight">{site.name}</h1>
        <p className="mt-1 text-muted">Backend Engineer · {site.location}</p>
        <p className="mt-1 text-sm text-muted">{site.email} · linkedin.com/in/dishantkkk · github.com/dishantkkk</p>
      </header>
      <H>Professional Summary</H>
      <p className="text-sm leading-6">Backend engineer with 5+ years of experience designing, building and running Java and Spring Boot microservices, REST APIs and event-driven systems on AWS and Azure. Led a cloud migration of Kafka-based applications, delivered two internal products end to end as the sole developer, and ships with Docker, Kubernetes and CI/CD pipelines.</p>
      <H>Technical Skills</H>
      <ul className="space-y-1 text-sm">
        {skills.map((g) => <li key={g.group}><b>{g.group}:</b> {g.items.join(", ")}</li>)}
      </ul>
      <H>Professional Experience</H>
      {jobs.map((j) => (
        <section key={j.company} className="mb-4 break-inside-avoid">
          <h3 className="text-sm font-bold">{j.company}{j.place ? `, ${j.place}` : ""}</h3>
          {j.roles.map((r) => <p key={r.title} className="text-sm text-muted">{r.title} · {r.period}</p>)}
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm leading-6">{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
        </section>
      ))}
      <H>Internships and Training</H>
      <ul className="list-disc space-y-1 pl-5 text-sm">
        {early.map((e) => <li key={e.company}>{e.roles[0].title}, {e.company} · {e.roles[0].period}</li>)}
      </ul>
      <H>Projects</H>
      {featured.map((p) => (
        <section key={p.slug} className="mb-3 break-inside-avoid">
          <h3 className="text-sm font-bold">{p.title} <span className="font-normal text-muted">· {p.year}</span></h3>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm leading-6">{p.highlights.slice(0, 3).map((h) => <li key={h}>{h}</li>)}</ul>
        </section>
      ))}
      <H>Education</H>
      <p className="text-sm">{education.degree}, {education.university}. {education.school} · {education.period} · CGPA {education.cgpa}</p>
      <H>Certifications</H>
      <ul className="list-disc space-y-1 pl-5 text-sm">{certs.map((c) => <li key={c.name}>{c.name}, {c.by} · {c.date}</li>)}</ul>
    </div>
  );
}
