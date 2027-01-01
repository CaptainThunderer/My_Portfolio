import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — EARTH-616 Developer Portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#101116",
          color: "#F3F1EB",
          padding: "64px",
          border: "8px solid #E52B43",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "20px",
            letterSpacing: "4px",
            color: "#E52B43",
            fontWeight: 700,
          }}
        >
          EARTH-616 // DEVELOPER PROFILE
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "76px",
              fontWeight: 900,
              lineHeight: 1.02,
              textTransform: "uppercase",
              letterSpacing: "2px",
            }}
          >
            {profile.name}
          </div>
          <div style={{ fontSize: "28px", color: "#1676D2", fontWeight: 700 }}>
            {profile.positioning}
          </div>
          <div style={{ fontSize: "24px", color: "#b9bcc8", maxWidth: "900px" }}>
            {profile.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "18px",
            color: "#b9bcc8",
            borderTop: "2px solid rgba(243,241,235,0.2)",
            paddingTop: "20px",
          }}
        >
          <span>NEUROVERSE · AI SUITE · SMARTZERO · EVENTOS · RAILMIND AI</span>
          <span>github.com/CaptainThunderer</span>
        </div>
      </div>
    ),
    size
  );
}
