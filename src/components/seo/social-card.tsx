import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { socialImage } from "@/lib/seo";

/** Open Graph / Twitter card size recommended by both platforms. */
export const socialCardSize = { width: socialImage.width, height: socialImage.height };

export const socialCardAlt = socialImage.alt;

/**
 * The image shown when a page is shared. Generated at build time with the
 * built-in next/og (no extra dependency) and labelled as fictional, like
 * every other part of the site.
 */
export function renderSocialCard() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#1a1b1e",
        color: "#ffffff",
        padding: "72px 80px",
        borderTop: "16px solid #f26b1d",
      }}
    >
      <div
        style={{
          display: "flex",
          alignSelf: "flex-start",
          background: "#f26b1d",
          color: "#1a1b1e",
          fontSize: 28,
          fontWeight: 700,
          padding: "10px 20px",
          letterSpacing: 1,
        }}
      >
        FICTIONAL DEMONSTRATION WEBSITE
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.05 }}>{site.name}</div>
        <div style={{ fontSize: 36, marginTop: 24, color: "#d4d4d8" }}>{site.tagline}</div>
      </div>
      <div style={{ display: "flex", fontSize: 26, color: "#a1a1aa" }}>
        Residential and commercial construction, South Africa. Not a real company.
      </div>
    </div>,
    { ...socialCardSize },
  );
}
