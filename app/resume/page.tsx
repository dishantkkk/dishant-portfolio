import type { Metadata } from "next";
import Link from "next/link";
import { Back, Download } from "@/components/Icons";
import { certs, education, site } from "@/content/site";
import { experience } from "@/content/experience";
import { projects } from "@/content/projects";
import { skills } from "@/content/skills";
import { monthLabel, yearsSince } from "@/lib/dates";
export const metadata: Metadata = { title: "Resume", description: "Resume of Dishant Kumar Kushwaha, backend engineer in Bengaluru: Java, Spring Boot, Kafka, Kubernetes, AWS and Azure.", alternates: { canonical: "/resume" } };
const H = ({ children }: { children: React.ReactNode }) => <h2 className="mb-2 mt-7 border-b border-line pb-1 text-base font-bold tracking-tight">{children}</h2>;
export default function Resume() {
  const jobs = experience.filter((e) => e.kind === "job"), early = experience.filter((e) => e.kind === "early");
  return (
    <div className="resume mx-auto w-full max-w-3xl px-5 pb-24 pt-28 text-sm leading-6 sm:px-8">
      <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-3"><Link href="/" className="inline-flex min-h-[44px] items-center gap-2 text-muted hover:text-accent"><Back /> Back to the fun version</Link><a href={site.resumePdf} download className="btn btn-p"><Download /> Download PDF</a></div>
      <header><h1 className="text-3xl font-extrabold tracking-tight">{site.name}</h1><p className="mt-1 text-muted">Backend Engineer, {site.location}</p><p className="mt-1 text-muted">{site.email} | linkedin.com/in/dishantkkk | github.com/dishantkkk | {site.url.replace("https://", "")}</p></header>
      <H>Summary</H>
      <p>Backend engineer with {yearsSince(site.inProductionSince)}+ years of experience designing, building and running Java and Spring Boot microservices, REST APIs and event-driven systems on AWS and Azure. Delivered two internal products end to end as the sole developer, and led the migration of Kafka-based applications to Azure Kubernetes Service.</p>
      <H>Skills</H>
      <ul className="space-y-0.5">{skills.map((g) => <li key={g.group}><b>{g.group}:</b> {g.items.map((s) => s.name).join(", ")}</li>)}</ul>
      <H>Experience</H>
      {jobs.map((j) => <section key={j.id} className="mb-3"><h3 className="font-bold">{j.company}{j.place ? `, ${j.place}` : ""}</h3>{j.roles.map((r) => <p key={r.title} className="text-muted">{r.title}, {monthLabel(r.from)} – {monthLabel(r.to)}</p>)}<ul className="mt-1 list-disc space-y-0.5 pl-5">{j.points.map((p) => <li key={p}>{p}</li>)}</ul></section>)}
      <H>Internship and training</H>
      <ul className="list-disc pl-5">{early.map((e) => <li key={e.id}>{e.roles[0].title}, {e.company}, {monthLabel(e.roles[0].from)} – {monthLabel(e.roles[0].to)}</li>)}</ul>
      <H>Selected projects</H>
      {projects.filter((p) => p.study && p.slug !== "debug-singh").map((p) => <section key={p.slug} className="mb-2"><h3 className="font-bold">{p.title}{p.slug === "saas-crm-billing" ? " (in progress)" : ""}</h3><p>{p.summary}</p><p className="text-muted">{p.stack.join(", ")}</p></section>)}
      <H>Education</H>
      <p>{education.degree}, {education.school}, {education.university}. {education.period}. CGPA {education.cgpa}.</p>
      <H>Certifications</H>
      <p>{certs.map((c) => `${c.name} (${c.by}, ${c.date})`).join("; ")}</p>
    </div>
  );
}
