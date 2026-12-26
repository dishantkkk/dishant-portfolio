"use client";
import { motion } from "framer-motion";
import NetworkCanvas from "./NetworkCanvas";
import Terminal from "./Terminal";
import Typed from "./Typed";
import Magnetic from "./Magnetic";
import { Github, Linkedin, Mail, Download, Youtube, Instagram } from "./Icons";
import { site, roles } from "@/lib/data";

const word = (t, d) => (
  <span className="inline-block overflow-hidden pb-2 align-bottom">
    {t.split("").map((ch, i) => (
      <motion.span key={i} className="inline-block" initial={{ y: "110%", rotate: 6 }} animate={{ y: 0, rotate: 0 }} transition={{ duration: 0.8, delay: d + i * 0.04, ease: [0.2, 0.8, 0.2, 1] }}>{ch}</motion.span>
    ))}
  </span>
);

export default function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-24">
      <NetworkCanvas className="mask-fade absolute inset-0 -z-10 h-full w-full opacity-70" />
      <div className="wrap grid grid-cols-1 items-center gap-12 py-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)]">
        <div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="chip mb-6 gap-2"><span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />Open to interesting backend work · {site.location}</motion.p>
          <h1 className="text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-7xl" aria-label={site.name}>
            {word("Dishant", 0.2)}<br />{word("Kushwaha", 0.5)}
          </h1>
          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }} className="mt-6 text-lg text-muted sm:text-2xl">Software Engineer at JPMorganChase. I build <Typed words={roles} />.</motion.p>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }} className="mt-4 max-w-xl text-muted">Five years of shipping Java and Spring Boot services, Kafka pipelines and Kubernetes deployments, from first line of code to production on AWS. Now also building AI agents that do the boring work.</motion.p>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5 }} className="mt-8 flex flex-wrap items-center gap-3">
            <Magnetic><a href="#projects" className="btn btn-p">See my work</a></Magnetic>
            <Magnetic><a href="#contact" className="btn">Get in touch</a></Magnetic>
            {site.hasResume && <Magnetic><a href={site.resume} className="btn"><Download /> Resume</a></Magnetic>}
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.7 }} className="mt-8 flex gap-3 text-muted">
            {[[site.github, Github, "GitHub"], [site.linkedin, Linkedin, "LinkedIn"], [site.youtube, Youtube, "YouTube"], [site.instagram, Instagram, "Instagram"], [`mailto:${site.email}`, Mail, "Email"]].map(([h, I, l]) => (
              <a key={l} href={h} target={h.startsWith("http") ? "_blank" : undefined} rel="noreferrer" aria-label={l} className="grid h-11 w-11 place-items-center rounded-full border border-line bg-surface/70 transition hover:-translate-y-1 hover:border-accent hover:text-accent"><I /></a>
            ))}
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}><Terminal /></motion.div>
      </div>
    </section>
  );
}
