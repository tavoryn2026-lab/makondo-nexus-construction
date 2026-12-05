import type { ImageAsset } from "@/types/content";

/**
 * Image registry: every image used on the site, in one place.
 *
 * All entries are currently generated line-drawing placeholders (no
 * photographs), produced by scripts/placeholders/generate.py. To use real
 * photography, replace the file at the same path, update `alt`, `width` and
 * `height`, remove `isPlaceholder` and add a `credit` (and a CREDITS.md row).
 * Content files reference entries by key, so components never change.
 */
export const images = {
  // Page heroes
  homeHero: {
    src: "/images/hero/home.jpg",
    alt: "Placeholder line drawing: Home hero: building site at dusk",
    isPlaceholder: true,
    width: 2400,
    height: 1350,
  },
  aboutHero: {
    src: "/images/hero/about.jpg",
    alt: "Placeholder line drawing: About hero: project team reviewing plans",
    isPlaceholder: true,
    width: 2400,
    height: 1350,
  },
  servicesHero: {
    src: "/images/hero/services.jpg",
    alt: "Placeholder line drawing: Services hero: structure under construction",
    isPlaceholder: true,
    width: 2400,
    height: 1350,
  },
  processHero: {
    src: "/images/hero/process.jpg",
    alt: "Placeholder line drawing: Process hero: drawings and planning",
    isPlaceholder: true,
    width: 2400,
    height: 1350,
  },

  // Supporting images
  aboutOverview: {
    src: "/images/hero/about-overview.jpg",
    alt: "Placeholder line drawing: Company overview: site inspection",
    isPlaceholder: true,
    width: 1600,
    height: 1200,
  },

  // Services
  residential: {
    src: "/images/services/residential.jpg",
    alt: "Placeholder line drawing: Residential construction",
    isPlaceholder: true,
    width: 1600,
    height: 1067,
  },
  commercial: {
    src: "/images/services/commercial.jpg",
    alt: "Placeholder line drawing: Commercial construction",
    isPlaceholder: true,
    width: 1600,
    height: 1067,
  },
  renovations: {
    src: "/images/services/renovations.jpg",
    alt: "Placeholder line drawing: Renovations and extensions",
    isPlaceholder: true,
    width: 1600,
    height: 1067,
  },
  civil: {
    src: "/images/services/civil.jpg",
    alt: "Placeholder line drawing: Civil and structural works",
    isPlaceholder: true,
    width: 1600,
    height: 1067,
  },
  management: {
    src: "/images/services/management.jpg",
    alt: "Placeholder line drawing: Project and construction management",
    isPlaceholder: true,
    width: 1600,
    height: 1067,
  },
  designBuild: {
    src: "/images/services/design-build.jpg",
    alt: "Placeholder line drawing: Design-and-build coordination",
    isPlaceholder: true,
    width: 1600,
    height: 1067,
  },

  // Fictional projects: cover + one gallery image each
  kestrelCover: {
    src: "/images/projects/kestrel-lane/cover.jpg",
    alt: "Placeholder line drawing: Kestrel Lane extension (fictional)",
    isPlaceholder: true,
    width: 1600,
    height: 1200,
  },
  kestrelGallery1: {
    src: "/images/projects/kestrel-lane/gallery-1.jpg",
    alt: "Placeholder line drawing: Kestrel Lane: new structure (fictional)",
    isPlaceholder: true,
    width: 1600,
    height: 1067,
  },
  atlanticCover: {
    src: "/images/projects/atlantic-ridge/cover.jpg",
    alt: "Placeholder line drawing: Atlantic Ridge residence (fictional)",
    isPlaceholder: true,
    width: 1600,
    height: 1200,
  },
  atlanticGallery1: {
    src: "/images/projects/atlantic-ridge/gallery-1.jpg",
    alt: "Placeholder line drawing: Atlantic Ridge: living area (fictional)",
    isPlaceholder: true,
    width: 1600,
    height: 1067,
  },
  marulaCover: {
    src: "/images/projects/marula-junction/cover.jpg",
    alt: "Placeholder line drawing: Marula Junction retail centre (fictional)",
    isPlaceholder: true,
    width: 1600,
    height: 1200,
  },
  marulaGallery1: {
    src: "/images/projects/marula-junction/gallery-1.jpg",
    alt: "Placeholder line drawing: Marula Junction: concrete frame (fictional)",
    isPlaceholder: true,
    width: 1600,
    height: 1067,
  },
  jacarandaCover: {
    src: "/images/projects/jacaranda-house/cover.jpg",
    alt: "Placeholder line drawing: Jacaranda House fit-out (fictional)",
    isPlaceholder: true,
    width: 1600,
    height: 1200,
  },
  jacarandaGallery1: {
    src: "/images/projects/jacaranda-house/gallery-1.jpg",
    alt: "Placeholder line drawing: Jacaranda House: floor layout (fictional)",
    isPlaceholder: true,
    width: 1600,
    height: 1067,
  },
  ironwoodCover: {
    src: "/images/projects/ironwood-logistics/cover.jpg",
    alt: "Placeholder line drawing: Ironwood warehouse (fictional)",
    isPlaceholder: true,
    width: 1600,
    height: 1200,
  },
  ironwoodGallery1: {
    src: "/images/projects/ironwood-logistics/gallery-1.jpg",
    alt: "Placeholder line drawing: Ironwood: steel portal frame (fictional)",
    isPlaceholder: true,
    width: 1600,
    height: 1067,
  },
  riversideCover: {
    src: "/images/projects/riverside-stormwater/cover.jpg",
    alt: "Placeholder line drawing: Riverside stormwater upgrade (fictional)",
    isPlaceholder: true,
    width: 1600,
    height: 1200,
  },
  riversideGallery1: {
    src: "/images/projects/riverside-stormwater/gallery-1.jpg",
    alt: "Placeholder line drawing: Riverside: trench works (fictional)",
    isPlaceholder: true,
    width: 1600,
    height: 1067,
  },
} satisfies Record<string, ImageAsset>;

export type ImageKey = keyof typeof images;
