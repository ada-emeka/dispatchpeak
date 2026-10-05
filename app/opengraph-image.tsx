import { ImageResponse } from "next/og";

export const alt = "DispatchPeak — Remote Dispatch Services";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "linear-gradient(140deg,#0c1a2e,#1e40af)", color: "white" }}>
        <div style={{ fontSize: 64, fontWeight: 800, display: "flex" }}>Dispatch<span style={{ color: "#f97316" }}>Peak</span></div>
        <div style={{ fontSize: 56, fontWeight: 800, marginTop: 24, lineHeight: 1.15 }}>Never miss a service call again.</div>
        <div style={{ fontSize: 30, marginTop: 24, color: "rgba(255,255,255,0.75)" }}>Remote dispatchers for home service businesses</div>
      </div>
    ),
    size,
  );
}
