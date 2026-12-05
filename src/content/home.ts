import type { HomeContent } from "@/types/content";
import { images } from "./images";

export const home: HomeContent = {
  hero: {
    eyebrow: "Residential and commercial construction",
    title: "Built with precision. Delivered with integrity.",
    intro:
      "Makondo Nexus Construction plans and builds homes, workplaces and infrastructure across South Africa, with clear programmes, honest pricing and careful workmanship.",
    image: images.homeHero,
    primaryCta: { label: "Request a quote", href: "/contact" },
    secondaryCta: { label: "View our services", href: "/services" },
  },
  intro: {
    eyebrow: "Who we are",
    title: "One accountable team, from first sketch to final handover",
    body: [
      "Makondo Nexus Construction is a fictional South African building and civil engineering contractor, created to demonstrate this website.",
      "The company is presented as a partner for home owners, businesses and developers who want their project planned properly, built safely and handed over without surprises.",
    ],
    image: images.aboutOverview,
    cta: { label: "More about the company", href: "/about" },
  },
  audiences: [
    {
      audience: "residential",
      title: "For home owners",
      description:
        "New homes, extensions and renovations planned around your family, your budget and the way you live.",
      points: [
        "Clear, itemised quotations in rand",
        "A programme you can plan around",
        "Respect for your home and neighbours",
      ],
      cta: { label: "Residential services", href: "/services#residential-construction" },
      image: images.residential,
    },
    {
      audience: "commercial",
      title: "For businesses and developers",
      description:
        "Offices, retail, industrial and mixed-use buildings delivered to programme, specification and budget.",
      points: [
        "Pre-construction planning and value engineering",
        "Monthly cost and progress reporting",
        "Coordinated professional team and subcontractors",
      ],
      cta: { label: "Commercial services", href: "/services#commercial-construction" },
      image: images.commercial,
    },
  ],
  services: {
    eyebrow: "Services",
    title: "Construction and engineering services",
    intro:
      "Six service areas covering every stage of building, from groundworks to final finishes.",
  },
  projects: {
    eyebrow: "Projects",
    title: "Featured projects",
    intro:
      "Fictional demonstration projects that show how residential, commercial and civil work would be presented.",
  },
  process: {
    eyebrow: "Process",
    title: "How a project comes together",
    intro: "A clear, staged process so you always know what is happening and what comes next.",
  },
  principles: {
    eyebrow: "Our approach",
    title: "Why work with us",
    intro:
      "The principles the company is built around. They describe how we intend to work, not achievements or statistics.",
    items: [
      {
        title: "Safety first, every day",
        description:
          "Planned, well-managed sites where everyone goes home safely, with risks assessed before work begins.",
      },
      {
        title: "Honest, transparent pricing",
        description:
          "Itemised quotations with clear inclusions and exclusions, and changes agreed in writing before work is done.",
      },
      {
        title: "Programmes you can rely on",
        description:
          "Realistic timelines, early warning of risks and regular progress updates you can plan around.",
      },
      {
        title: "Quality you can see",
        description: "Inspections at each stage and a thorough snag process before handover.",
      },
    ],
  },
  cta: {
    eyebrow: "Start a project",
    title: "Ready to talk about your project?",
    description:
      "Tell us what you are planning. We will respond with practical next steps and the information we need to give you an accurate quotation.",
    primary: { label: "Request a quote", href: "/contact" },
    secondary: { label: "See how we work", href: "/process" },
  },
};
