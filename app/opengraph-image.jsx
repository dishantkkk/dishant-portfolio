import { ImageResponse } from "next/og";
export const alt = "Dishant Kumar Kushwaha – Backend Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#080d1a", color: "#e8eefb" }}>
        <div style={{ fontSize: 30, color: "#ffb454" }}>dishantkkk.vercel.app</div>
        <div style={{ fontSize: 96, fontWeight: 800, marginTop: 20, lineHeight: 1.05 }}>Dishant Kumar Kushwaha</div>
        <div style={{ fontSize: 40, marginTop: 24, color: "#6e8dff" }}>Backend engineer. Java, Kafka, Kubernetes, AWS.</div>
      </div>
    ),
    size
  );
}
