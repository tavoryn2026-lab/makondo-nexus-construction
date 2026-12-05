import type { Metadata } from "next";
import { site } from "@/content/site";

/**
 * The site-wide share image (src/app/opengraph-image.tsx). Listed explicitly
 * because a page's own `openGraph` object replaces the inherited one,
 * including file-based images. Pages with their own opengraph-image.tsx pass
 * `shareImage` so their per-page card is used instead.
 */
export const socialImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${site.name}: construction tender pricing, BOQ reviews and business records (redesign preview)`,
};

interface PageMetadataInput {
  title?: string;
  description?: string;
  /** Route path starting with "/", used for the canonical URL. */
  path: string;
  noIndex?: boolean;
  /** Set when the route has its own opengraph-image.tsx: the card's label and title. */
  shareImage?: { label: string; title: string };
}

/** Alt text for a per-page share card. Shared with each opengraph-image.tsx. */
export function pageShareAlt(label: string, title: string) {
  return `${label} | ${site.name}: ${title} (redesign preview)`;
}

/**
 * Build consistent per-page metadata: title, description, canonical URL,
 * Open Graph and Twitter cards. Every page calls this from `metadata` or
 * `generateMetadata`.
 */
export function buildMetadata({
  title,
  description = site.description,
  path,
  noIndex = site.noIndex,
  shareImage,
}: PageMetadataInput): Metadata {
  const image = shareImage
    ? {
        ...socialImage,
        url: `${path}/opengraph-image`,
        alt: pageShareAlt(shareImage.label, shareImage.title),
      }
    : socialImage;
  return {
    // Omit `title` when not given, so the root layout's default title applies.
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      title: title ? `${title} | ${site.name}` : site.name,
      description,
      url: path,
      siteName: site.name,
      locale: "en_ZA",
      type: "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: title ? `${title} | ${site.name}` : site.name,
      description,
      images: [image],
    },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
  };
}
