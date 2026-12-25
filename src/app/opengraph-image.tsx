import { ImageResponse } from "next/og";

export const alt =
  "Prabhat Kanti Pandit — Senior Associate (Assistant Manager) & Full-Stack AI Engineer";
export const size = {
  width: 1200,
  height: 630,
};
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
          padding: "64px",
          background:
            "linear-gradient(135deg, #060913 0%, #1e1b4b 55%, #0f172a 100%)",
          color: "#f8fafc",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "22px",
            fontWeight: 700,
            color: "#38bdf8",
          }}
        >
          <span>Senior Associate (Assistant Manager) @ PwC India</span>
          <span>•</span>
          <span>7+ Years Experience</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            Prabhat Kanti Pandit
          </div>
          <div
            style={{
              fontSize: "30px",
              fontWeight: 500,
              color: "#cbd5e1",
              maxWidth: "960px",
            }}
          >
            Full-Stack, Mobile &amp; AI Engineer — React, Next.js, TypeScript,
            Node.js, Python, React Native, Flutter &amp; Obsidian AI
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(148, 163, 184, 0.25)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#94a3b8",
          }}
        >
          <span>Kolkata, India</span>
          <span>Claude AI &amp; Google Cloud Certified</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
