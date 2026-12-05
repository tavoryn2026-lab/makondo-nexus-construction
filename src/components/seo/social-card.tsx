import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { socialImage } from "@/lib/seo";

/** Open Graph / Twitter card size recommended by both platforms. */
export const socialCardSize = { width: socialImage.width, height: socialImage.height };

export const socialCardAlt = socialImage.alt;

/**
 * The image shown when a page is shared. Generated at build time with the
 * built-in next/og (no extra dependency) and labelled as a redesign
 * preview until the owner approves a launch.
 */
export function renderSocialCard(page?: { eyebrow: string; title: string }) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#0a0b0d",
        color: "#ffffff",
        padding: "72px 80px",
        borderTop: "16px solid #c2f14b",
      }}
    >
      <div
        style={{
          display: "flex",
          alignSelf: "flex-start",
          background: "#c2f14b",
          color: "#0a0b0d",
          fontSize: 28,
          fontWeight: 700,
          padding: "10px 20px",
          letterSpacing: 1,
        }}
      >
        REDESIGN PREVIEW
      </div>
      {page ? (
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 30, color: "#c2f14b", letterSpacing: 2 }}>
            {page.eyebrow.toUpperCase()}
          </div>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.08, marginTop: 20 }}>
            {page.title}
          </div>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.05 }}>{site.name}</div>
          <div style={{ fontSize: 36, marginTop: 24, color: "#dcdfe3" }}>{site.tagline}</div>
        </div>
      )}
      <div style={{ display: "flex", fontSize: 26, color: "#9aa0a9" }}>
        {page
          ? `${site.name} · Tender pricing, BOQ reviews and business records`
          : "Construction tender pricing, BOQ reviews and business records · South Africa"}
      </div>
    </div>,
    { ...socialCardSize },
  );
}
