/**
 * Content model for the site. All page content lives in src/content and must
 * satisfy these types, so missing or mislabelled data fails the type check.
 *
 * Every business fact comes from the company's own live website
 * (makondonexus.co.za, read on 5 December 2026) and is listed in
 * src/content/facts.ts. Nothing here may add facts that are not there.
 */

export interface ImageAsset {
  /** Path under /public, e.g. "/images/placeholders/director.jpg". */
  src: string;
  /** Descriptive alternative text. Required: every image must be described. */
  alt: string;
  width: number;
  height: number;
  /**
   * True for generated placeholders used until the company supplies real
   * images. Placeholders show a visible "Placeholder" label.
   */
  isPlaceholder?: boolean;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface CallToAction {
  label: string;
  href: string;
}

/** A contact channel. `href` is the link (tel:, mailto:, https://wa.me/...). */
export interface ContactChannel {
  label: string;
  value: string;
  href?: string;
}

export interface SiteConfig {
  /** Trading name, as the company uses it. */
  name: string;
  legalName: string;
  registrationNumber: string;
  tagline: string;
  description: string;
  url: string;
  locale: "en-ZA";
  /** Keeps search engines out until the owner approves a launch. */
  noIndex: boolean;
  /** Address of the company's current live website. */
  liveSiteUrl: string;
  /** Short site-wide notice that this is a redesign preview. */
  previewNotice: string;
  /** Longer notice for the footer. */
  disclaimer: string;
  nav: NavItem[];
  /** Links shown only in the footer. */
  footerNav: NavItem[];
  primaryCta: CallToAction;
  contact: {
    whatsapp: ContactChannel & { href: string };
    phone: ContactChannel & { href: string };
    email: ContactChannel & { href: string };
    address: ContactChannel;
  };
  serviceArea: string;
}

export interface PageHeroContent {
  eyebrow: string;
  title: string;
  /** A phrase within the title shown in the logo gradient. */
  highlight?: string;
  intro: string;
  image?: ImageAsset;
}

export interface Principle {
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface CtaBandContent {
  eyebrow: string;
  title: string;
  description: string;
  primary: CallToAction;
  secondary?: CallToAction;
}

/** One priced service tier, such as a tender review. */
export interface ServiceTier {
  slug: string;
  title: string;
  /** Starting fee in whole rand; undefined means priced by written quotation. */
  fromZAR?: number;
  summary: string;
  limits: string[];
  enquiryLabel: string;
}

/** A service line with its own page. */
export interface ServiceLine {
  slug: "tender-pricing" | "business-records";
  href: string;
  eyebrow: string;
  title: string;
  summary: string;
  /** Short items for cards and teasers. */
  highlights: string[];
  /** Prefilled WhatsApp message for this service. */
  whatsappMessage: string;
}

export interface ProcessStep {
  number: number;
  title: string;
  summary: string;
}

export interface HomeContent {
  hero: PageHeroContent & { primaryCta: CallToAction; secondaryCta: CallToAction };
  keyFacts: { label: string; value: string }[];
  tenders: { eyebrow: string; title: string; intro: string };
  records: { eyebrow: string; title: string; intro: string; points: string[] };
  process: { eyebrow: string; title: string; intro: string };
  director: { eyebrow: string; title: string; body: string[]; cta: CallToAction };
  boundaries: { eyebrow: string; title: string; intro: string; items: Principle[] };
  cta: CtaBandContent;
}

export interface TenderPricingContent {
  hero: PageHeroContent;
  tiers: { eyebrow: string; title: string; intro: string; note: string };
  inputs: { eyebrow: string; title: string; intro: string; items: string[] };
  example: {
    eyebrow: string;
    title: string;
    intro: string;
    quantity: number;
    unit: string;
    rateZAR: number;
    enteredZAR: number;
    disclaimer: string;
  };
  process: { eyebrow: string; title: string };
  boundaries: { eyebrow: string; title: string; items: string[] };
  faq: { eyebrow: string; title: string; items: FaqItem[] };
  cta: CtaBandContent;
}

export interface BusinessRecordsContent {
  hero: PageHeroContent;
  setup: { eyebrow: string; title: string; items: Principle[] };
  needs: { eyebrow: string; title: string; items: Principle[] };
  delivery: {
    eyebrow: string;
    title: string;
    body: string[];
    steps: string[];
    excluded: { title: string; items: string[] };
  };
  cta: CtaBandContent;
}

export interface AboutContent {
  hero: PageHeroContent;
  director: {
    eyebrow: string;
    name: string;
    role: string;
    /** Site roles held before founding Makondo Nexus, for the profile card. */
    siteRoles: readonly string[];
    title: string;
    body: string[];
    education: { title: string; detail: string }[];
    note: string;
    /** Optional until the company supplies a photo and permission to use it. */
    photo?: ImageAsset;
  };
  company: { eyebrow: string; title: string; items: Principle[] };
  howWeWork: { eyebrow: string; title: string; items: Principle[] };
  cta: CtaBandContent;
}

export interface ContactPageContent {
  hero: PageHeroContent;
  channels: { title: string; intro: string };
  send: { title: string; items: string[] };
  doNotSend: { title: string; items: string[] };
  terms: string[];
  builder: {
    title: string;
    intro: string;
    privacyNote: string;
    readyTitle: string;
    readyBody: string;
  };
}

export interface CareerSupportContent {
  hero: PageHeroContent;
  status: { title: string; body: string[] };
  boundaries: { title: string; items: string[] };
}

export interface PrivacyContent {
  hero: PageHeroContent;
  updated: string;
  sections: { title: string; body: string[] }[];
}
