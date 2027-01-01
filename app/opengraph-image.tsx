import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/content/site";
export const alt = "Dishant Kushwaha: I build backends. My duck finds bugs.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
const asset = (name: string) => readFile(join(process.cwd(), "assets", name));
export default async function OgImage() {
  const [font, duck] = await Promise.all([asset("gelasio-700.ttf"), asset("og-duck.png")]);
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 24px 0 64px", background: "#fff5d7", color: "#052e23", fontFamily: "Gelasio" }}>
      <div style={{ display: "flex", flexDirection: "column", width: 680 }}>
        <div style={{ fontSize: 34 }}>{site.shortName}</div>
        <div style={{ fontSize: 66, lineHeight: 1.08, marginTop: 28 }}>I build backends.</div>
        <div style={{ fontSize: 66, lineHeight: 1.08, color: "#08744b" }}>My duck finds bugs.</div>
        <div style={{ fontSize: 25, color: "#495c52", marginTop: 32 }}>{`${site.positioning.join(". ")}.`}</div>
      </div>
      <img alt="" width={410} height={410} src={`data:image/png;base64,${duck.toString("base64")}`} />
    </div>, { ...size, fonts: [{ name: "Gelasio", data: font, weight: 700 as const, style: "normal" as const }] });
}
