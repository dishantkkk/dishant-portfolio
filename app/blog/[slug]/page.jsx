import Link from "next/link";
import { notFound } from "next/navigation";
import { posts } from "@/lib/data";
import Md from "@/components/Md";
import { Back } from "@/components/Icons";
export function generateStaticParams() { return posts.map((p) => ({ slug: p.slug })); }
export function generateMetadata({ params }) { const p = posts.find((x) => x.slug === params.slug); return p ? { title: p.title, description: p.summary } : {}; }
export default function Post({ params }) {
  const p = posts.find((x) => x.slug === params.slug);
  if (!p) notFound();
  return (
    <article className="mx-auto w-full max-w-3xl px-5 pb-24 pt-32 sm:px-8">
      <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent"><Back /> All posts</Link>
      <p className="mt-8 font-mono text-sm text-signal">{p.date} · {p.read}</p>
      <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">{p.title}</h1>
      <div className="mt-8"><Md text={p.body} /></div>
    </article>
  );
}
