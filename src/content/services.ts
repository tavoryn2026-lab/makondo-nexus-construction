import type { FaqItem, Service, ServicesPageContent } from "@/types/content";
import { images } from "./images";

/**
 * The six service areas of the fictional Makondo Nexus Construction.
 * Copy describes what the company would offer, not work it has done.
 */
export const services: Service[] = [
  {
    slug: "residential-construction",
    title: "Residential construction",
    summary:
      "New homes built to your plans, from foundations to final finishes, with one team accountable throughout.",
    description: [
      "Building a home is personal and a significant investment. We manage the full build of new houses, townhouses and small residential developments, working from your architect's approved plans or helping you appoint a design team.",
      "You get a single point of contact, a clear programme and regular site updates, so you always know what is happening on your property and what comes next.",
    ],
    audience: ["residential"],
    inclusions: [
      "Site establishment, setting out and earthworks",
      "Foundations, slabs, masonry and structural work",
      "Roofing, waterproofing and insulation",
      "Electrical, plumbing and drainage coordinated with registered subcontractors",
      "Plastering, tiling, joinery, painting and final finishes",
      "Paving, boundary walls and landscaping coordination",
    ],
    deliverables: [
      "Detailed quotation and build programme",
      "Weekly progress reports with photographs",
      "Snag list, final inspection and handover pack",
    ],
    icon: "Home",
    image: images.residential,
  },
  {
    slug: "commercial-construction",
    title: "Commercial construction",
    summary:
      "Offices, retail, light industrial and mixed-use buildings delivered to programme, budget and specification.",
    description: [
      "Commercial projects run on tight timelines and have many stakeholders. We plan carefully, coordinate the professional team and keep developers, tenants and owners informed at every stage.",
      "From shell-and-core buildings to warehouses and retail centres, our approach focuses on safe sites, predictable costs and buildings that are ready to occupy on the agreed date.",
    ],
    audience: ["commercial"],
    inclusions: [
      "Pre-construction planning, buildability reviews and value engineering",
      "Reinforced concrete and structural steel frames",
      "Building envelope, cladding and roofing",
      "Mechanical, electrical and fire services coordination",
      "Tenant installations and shopfronts",
      "External works, parking and services connections",
    ],
    deliverables: [
      "Priced bill of quantities or fixed-price proposal",
      "Master programme with key milestones",
      "Monthly cost and progress reports",
      "Operation and maintenance manuals at handover",
    ],
    icon: "Building2",
    image: images.commercial,
  },
  {
    slug: "renovations-and-extensions",
    title: "Renovations and extensions",
    summary:
      "Additions, alterations and full refurbishments that add space and value while you live or work in the building.",
    description: [
      "Whether you need an extra bedroom, a new kitchen, a second storey or a complete office refurbishment, we plan the work around the people using the building.",
      "We protect what stays, phase noisy and dusty work sensibly and agree clear rules for access, security and working hours before we start.",
    ],
    audience: ["residential", "commercial"],
    inclusions: [
      "Structural alterations, openings and new beams",
      "Room additions and second-storey extensions",
      "Kitchen and bathroom renovations",
      "Office and retail refurbishments",
      "Roof replacements and waterproofing upgrades",
      "Energy upgrades, such as solar-ready electrical work",
    ],
    deliverables: [
      "Site visit and scope of work",
      "Phased programme that keeps the building usable",
      "Daily site clean-up and protection of existing finishes",
    ],
    icon: "Hammer",
    image: images.renovations,
  },
  {
    slug: "civil-and-structural-works",
    title: "Civil and structural works",
    summary:
      "Earthworks, roads, stormwater, retaining structures and concrete works for private and public clients.",
    description: [
      "Good buildings start below ground. We carry out the civil and structural works that new developments depend on, working to the engineer's designs and specifications.",
      "We plan these works carefully around weather, traffic and neighbouring properties, with temporary works and safety measures agreed before work begins.",
    ],
    audience: ["commercial"],
    inclusions: [
      "Bulk earthworks, excavations and compaction",
      "Stormwater, sewer and water reticulation",
      "Internal roads, paving and kerbing",
      "Retaining walls and embankment protection",
      "Reinforced concrete foundations and structures",
    ],
    deliverables: [
      "Method statements and traffic plans where needed",
      "Test results recorded against the engineer's specification",
      "As-built drawings coordinated with the engineer",
    ],
    icon: "Construction",
    image: images.civil,
  },
  {
    slug: "project-and-construction-management",
    title: "Project and construction management",
    summary:
      "Independent planning, cost control and site coordination for clients who appoint their own contractors.",
    description: [
      "Some clients prefer to contract trades directly or need an experienced team to represent them. We can manage the project on your behalf, from tender to handover.",
      "We set up the programme, cost reporting and quality checks, run site meetings and make sure decisions are recorded and acted on.",
    ],
    audience: ["residential", "commercial"],
    inclusions: [
      "Programme planning and progress tracking",
      "Tender documents and contractor comparisons",
      "Budget control, payment certificates and change management",
      "Health and safety coordination",
      "Quality inspections and snag management",
    ],
    deliverables: [
      "Project execution plan",
      "Minutes of site meetings with action lists",
      "Monthly cost reports and cash-flow forecasts",
    ],
    icon: "ClipboardList",
    image: images.management,
  },
  {
    slug: "design-and-build-coordination",
    title: "Design-and-build coordination",
    summary:
      "One contract from concept to completion, with designers and builders working as a single team.",
    description: [
      "Design-and-build simplifies the journey: you agree the brief and budget with one team, and we coordinate the architect, engineers and builders around it.",
      "Bringing construction knowledge into the design stage helps avoid costly redesigns and keeps the project focused on what you need.",
    ],
    audience: ["residential", "commercial"],
    inclusions: [
      "Brief development and feasibility budgets",
      "Appointment and coordination of architects and engineers",
      "Municipal plan submissions with your professional team",
      "Cost checks at each design stage",
      "Construction, commissioning and handover",
    ],
    deliverables: [
      "Agreed brief and budget before design starts",
      "Design stage reports with cost updates",
      "Single contract and point of contact",
    ],
    icon: "PencilRuler",
    image: images.designBuild,
  },
];

const faq: FaqItem[] = [
  {
    question: "Do you work on both homes and commercial buildings?",
    answer:
      "Yes. The services are set up for home owners planning a new house, extension or renovation, and for businesses and developers planning offices, retail, industrial or mixed-use buildings.",
  },
  {
    question: "Which areas do you cover?",
    answer:
      "The service areas shown on this demonstration website are placeholders. A real company would list the provinces and towns it serves here.",
  },
  {
    question: "Can you help if I don't have plans yet?",
    answer:
      "Yes. Through design-and-build coordination we can help you appoint an architect and engineers, agree a budget and take the design through to municipal approval.",
  },
  {
    question: "How do you price a project?",
    answer:
      "After a site visit and review of your drawings, we prepare a detailed quotation in rand that lists what is included and excluded, so you can compare it properly. Larger commercial projects can be priced from a bill of quantities.",
  },
  {
    question: "Who handles building plan approvals?",
    answer:
      "Your architect normally submits the plans to the local municipality for approval under the National Building Regulations. We coordinate with your professional team and do not start building work that needs approval until it is granted.",
  },
  {
    question: "How will I know how my project is progressing?",
    answer:
      "You receive a programme before work starts, regular written updates with photographs, and a named contact who answers your questions. On larger projects, progress and costs are reviewed at scheduled site meetings.",
  },
];

export const servicesPage: ServicesPageContent = {
  hero: {
    eyebrow: "Services",
    title: "Construction and engineering services, planned properly",
    intro:
      "Six service areas for residential and commercial clients, from new homes and extensions to commercial buildings, civil works and project management.",
    image: images.servicesHero,
  },
  faq: {
    eyebrow: "Questions",
    title: "Frequently asked questions",
    items: faq,
  },
  cta: {
    eyebrow: "Next step",
    title: "Discuss your project with us",
    description:
      "Tell us what you are planning and we will suggest the right service, a sensible next step and what information we need from you.",
    primary: { label: "Discuss your project", href: "/contact" },
    secondary: { label: "See how we work", href: "/process" },
  },
};

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
