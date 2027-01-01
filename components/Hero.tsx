import NetworkCanvas from "./NetworkCanvas";
import RequestTrace from "./RequestTrace";
import HeroActions from "./HeroActions";
import { Github, Linkedin, Youtube, Instagram, Mail } from "./Icons";
import { site, social } from "@/content/site";
import { yearsSince } from "@/lib/dates";

const links = [["GitHub", social.github, Github], ["LinkedIn", social.linkedin, Linkedin], ["YouTube", social.youtube, Youtube], ["Instagram", social.instagram, Instagram], ["Email", `mailto:${site.email}`, Mail]] as const;

export default function Hero() {
  return (
    <section data-route="GET /" className="relative isolate overflow-hidden pt-16">
      <NetworkCanvas className="absolute inset-0 -z-10 h-full w-full opacity-[.28] [mask-image:linear-gradient(to_bottom,#000_55%,transparent)]" />
      <div className="wrap grid grid-cols-1 items-center gap-12 py-14 sm:py-20 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:py-10">
        <div>
          <h1>
            <span className="block font-sans text-xl font-bold sm:text-2xl">{site.shortName}</span>
            <span className="mt-1 block font-sans text-base font-normal text-muted">{site.positioning.join(". ")}.</span>
            <span className="mt-7 block text-balance text-[2.6rem] font-bold leading-[1.06] tracking-[-0.02em] sm:text-7xl"><span className="block">I build backends.</span> <span className="text-accent">My duck finds bugs.</span></span>
          </h1>
          <p className="mt-6 max-w-[56ch] text-pretty text-muted sm:text-lg">
            You click a button. I handle everything that happens next. I’m a {site.jobTitle} at {site.employer} in Bengaluru. For {yearsSince(site.inProductionSince)}+ years I’ve built the part you never see: Java and Spring Boot services, Kafka pipelines and Kubernetes deployments that are supposed to be boring.
          </p>
          <HeroActions />
          <ul className="-ml-2.5 mt-4 flex text-muted">
            {links.map(([l, h, I]) => <li key={l}><a href={h} aria-label={l} {...(h.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} className="grid h-11 w-11 place-items-center rounded-lg transition-colors hover:text-accent"><I /></a></li>)}
          </ul>
        </div>
        <RequestTrace />
      </div>
    </section>
  );
}
