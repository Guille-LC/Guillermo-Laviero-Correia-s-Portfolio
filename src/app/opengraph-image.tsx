import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

// Imagen que se muestra al compartir el link en LinkedIn, X, WhatsApp, etc.
export const alt = `${siteConfig.name} - ${siteConfig.role}`;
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
          justifyContent: "center",
          padding: "80px",
          background: "#0a0a0a",
          color: "#ededed",
        }}
      >
        <div style={{ display: "flex", fontSize: 32, color: "#34d399", marginBottom: 24 }}>
          {"<portafolio />"}
        </div>
        <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1.1 }}>
          {siteConfig.name}
        </div>
        <div style={{ display: "flex", fontSize: 44, color: "#a1a1aa", marginTop: 24 }}>
          {siteConfig.role}
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#a1a1aa", marginTop: 48 }}>
          TypeScript · React · Next.js · Node.js
        </div>
      </div>
    ),
    size,
  );
}
