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
  /** Photographer attribution; every photograph we did not create needs one. */
  credit?: ImageCredit;
  /**
   * True for the generated line-drawing placeholders used until real
   * photography is supplied. Placeholders show an "Image placeholder" label.
   */
  isPlaceholder?: boolean;
}

export interface ImageCredit {
  photographer: string;
  /** Photographer's profile or the photo page on the source site. */
  sourceUrl: string;
  source: "Unsplash";
  licence: "Unsplash License";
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
  icon: ServiceIcon;
  image: ImageAsset;
}

/** lucide-react icon names used for services. */
export type ServiceIcon =
  "Home" | "Building2" | "Hammer" | "Construction" | "ClipboardList" | "PencilRuler";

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
    /** Slugs of the services involved. */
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

export interface PageHeroContent {
  eyebrow: string;
  title: string;
  intro: string;
  image: ImageAsset;
}

export interface Principle {
  title: string;
  description: string;
}

export interface AudiencePanel {
  audience: ClientType;
  title: string;
  description: string;
  points: string[];
  cta: CallToAction;
  image: ImageAsset;
}

export interface CtaBandContent {
  eyebrow: string;
  title: string;
  description: string;
  primary: CallToAction;
  secondary?: CallToAction;
}

export interface HomeContent {
  hero: PageHeroContent & { primaryCta: CallToAction; secondaryCta: CallToAction };
  intro: { eyebrow: string; title: string; body: string[]; image: ImageAsset; cta: CallToAction };
  audiences: AudiencePanel[];
  services: { eyebrow: string; title: string; intro: string };
  projects: { eyebrow: string; title: string; intro: string };
  process: { eyebrow: string; title: string; intro: string };
  principles: { eyebrow: string; title: string; intro: string; items: Principle[] };
  cta: CtaBandContent;
}

export interface AboutContent {
  hero: PageHeroContent;
  overview: { eyebrow: string; title: string; body: string[]; image: ImageAsset };
  mission: { title: string; body: string };
  vision: { title: string; body: string };
  values: { eyebrow: string; title: string; intro: string; items: Value[] };
  commitments: { eyebrow: string; title: string; intro: string; items: Principle[] };
  areas: { eyebrow: string; title: string; intro: string };
  cta: CtaBandContent;
}

export interface ServicesPageContent {
  hero: PageHeroContent;
  faq: { eyebrow: string; title: string; items: FaqItem[] };
  cta: CtaBandContent;
}

export interface ProjectsPageContent {
  hero: PageHeroContent;
  notice: string;
  cta: CtaBandContent;
}

export interface ProcessPageContent {
  hero: PageHeroContent;
  communication: { eyebrow: string; title: string; intro: string; items: Principle[] };
  cta: CtaBandContent;
}

export interface ContactPageContent {
  hero: PageHeroContent;
  form: {
    title: string;
    intro: string;
    demoNotice: string;
    successTitle: string;
    successBody: string;
  };
  consent: string;
}
