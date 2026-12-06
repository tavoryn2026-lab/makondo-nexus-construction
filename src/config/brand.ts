/**
 * Brand configuration: the single place to swap placeholder branding for real
 * assets. See docs/BRAND-ASSETS.md for the full checklist.
 *
 * - logoMode "text" renders the coded wordmark (current placeholder).
 * - logoMode "image" renders the files in `logo` from /public/brand.
 */
export const brand = {
  logoMode: "text" as "text" | "image",
  logo: {
    /** Logo for dark backgrounds (header over hero, footer). */
    onDark: "/brand/logo-on-dark.svg",
    /** Logo for light backgrounds. */
    onLight: "/brand/logo-on-light.svg",
    width: 220,
    height: 48,
  },
  wordmark: {
    primary: "Makondo Nexus",
    secondary: "Pricing · Records",
  },
  /** Default social sharing image (1200 × 630). Generated in code until replaced. */
  ogImage: "/opengraph-image",
  themeColor: "#0a0b0d",
} as const;

export type BrandConfig = typeof brand;
