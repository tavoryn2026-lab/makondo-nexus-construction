import type { AboutContent } from "@/types/content";
import { images } from "./images";

/**
 * About page content. Makondo Nexus Construction is fictional: this page
 * describes intentions and commitments only. It must not claim history,
 * certifications, registrations, awards, client lists or statistics.
 */
export const about: AboutContent = {
  hero: {
    eyebrow: "About",
    title: "A construction partner built on planning, safety and trust",
    intro:
      "Makondo Nexus Construction is a fictional South African construction company, created to demonstrate how a modern contractor could present itself online.",
    image: images.aboutHero,
  },
  overview: {
    eyebrow: "Company overview",
    title: "Building and civil engineering for homes, businesses and communities",
    body: [
      "The company is presented as a general building and civil engineering contractor serving residential and commercial clients. Its services cover new homes, extensions and renovations, commercial buildings, civil works, project management and design-and-build coordination.",
      "The idea behind the business is simple: most construction problems come from poor planning and poor communication. Makondo Nexus is designed around doing both well, so clients get the building they expected, on the timeline and budget they agreed.",
      "All people, projects and details on this website are fictional placeholders.",
    ],
    image: images.aboutOverview,
  },
  mission: {
    title: "Mission",
    body: "To plan and build safe, durable and well-made spaces for South African homes and businesses, with honest pricing and clear communication at every stage.",
  },
  vision: {
    title: "Vision",
    body: "To be the construction partner clients recommend because the experience was as good as the building: well planned, respectful and free of surprises.",
  },
  values: {
    eyebrow: "Values",
    title: "What guides our work",
    intro: "Five values shape how the company is designed to plan, build and work with people.",
    items: [
      {
        title: "Safety",
        description:
          "Every person on site goes home safely. Risks are identified and managed before work starts, not after something goes wrong.",
      },
      {
        title: "Integrity",
        description:
          "We say what we will do and do what we say. Prices, programmes and problems are communicated honestly.",
      },
      {
        title: "Craftsmanship",
        description:
          "Attention to detail in every phase, from setting out to the final coat of paint.",
      },
      {
        title: "Sustainability",
        description:
          "Sensible material choices, less waste on site and designs that are ready for solar power and water saving.",
      },
      {
        title: "Community",
        description:
          "Respect for neighbours and local communities, with tidy sites, agreed working hours and local suppliers where practical.",
      },
    ],
  },
  commitments: {
    eyebrow: "Safety and quality",
    title: "Our commitments on safety and quality",
    intro:
      "These are commitments a real contractor would make and be able to evidence. As a fictional company, Makondo Nexus holds no certifications or registrations.",
    items: [
      {
        title: "Site-specific safety plans",
        description:
          "A health and safety plan for each site, in line with the Construction Regulations, with daily briefings and regular inspections.",
      },
      {
        title: "Stage inspections",
        description:
          "Quality checks at critical stages such as foundations, structure, roof and services, before work is covered up.",
      },
      {
        title: "Qualified subcontractors",
        description:
          "Specialist trades such as electrical and plumbing work carried out by appropriately qualified and registered people.",
      },
      {
        title: "Complete handover",
        description:
          "Compliance certificates, warranties and maintenance information collected and handed over at completion.",
      },
    ],
  },
  areas: {
    eyebrow: "Where we work",
    title: "Service areas",
    intro:
      "The provinces listed are placeholders for demonstration. A real company would list the areas it serves.",
  },
  cta: {
    eyebrow: "Work with us",
    title: "Start a conversation",
    description:
      "Whether your project is a single room or a new building, we would like to hear about it.",
    primary: { label: "Start a conversation", href: "/contact" },
    secondary: { label: "View our services", href: "/services" },
  },
};
