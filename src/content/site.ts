import type { SiteConfig } from "@/types/content";

/**
 * Site-wide content. Makondo Nexus Construction is a fictional company: all
 * contact details below are placeholders and are tagged as such on screen.
 */
export const site: SiteConfig = {
  name: "Makondo Nexus Construction",
  legalName: "Makondo Nexus Construction (fictional demonstration company)",
  tagline: "Building with precision. Delivering with integrity.",
  description:
    "Makondo Nexus Construction is a fictional South African construction company, presented as a demonstration website for residential and commercial building, renovation, civil works and project management.",
  // Placeholder domain until a real one is chosen. Used for canonical URLs.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en-ZA",
  noIndex: true,
  demoNotice: "Demonstration website: Makondo Nexus Construction is a fictional company.",
  disclaimer:
    "Makondo Nexus Construction is a fictional company created for demonstration purposes. All projects, people, contact details and figures on this website are fictional placeholders and do not represent real work, credentials or clients.",
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Projects", href: "/projects" },
    { label: "Process", href: "/process" },
    { label: "Contact", href: "/contact" },
  ],
  primaryCta: { label: "Request a quote", href: "/contact" },
  contact: {
    phone: {
      label: "Phone",
      value: "+27 (0)00 000 0000",
      isPlaceholder: true,
    },
    email: {
      label: "Email",
      value: "hello@example.com",
      href: "mailto:hello@example.com",
      isPlaceholder: true,
    },
    address: {
      label: "Office",
      value: "Placeholder address, Johannesburg, Gauteng",
      isPlaceholder: true,
    },
    hours: {
      label: "Office hours",
      value: "Monday to Friday, 08:00 to 17:00",
      isPlaceholder: true,
    },
  },
  serviceAreas: ["Gauteng", "Western Cape", "KwaZulu-Natal"],
};
