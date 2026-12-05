import type { Project, ProjectsPageContent } from "@/types/content";
import { images } from "./images";

/**
 * FICTIONAL DEMONSTRATION PROJECTS.
 *
 * None of these projects exist. Names, clients, figures and outcomes are
 * invented to demonstrate the portfolio layout. Town and province names are
 * used only to show South African context. Every entry must keep
 * `isFictional: true`; the type system and content tests enforce it.
 */
export const projects: Project[] = [
  {
    slug: "kestrel-lane-family-home-extension",
    title: "Kestrel Lane family home extension",
    isFictional: true,
    sector: "residential",
    location: { town: "Johannesburg North", province: "Gauteng" },
    summary:
      "A double-storey extension adding a family room, two bedrooms and a covered patio to a 1980s house, built while the family lived at home.",
    brief:
      "The fictional clients needed more space for a growing family without moving house. The new rooms had to match the existing brickwork and roof pitch, and the kitchen had to stay usable for most of the build.",
    solution: [
      "Phased the work so the existing kitchen stayed in use until the final two weeks.",
      "Built the new structure behind a weatherproof screen before breaking through into the house.",
      "Matched the face brick and concrete roof tiles to the original house.",
      "Added a covered patio linking the family room to the garden.",
    ],
    specs: {
      areaM2: 145,
      budgetZAR: 3_850_000,
      durationMonths: 7,
      services: ["renovations-and-extensions", "residential-construction"],
    },
    coverImage: images.kestrelCover,
    gallery: [images.kestrelGallery1],
    featured: true,
  },
  {
    slug: "atlantic-ridge-coastal-residence",
    title: "Atlantic Ridge coastal residence",
    isFictional: true,
    sector: "residential",
    location: { town: "Langebaan", province: "Western Cape" },
    summary:
      "A new four-bedroom coastal home designed for wind, salt air and sea views, with off-grid-ready electrical and water systems.",
    brief:
      "The fictional owners wanted a low-maintenance holiday home that could become a permanent residence. The exposed site called for careful detailing against wind-driven rain and corrosion.",
    solution: [
      "Coordinated the design team through a design-and-build contract.",
      "Specified marine-grade fixings, coated aluminium windows and a sealed render system.",
      "Installed rainwater harvesting tanks and solar-ready electrical distribution.",
      "Orientated living areas to frame the view while sheltering the patio from the prevailing wind.",
    ],
    specs: {
      areaM2: 420,
      budgetZAR: 14_600_000,
      durationMonths: 16,
      services: ["design-and-build-coordination", "residential-construction"],
    },
    coverImage: images.atlanticCover,
    gallery: [images.atlanticGallery1],
    featured: true,
  },
  {
    slug: "marula-junction-retail-centre",
    title: "Marula Junction retail centre",
    isFictional: true,
    sector: "commercial",
    location: { town: "Ballito", province: "KwaZulu-Natal" },
    summary:
      "A two-level neighbourhood retail centre with ground-floor shops, first-floor offices and 180 parking bays.",
    brief:
      "The fictional developer needed the centre open before the December trading season, with anchor tenant spaces handed over early for their own fit-out.",
    solution: [
      "Split the programme so anchor tenant shells were completed eight weeks before the rest of the centre.",
      "Used a reinforced concrete frame with precast stair cores to speed up the structure.",
      "Coordinated mechanical, electrical and fire services through weekly design team meetings.",
      "Completed parking, landscaping and signage foundations in parallel with interior works.",
    ],
    specs: {
      areaM2: 3_200,
      budgetZAR: 68_000_000,
      durationMonths: 20,
      services: ["commercial-construction", "project-and-construction-management"],
    },
    coverImage: images.marulaCover,
    gallery: [images.marulaGallery1],
    featured: true,
  },
  {
    slug: "jacaranda-house-office-fit-out",
    title: "Jacaranda House office fit-out",
    isFictional: true,
    sector: "commercial",
    location: { town: "Pretoria", province: "Gauteng" },
    summary:
      "A full interior fit-out of two office floors, with open-plan workspaces, meeting rooms and a staff kitchen.",
    brief:
      "The fictional tenant had a fixed lease start date and needed a modern, flexible workplace delivered within five months, while other tenants continued working in the building.",
    solution: [
      "Agreed after-hours windows with building management for noisy work and deliveries.",
      "Installed demountable partitions so meeting rooms can be reconfigured later.",
      "Upgraded lighting to LED with occupancy sensors.",
      "Coordinated data cabling and audio-visual installers to finish in time for move-in.",
    ],
    specs: {
      areaM2: 1_150,
      budgetZAR: 9_200_000,
      durationMonths: 5,
      services: ["renovations-and-extensions", "commercial-construction"],
    },
    coverImage: images.jacarandaCover,
    gallery: [images.jacarandaGallery1],
  },
  {
    slug: "ironwood-logistics-warehouse",
    title: "Ironwood logistics warehouse",
    isFictional: true,
    sector: "commercial",
    location: { town: "Kempton Park", province: "Gauteng" },
    summary:
      "A steel-framed distribution warehouse with a high-bay storage area, loading docks and a two-storey office block.",
    brief:
      "The fictional logistics operator needed a large, column-free storage area, a heavy-duty floor slab and enough dock doors to handle peak-season volumes.",
    solution: [
      "Built a portal-frame steel structure with a clear internal height of 12 metres.",
      "Cast a jointless, steel-fibre reinforced floor slab for racking and forklifts.",
      "Installed eight dock levellers and two drive-in ramps.",
      "Designed the roof for future solar panels and rainwater collection.",
    ],
    specs: {
      areaM2: 8_500,
      budgetZAR: 54_000_000,
      durationMonths: 14,
      services: ["commercial-construction", "civil-and-structural-works"],
    },
    coverImage: images.ironwoodCover,
    gallery: [images.ironwoodGallery1],
  },
  {
    slug: "riverside-stormwater-upgrade",
    title: "Riverside stormwater upgrade",
    isFictional: true,
    sector: "civil",
    location: { town: "Pietermaritzburg", province: "KwaZulu-Natal" },
    summary:
      "Replacement of undersized stormwater pipes and culverts along a residential corridor that flooded during heavy summer storms.",
    brief:
      "The fictional client needed the drainage capacity increased with minimal disruption to residents, schools and traffic, and the work finished before the next rainy season.",
    solution: [
      "Installed larger precast concrete pipes and box culverts to the engineer's design.",
      "Worked in short sections with temporary traffic management and clear access for residents.",
      "Protected the outlet with gabion walls to prevent erosion of the riverbank.",
      "Reinstated roads, kerbs and sidewalks section by section as each length was completed.",
    ],
    specs: {
      budgetZAR: 21_500_000,
      durationMonths: 10,
      services: ["civil-and-structural-works", "project-and-construction-management"],
    },
    coverImage: images.riversideCover,
    gallery: [images.riversideGallery1],
  },
];

export const projectsPage: ProjectsPageContent = {
  hero: {
    eyebrow: "Projects",
    title: "A portfolio of fictional demonstration projects",
    intro:
      "Six illustrative projects show the kind of residential, commercial and civil work Makondo Nexus Construction is designed to present. None of them are real.",
    image: images.ironwoodCover,
  },
  notice:
    "Every project on this page is a fictional demonstration. Names, clients, budgets, timelines and outcomes are invented, and the photographs are free-licence stock images that do not show work by this company.",
  cta: {
    eyebrow: "Your project",
    title: "Planning something similar?",
    description:
      "Share a few details about your site, timeline and budget and we will explain how we would approach it.",
    primary: { label: "Plan a similar project", href: "/contact" },
  },
};

export const sectorLabels = {
  residential: "Residential",
  commercial: "Commercial",
  civil: "Civil",
} as const;

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export const featuredProjects = projects.filter((project) => project.featured);
