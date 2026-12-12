import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "DesignPav — We design & build premium digital experiences";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/logo.svg"));
  const logoSrc = `data:image/svg+xml;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 80px",
          background:
            "radial-gradient(circle at 85% 15%, rgba(109,94,248,0.35) 0%, rgba(5,5,5,0) 45%), radial-gradient(circle at 10% 100%, rgba(193,239,24,0.12) 0%, rgba(5,5,5,0) 40%), #050505",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img> */}
        <img src={logoSrc} alt="" width={256} height={144} style={{ marginLeft: -48 }} />

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 72,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
            }}
          >
            <span>We Design &amp; Build</span>
            <span
              style={{
                backgroundImage: "linear-gradient(135deg, #6D5EF8 0%, #8A7CFF 40%, #c1ef18 100%)",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Premium Digital Experiences
            </span>
          </div>
          <div style={{ fontSize: 30, color: "#A1A1AA", maxWidth: 900 }}>
            Bespoke websites, scalable web apps and brand assets.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 26,
            color: "#A1A1AA",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: 24,
          }}
        >
          <span style={{ color: "#FFFFFF", fontWeight: 600 }}>designpav.in</span>
          <span style={{ color: "#c1ef18" }}>Start your project →</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
