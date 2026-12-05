import type { ImageAsset } from "@/types/content";

/**
 * Image registry: every photograph used on the site, in one place.
 * Content files reference these entries by key, so replacing placeholder
 * photography means updating this file (and public/images), not components.
 * Credits are listed again in public/images/CREDITS.md.
 */
export const images = {
  // Page heroes
  homeHero: { src: "/images/hero/home.jpg", alt: "", width: 2400, height: 1350 },
  aboutHero: { src: "/images/hero/about.jpg", alt: "", width: 2400, height: 1350 },
  servicesHero: { src: "/images/hero/services.jpg", alt: "", width: 2400, height: 1350 },
  processHero: { src: "/images/hero/process.jpg", alt: "", width: 2400, height: 1350 },

  // Supporting images
  aboutOverview: { src: "/images/hero/about-overview.jpg", alt: "", width: 1600, height: 1200 },

  // Services
  residential: { src: "/images/services/residential.jpg", alt: "", width: 1600, height: 1067 },
  commercial: { src: "/images/services/commercial.jpg", alt: "", width: 1600, height: 1067 },
  renovations: { src: "/images/services/renovations.jpg", alt: "", width: 1600, height: 1067 },
  civil: { src: "/images/services/civil.jpg", alt: "", width: 1600, height: 1067 },
  management: { src: "/images/services/management.jpg", alt: "", width: 1600, height: 1067 },
  designBuild: { src: "/images/services/design-build.jpg", alt: "", width: 1600, height: 1067 },

  // Fictional projects: cover + one gallery image each
  kestrelCover: {
    src: "/images/projects/kestrel-lane/cover.jpg",
    alt: "",
    width: 1600,
    height: 1200,
  },
  kestrelGallery1: {
    src: "/images/projects/kestrel-lane/gallery-1.jpg",
    alt: "",
    width: 1600,
    height: 1067,
  },
  atlanticCover: {
    src: "/images/projects/atlantic-ridge/cover.jpg",
    alt: "",
    width: 1600,
    height: 1200,
  },
  atlanticGallery1: {
    src: "/images/projects/atlantic-ridge/gallery-1.jpg",
    alt: "",
    width: 1600,
    height: 1067,
  },
  marulaCover: {
    src: "/images/projects/marula-junction/cover.jpg",
    alt: "",
    width: 1600,
    height: 1200,
  },
  marulaGallery1: {
    src: "/images/projects/marula-junction/gallery-1.jpg",
    alt: "",
    width: 1600,
    height: 1067,
  },
  jacarandaCover: {
    src: "/images/projects/jacaranda-house/cover.jpg",
    alt: "",
    width: 1600,
    height: 1200,
  },
  jacarandaGallery1: {
    src: "/images/projects/jacaranda-house/gallery-1.jpg",
    alt: "",
    width: 1600,
    height: 1067,
  },
  ironwoodCover: {
    src: "/images/projects/ironwood-logistics/cover.jpg",
    alt: "",
    width: 1600,
    height: 1200,
  },
  ironwoodGallery1: {
    src: "/images/projects/ironwood-logistics/gallery-1.jpg",
    alt: "",
    width: 1600,
    height: 1067,
  },
  riversideCover: {
    src: "/images/projects/riverside-stormwater/cover.jpg",
    alt: "",
    width: 1600,
    height: 1200,
  },
  riversideGallery1: {
    src: "/images/projects/riverside-stormwater/gallery-1.jpg",
    alt: "",
    width: 1600,
    height: 1067,
  },
} satisfies Record<string, ImageAsset>;

export type ImageKey = keyof typeof images;
