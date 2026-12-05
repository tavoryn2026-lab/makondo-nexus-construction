import type { Metadata } from "next";
import { site } from "@/content/site";

/**
 * The generated share image (src/app/opengraph-image.tsx). Listed explicitly
 * because a page's own `openGraph` object replaces the inherited one,
 * including file-based images.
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
}: PageMetadataInput): Metadata {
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
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: title ? `${title} | ${site.name}` : site.name,
      description,
      images: [socialImage],
    },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
  };
}
