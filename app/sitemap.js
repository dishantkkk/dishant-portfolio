import { projects, posts } from "@/lib/data";
const base = process.env.NEXT_PUBLIC_SITE_URL || "https://dishant-portfolio-kappa.vercel.app";
export default function sitemap() {
  return ["", "/blog", "/resume", ...projects.map((p) => `/projects/${p.slug}`), ...posts.map((p) => `/blog/${p.slug}`)].map((u) => ({ url: base + u, lastModified: new Date() }));
}
