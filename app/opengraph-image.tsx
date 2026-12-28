import { ImageResponse } from "next/og";
import { profile } from "@/lib/data";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${profile.name} — Software Engineer & Backend Developer`;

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
          padding: "72px 84px",
          background:
            "radial-gradient(circle at 82% 18%, rgba(91,150,255,0.22), transparent 42%), radial-gradient(circle at 14% 88%, rgba(167,139,250,0.16), transparent 45%), #070b14",
          color: "#edf3fc",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: "-0.04em",
            }}
          >
            DS
          </div>
          <div
            style={{
              fontSize: 15,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#9caac2",
            }}
          >
            Portfolio / 2026
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 68, fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 1.05 }}>
            {profile.name}
          </div>
          <div
            style={{
              fontSize: 30,
              lineHeight: 1.35,
              maxWidth: 920,
              color: "#c7d5ec",
            }}
          >
            Building Software. Engineering Reliability. Automating the Future.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 14,
            borderTop: "1px solid rgba(148,163,184,0.2)",
            paddingTop: 28,
            fontSize: 18,
            color: "#9caac2",
          }}
        >
          <span>Software Engineer</span>
          <span>·</span>
          <span>Backend Developer</span>
          <span>·</span>
          <span>Cloud &amp; DevOps</span>
        </div>
      </div>
    ),
    size
  );
}
