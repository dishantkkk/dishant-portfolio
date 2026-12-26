import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/lib/posts";
import { longDate } from "@/lib/dates";
export const metadata: Metadata = { title: "Notes from the backend", description: "Short, practical notes on Java, Spring Boot, Kafka and running backend systems, by Dishant Kushwaha.", alternates: { canonical: "/blog" } };
export default function Blog() {
  return (
    <div className="wrap pb-24 pt-32">
      <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">Notes from the backend</h1>
      <p className="sub">Things I learned, so you can skip the documentation and seventeen Stack Overflow answers.</p>
      <ul className="mt-12 divide-y divide-line border-y border-line">
        {posts.map((p) => (
          <li key={p.slug}><Link href={`/blog/${p.slug}`} className="group grid gap-x-8 gap-y-2 py-7 sm:grid-cols-[11rem_1fr]">
            <span className="text-sm text-muted">{longDate(p.date)}<br />{p.minutes} min read<br />{p.category}</span>
            <span><span className="block text-xl font-bold leading-snug group-hover:text-accent">{p.title}</span><span className="mt-2 block max-w-[62ch] text-muted">{p.summary}</span><span className="mt-2 block text-sm text-muted">{p.tags.join(", ")}</span></span>
          </Link></li>
        ))}
      </ul>
    </div>
  );
}
