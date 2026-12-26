import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "Page not found", robots: { index: false } };
export default function NotFound() {
  return (
    <div className="wrap flex min-h-[80svh] flex-col items-start justify-center pt-24">
      <p className="font-mono text-sm text-bad">404 Not Found</p>
      <h1 className="mt-3 max-w-2xl text-balance text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">Well, this is awkward. It worked on my machine.</h1>
      <p className="sub">The page you’re looking for has moved, disappeared, or was never deployed in the first place.</p>
      <div className="mt-8 flex flex-wrap gap-3"><Link href="/" className="btn btn-p">Back to home</Link><Link href="/#projects" className="btn">Explore projects</Link></div>
    </div>
  );
}
