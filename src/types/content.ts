/**
 * Content model for the site. All page content lives in src/content and must
 * satisfy these types, so missing or mislabelled data fails the type check.
 */

export type ClientType = "residential" | "commercial";

export type ProjectSector = "residential" | "commercial" | "civil";

export type SouthAfricanProvince =
  | "Eastern Cape"
  | "Free State"
  | "Gauteng"
  | "KwaZulu-Natal"
  | "Limpopo"
  | "Mpumalanga"
  | "North West"
  | "Northern Cape"
  | "Western Cape";

export interface ImageAsset {
  /** Path under /public, e.g. "/images/projects/example/hero.jpg". */
  src: string;
  /** Descriptive alternative text. Required: every image must be described. */
  alt: string;
  width: number;
  height: number;
  /** Key into public/images/CREDITS.md for photographer attribution. */
  creditId?: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface CallToAction {
  label: string;
  href: string;
}

export interface Service {
  slug: string;
  title: string;
  summary: string;
  description: string[];
  audience: ClientType[];
  inclusions: string[];
  deliverables: string[];
  icon: string;
  image: ImageAsset;
}

export interface Project {
  slug: string;
  title: string;
  /**
   * Every portfolio project is a fictional demonstration. The literal `true`
   * type means a project cannot be added without this flag.
   */
  isFictional: true;
  sector: ProjectSector;
  location: { town: string; province: SouthAfricanProvince };
  summary: string;
  brief: string;
  solution: string[];
  specs: {
    /** Gross floor or site area in square metres. */
    areaM2?: number;
    /** Fictional budget in rand (whole rands, no cents). */
    budgetZAR: number;
    durationMonths: number;
    services: string[];
  };
  coverImage: ImageAsset;
  gallery: ImageAsset[];
  featured?: boolean;
}

export interface ProcessStep {
  number: number;
  title: string;
  summary: string;
  details: string[];
  clientProvides: string[];
}

export interface Value {
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BudgetBand {
  value: string;
  /** Inclusive lower bound in rand; undefined for "not sure yet". */
  min?: number;
  /** Exclusive upper bound in rand; undefined means no upper limit. */
  max?: number;
}

export interface ContactPlaceholder {
  label: string;
  value: string;
  href?: string;
  /** True while the value is a placeholder, shown with a visible tag. */
  isPlaceholder: boolean;
}

export interface SiteConfig {
  name: string;
  legalName: string;
  tagline: string;
  description: string;
  url: string;
  locale: "en-ZA";
  /** Keeps search engines out while the site is a demonstration. */
  noIndex: boolean;
  demoNotice: string;
  disclaimer: string;
  nav: NavItem[];
  primaryCta: CallToAction;
  contact: {
    phone: ContactPlaceholder;
    email: ContactPlaceholder;
    address: ContactPlaceholder;
    hours: ContactPlaceholder;
  };
  serviceAreas: SouthAfricanProvince[];
}
