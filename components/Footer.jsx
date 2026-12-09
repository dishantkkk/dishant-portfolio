import { site } from "@/lib/data";
export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-line">
      <div className="wrap flex flex-col items-center justify-between gap-3 py-8 text-sm text-muted sm:flex-row" style={{ paddingBottom: "calc(2rem + env(safe-area-inset-bottom, 0px))" }}>
        <p>© {new Date().getFullYear()} {site.name}. Built with Next.js and deployed on Vercel.</p>
        <p>Press <kbd className="rounded border border-line px-1.5">Ctrl K</kbd> to search</p>
      </div>
    </footer>
  );
}
