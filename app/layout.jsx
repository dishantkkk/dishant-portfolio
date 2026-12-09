import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import CursorGlow from "@/components/CursorGlow";

const url = process.env.NEXT_PUBLIC_SITE_URL || "https://dishant-portfolio-kappa.vercel.app";
export const metadata = {
  metadataBase: new URL(url),
  title: { default: "Dishant Kumar Kushwaha – Backend Engineer", template: "%s · Dishant Kushwaha" },
  description: "Portfolio of Dishant Kumar Kushwaha, a backend engineer building Java and Spring Boot services, Kafka pipelines and Kubernetes deployments on AWS.",
  openGraph: { title: "Dishant Kumar Kushwaha – Backend Engineer", description: "Backend engineer. Java, Spring Boot, Kafka, Kubernetes, AWS.", type: "website", siteName: "Dishant Kushwaha" },
  twitter: { card: "summary_large_image" },
};
export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: [{ media: "(prefers-color-scheme: dark)", color: "#080d1a" }, { media: "(prefers-color-scheme: light)", color: "#f2f5fa" }] };

const themeScript = `try{var t=localStorage.getItem("theme");if(!t)t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Sora:wght@400;600;800&display=swap" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ScrollProgress /><CursorGlow /><Nav />
        <div className="relative z-10">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
