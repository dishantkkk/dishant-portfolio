import Link from "next/link";
import { site, social } from "@/content/site";
import Duck from "./Duck";
import { FooterBug, LocalTime } from "./FooterBits";
const links = [["GitHub", social.github], ["LinkedIn", social.linkedin], ["YouTube", social.youtube], ["Instagram", social.instagram]];
export default function Footer() {
  return (
    <footer className="site-footer border-t border-line">
      <div className="wrap relative py-10" style={{ paddingBottom: "calc(2.5rem + env(safe-area-inset-bottom, 0px))" }}>
        <Duck pose="sleeping" size={150} className="mb-6 w-28 sm:absolute sm:right-8 sm:top-8 sm:mb-0 sm:w-[150px]" />
        <p className="max-w-xl text-2xl font-bold tracking-tight">{site.motto}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-1 text-sm text-muted">
          {links.map(([l, h]) => <a key={l} href={h} target="_blank" rel="noreferrer" className="py-2.5 hover:text-accent">{l}</a>)}
          <Link href="/blog" className="py-2.5 hover:text-accent">Writing</Link>
          <a href="#main" className="py-2.5 hover:text-accent">Back to top</a>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
          <p>© {new Date().getFullYear()} {site.shortName}</p>
          <LocalTime />
          <p className="hidden lg:block">Ctrl or ⌘ + K opens the terminal</p>
          <FooterBug />
        </div>
        <p className="mt-3 max-w-xl text-sm text-muted">This is a personal site. The opinions are mine, not my employer’s. The duck’s opinions are his own.</p>
      </div>
    </footer>
  );
}
