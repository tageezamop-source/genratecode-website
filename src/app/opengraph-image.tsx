import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#f8fafc",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -160,
            left: "50%",
            transform: "translateX(-50%)",
            width: 680,
            height: 680,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(3,105,161,0.14) 0%, rgba(3,105,161,0) 70%)",
            display: "flex",
          }}
        />
        <div
          style={{
            fontSize: 15,
            fontWeight: 600,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#0369a1",
            display: "flex",
          }}
        >
          AI-Powered Software Development
        </div>
        <div
          style={{
            marginTop: 20,
            fontSize: 80,
            fontWeight: 700,
            letterSpacing: -2,
            color: "#0f172a",
            display: "flex",
          }}
        >
          Genrate Code
        </div>
        <div
          style={{
            marginTop: 20,
            fontSize: 26,
            color: "#64748b",
            display: "flex",
          }}
        >
          {siteConfig.tagline}
        </div>
      </div>
    ),
    { ...size }
  );
}
