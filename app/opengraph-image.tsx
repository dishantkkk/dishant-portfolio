import { ImageResponse } from "next/og";
import { site } from "@/content/site";
export const alt = "Dishant Kushwaha: You click a button. I handle everything that happens next.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
const bars: [number, number, string][] = [[0, 90, "#7d99ff"], [90, 150, "#7d99ff"], [240, 800, "#46568f"], [280, 730, "#46568f"], [320, 30, "#ffb454"], [360, 600, "#ffb454"]];
export default function OgImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#080d1a", color: "#e8eefb" }}>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 34 }}>{site.shortName}</div>
        <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.12, marginTop: 24, maxWidth: 980 }}>You click a button. I handle everything that happens next.</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", position: "relative", height: 130 }}>
        {bars.map(([x, w, c], i) => <div key={i} style={{ position: "absolute", left: x, top: i * 22, width: w, height: 12, borderRadius: 3, background: c }} />)}
      </div>
      <div style={{ fontSize: 28, color: "#9eabc7" }}>{`${site.positioning.join(". ")}.`}</div>
    </div>, size);
}
