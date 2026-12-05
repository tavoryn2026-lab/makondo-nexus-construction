import type { SiteConfig } from "@/types/content";
import { SITE_NO_INDEX } from "@/config/indexing";
import { resolveSiteUrl, vercelHost } from "@/lib/site-url";
import { facts } from "./facts";

const noIndex = SITE_NO_INDEX;

/** Opens WhatsApp with a prefilled message to the company's number. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${facts.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/**
 * Site-wide content. Every business detail comes from src/content/facts.ts,
 * which records what the company publishes on its live website.
 */
export const site: SiteConfig = {
  name: facts.tradingName,
  legalName: facts.legalName,
  registrationNumber: facts.registrationNumber,
  tagline: "Clear scope. Written outputs. Useful next steps.",
  description:
    "Construction tender pricing, BOQ reviews and business records support for South African contractors and small businesses.",
  // Used for canonical URLs, the sitemap and Open Graph tags. On Vercel it
  // falls back to the deployment's own address, and to localhost only for
  // local work while the site is noindex.
  url: resolveSiteUrl({
    envUrl: process.env.NEXT_PUBLIC_SITE_URL,
    noIndex,
    isProduction: process.env.NODE_ENV === "production",
    deploymentHost: vercelHost(),
  }),
  locale: "en-ZA",
  noIndex,
  liveSiteUrl: facts.sourceUrl,
  previewNotice: "Redesign preview. The current Makondo Nexus website is makondonexus.co.za.",
  disclaimer: `This is a redesign preview of the Makondo Nexus website, built from information the company publishes at makondonexus.co.za (read on ${facts.readOn}). Confirm current fees and details with Makondo Nexus before relying on them.`,
  nav: [
    { label: "Home", href: "/" },
    { label: "Tender pricing", href: "/tender-pricing" },
    { label: "Business records", href: "/business-records" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  footerNav: [
    { label: "Career support (preview)", href: "/career-support" },
    { label: "Privacy", href: "/privacy" },
  ],
  primaryCta: { label: "Talk to Nexus", href: "/contact" },
  contact: {
    whatsapp: {
      label: "WhatsApp",
      value: facts.phoneDisplay,
      href: whatsappLink(),
    },
    phone: {
      label: "Phone",
      value: facts.phoneDisplay,
      href: `tel:${facts.phoneInternational}`,
    },
    email: {
      label: "Email",
      value: facts.email,
      href: `mailto:${facts.email}`,
    },
    address: {
      label: "Registered office",
      value: facts.registeredOffice,
    },
  },
  serviceArea: facts.serviceArea,
};
