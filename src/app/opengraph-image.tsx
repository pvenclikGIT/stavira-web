import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/config";

export const runtime = "edge";
export const alt = siteConfig.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#1C1A16",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "flex-end",
          padding: "80px",
          position: "relative",
        }}
      >
        {/* Accent bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "4px",
            background: "#C4521A",
          }}
        />

        {/* Stats row */}
        <div
          style={{
            position: "absolute",
            top: "80px",
            right: "80px",
            display: "flex",
            gap: "32px",
          }}
        >
          {["15+ let", "400+ projektů", "98% spokojených"].map((stat) => (
            <div
              key={stat}
              style={{
                padding: "12px 20px",
                background: "rgba(255,255,255,0.06)",
                borderRadius: "12px",
                color: "rgba(255,255,255,0.6)",
                fontSize: "14px",
                fontWeight: "500",
              }}
            >
              {stat}
            </div>
          ))}
        </div>

        {/* Logo */}
        <div
          style={{
            fontSize: "20px",
            color: "rgba(255,255,255,0.4)",
            letterSpacing: "0.1em",
            marginBottom: "24px",
            fontWeight: "600",
          }}
        >
          STAVIRA.
        </div>

        {/* Headline */}
        <div
          style={{
            fontSize: "64px",
            fontWeight: "700",
            color: "white",
            lineHeight: 1.05,
            maxWidth: "800px",
          }}
        >
          {siteConfig.tagline}
        </div>

        {/* Subtitle */}
        <div
          style={{
            marginTop: "20px",
            fontSize: "22px",
            color: "rgba(255,255,255,0.5)",
            maxWidth: "600px",
          }}
        >
          Rekonstrukce, klempířství, obklady — Praha a okolí
        </div>

        {/* CTA pill */}
        <div
          style={{
            marginTop: "36px",
            padding: "14px 28px",
            background: "#C4521A",
            borderRadius: "100px",
            color: "white",
            fontSize: "18px",
            fontWeight: "600",
          }}
        >
          {siteConfig.url.replace("https://www.", "")}
        </div>
      </div>
    ),
    { ...size },
  );
}
