import { ImageResponse } from "next/og";
import { siteConfig } from "@/config";
import { getWriteups } from "@/lib/writeups";

export const alt = siteConfig.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Share card generated at build time. It reuses the site palette
 * (near-black background, electric blue accent, monospace type) so a shared
 * link looks like the site.
 */
export default function Image() {
  const articleCount = getWriteups().length;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#05070F",
          padding: "72px",
          fontFamily: "monospace",
          color: "#E8EDF8",
          borderTop: "10px solid #7A9BFF",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "14px",
              height: "14px",
              borderRadius: "50%",
              background: "#7A9BFF",
            }}
          />
          <div style={{ fontSize: 26, color: "#8A94AB", letterSpacing: "0.15em" }}>
            PORTFOLIO · BLOG · DOSSIER
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div style={{ fontSize: 104, fontWeight: 700, lineHeight: 1.05 }}>
            {siteConfig.name}
          </div>
          <div
            style={{
              fontSize: 30,
              color: "#E8EDF8",
              opacity: 0.78,
              lineHeight: 1.4,
              maxWidth: "900px",
            }}
          >
            {siteConfig.description}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 24,
            color: "#8A94AB",
            borderTop: "1px solid #1C2740",
            paddingTop: "28px",
          }}
        >
          <span>{siteConfig.author.name}</span>
          <span>{articleCount} archived article{articleCount === 1 ? "" : "s"}</span>
        </div>
      </div>
    ),
    size
  );
}
