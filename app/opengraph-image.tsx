import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Ahmad Imran, Agentic AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Generates the Open Graph card: hero headline on --bg with the amber accent phrase.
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
          padding: "72px 80px",
          backgroundColor: "#08090A",
          color: "#F2F0EB",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 22,
            color: "rgba(255, 255, 255, 0.68)",
            letterSpacing: "0.02em",
          }}
        >
          AHMAD IMRAN / AGENTIC AI ENGINEER
        </div>

        <div
          style={{
            fontSize: 64,
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
            display: "flex",
            flexWrap: "wrap",
          }}
        >
          <span>I build systems that know when to ask, decide, and&nbsp;</span>
          <span style={{ color: "#F5A524" }}>hand over.</span>
        </div>

        <div
          style={{
            fontSize: 22,
            color: "rgba(255, 255, 255, 0.48)",
          }}
        >
          ahmadimran.vercel.app
        </div>
      </div>
    ),
    { ...size }
  );
}
