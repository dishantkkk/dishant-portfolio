import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Md from "@/components/Md";
import CopyButton from "@/components/CopyButton";
import JsonLd from "@/components/JsonLd";
import { Back } from "@/components/Icons";
import { site } from "@/content/site";
import { headings, posts } from "@/lib/posts";
import { longDate } from "@/lib/dates";
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));
const find = async (params: P["params"]) => { const { slug } = await params; return posts.find((x) => x.slug === slug); };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = await find(params);
  return p ? { title: p.title, description: p.summary, keywords: p.tags, alternates: { canonical: `/blog/${p.slug}` }, openGraph: { type: "article", title: p.title, description: p.summary, publishedTime: p.date, url: `/blog/${p.slug}`, authors: [site.name] } } : {};
}
export default async function PostPage({ params }: P) {
  const p = await find(params);
  if (!p) notFound();
  const toc = headings(p.body), url = `${site.url}/blog/${p.slug}`;
  const related = posts.filter((x) => x.slug !== p.slug).map((x) => ({ x, n: x.tags.filter((t) => p.tags.includes(t)).length + (x.category === p.category ? 1 : 0) })).sort((a, b) => b.n - a.n).slice(0, 2);
  return (
    <article className="wrap pb-24 pt-28">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.summary, datePublished: p.date, keywords: p.tags.join(", "), url, mainEntityOfPage: url, author: { "@type": "Person", name: site.name, url: site.url } }} />
      <Link href="/blog" className="inline-flex min-h-[44px] items-center gap-2 text-sm text-muted hover:text-accent"><Back /> All notes</Link>
      <h1 className="mt-5 max-w-3xl text-balance text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">{p.title}</h1>
      <p className="mt-4 text-sm text-muted">{longDate(p.date)}, {p.minutes} min read, {p.category}</p>
      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_14rem] lg:gap-16">
        <aside className="lg:order-2"><nav aria-label="On this page" className="lg:sticky lg:top-24"><p className="text-sm font-semibold">On this page</p><ul className="mt-2 text-sm text-muted">{toc.map((h) => <li key={h.id}><a href={`#${h.id}`} className="block py-1.5 hover:text-accent">{h.text}</a></li>)}</ul></nav></aside>
        <div className="min-w-0">
          <Md text={p.body} />
          <p className="mt-10 text-sm text-muted">Tagged {p.tags.join(", ")}</p>
          <div className="mt-3 flex flex-wrap gap-3"><a className="btn" target="_blank" rel="noreferrer" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}>Share on LinkedIn</a><CopyButton className="btn" label="Copy link" done="Link copied." /></div>
        </div>
      </div>
      {related.length > 0 && <aside className="mt-16 border-t border-line pt-8"><h2 className="text-xl font-bold">Read next</h2><ul className="mt-3">{related.map(({ x }) => <li key={x.slug}><Link href={`/blog/${x.slug}`} className="link inline-block py-2">{x.title}</Link></li>)}</ul></aside>}
    </article>
  );
}
