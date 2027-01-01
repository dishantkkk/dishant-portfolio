import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Toast from "@/components/Toast";
import { site } from "@/content/site";

const sora = localFont({ src: "./fonts/sora-latin-wght-normal.woff2", variable: "--font-sora", weight: "100 800", display: "swap" });
const gelasio = localFont({ src: "./fonts/gelasio-latin-700-normal.woff2", variable: "--font-display", weight: "700", display: "swap" });
const mono = localFont({ src: "./fonts/jetbrains-mono-latin-wght-normal.woff2", variable: "--font-mono", weight: "100 800", display: "swap", preload: false });

const title = `${site.shortName}, Backend Engineer in Bengaluru`;
const description = "Software Engineer II at JPMorganChase building Java, Spring Boot, Kafka and Kubernetes systems. Case studies, an interactive system design playground and videos on the tech behind everyday apps.";
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.shortName}` },
  description,
  alternates: { canonical: "/" },
  authors: [{ name: site.name, url: site.url }],
  openGraph: { title, description, type: "website", siteName: site.shortName, url: "/", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { viewportFit: "cover", themeColor: [{ media: "(prefers-color-scheme: dark)", color: "#041c15" }, { media: "(prefers-color-scheme: light)", color: "#fff5d7" }] };

const themeScript = `try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" data-scroll-behavior="smooth" className={`${sora.variable} ${gelasio.variable} ${mono.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body><Nav /><main id="main" tabIndex={-1} className="outline-none">{children}</main><Footer /><Toast /></body>
    </html>
  );
}
