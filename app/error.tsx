"use client";
import Link from "next/link";
import { useEffect } from "react";
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return (
    <div className="wrap flex min-h-[80svh] flex-col items-start justify-center pt-24">
      <h1 className="max-w-2xl text-4xl font-extrabold tracking-tight sm:text-5xl">Something went wrong</h1>
      <p className="sub">This page failed to load. On the bright side, you’re now watching a live error-handling demonstration. Trying again usually fixes it.</p>
      <div className="mt-8 flex flex-wrap gap-3"><button onClick={reset} className="btn btn-p">Try again</button><Link href="/" className="btn">Back to home</Link></div>
    </div>
  );
}
