import type { ImageAsset } from "@/types/content";

/**
 * Image registry: every image used on the site, in one place.
 *
 * Both entries are generated placeholders (scripts/placeholders/generate.py)
 * until the company supplies real images and permission to use them. To
 * replace one, put the file at a new path, update `alt`, `width` and
 * `height` and remove `isPlaceholder`.
 */
export const images = {
  tenderDocuments: {
    src: "/images/placeholders/tender-documents.jpg",
    alt: "Placeholder line drawing of a bill of quantities and a pricing workbook",
    isPlaceholder: true,
    width: 2400,
    height: 1350,
  },
  directorPortrait: {
    src: "/images/placeholders/director.jpg",
    alt: "Placeholder outline where a photo of director Proud Makondo will go",
    isPlaceholder: true,
    width: 1200,
    height: 1500,
  },
} satisfies Record<string, ImageAsset>;
