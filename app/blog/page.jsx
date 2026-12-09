import Link from "next/link";
import { posts } from "@/lib/data";
import { Arrow } from "@/components/Icons";
export const metadata = { title: "Writing", description: "Notes on backend engineering from Dishant Kushwaha." };
export default function Blog() {
  return (
    <div className="wrap pb-24 pt-32">
      <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">Writing</h1>
      <p className="sub">Short notes from things I’ve learned on the job.</p>
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {posts.map((p) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="card glow-card block p-6 transition hover:border-accent">
            <div className="font-mono text-xs text-signal">{p.date} · {p.read}</div>
            <h2 className="mt-3 text-xl font-bold">{p.title}</h2>
            <p className="mt-2 text-sm text-muted">{p.summary}</p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">Read <Arrow /></span>
          </Link>
        ))}
      </div>
    </div>
  );
}
