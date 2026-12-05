import type { ProcessPageContent, ProcessStep } from "@/types/content";
import { images } from "./images";

/** The eight-stage project workflow, from first conversation to aftercare. */
export const processSteps: ProcessStep[] = [
  {
    number: 1,
    title: "Consultation",
    summary: "We listen to what you want to build, why, and what success looks like for you.",
    details: [
      "An initial call or meeting to understand your goals, timeline and budget range.",
      "Honest early advice on whether the project is feasible as described.",
      "A clear explanation of the next steps and any costs involved.",
    ],
    clientProvides: [
      "Your ideas, sketches or inspiration",
      "Preferred timeline",
      "Indicative budget",
    ],
  },
  {
    number: 2,
    title: "Site assessment",
    summary: "We visit the site to understand access, existing conditions and constraints.",
    details: [
      "Inspection of access, slope, existing structures and services.",
      "Identification of risks such as poor ground, drainage or neighbouring structures.",
      "Recommendations for surveys or specialist reports where needed.",
    ],
    clientProvides: [
      "Site access",
      "Title deed and any existing plans",
      "Known issues with the property",
    ],
  },
  {
    number: 3,
    title: "Design and planning",
    summary:
      "Your professional team turns the brief into drawings, with our input on cost and buildability.",
    details: [
      "Coordination with your architect and engineers, or help appointing them.",
      "Construction input on materials, methods and sequencing.",
      "Design options compared against your budget.",
    ],
    clientProvides: ["Decisions on layout and finishes", "Feedback on design options"],
  },
  {
    number: 4,
    title: "Costing and proposal",
    summary: "You receive a detailed quotation in rand and a programme you can rely on.",
    details: [
      "Itemised pricing with clear inclusions, exclusions and allowances.",
      "A construction programme showing key milestones.",
      "Proposed payment schedule linked to completed work.",
    ],
    clientProvides: ["Final drawings and specifications", "Questions about anything unclear"],
  },
  {
    number: 5,
    title: "Approvals",
    summary: "Plans are approved and the paperwork is in place before building work starts.",
    details: [
      "Your architect submits plans to the municipality under the National Building Regulations.",
      "Contract signed, insurances confirmed and the site health and safety plan prepared.",
      "Neighbours informed about the start date and working hours.",
    ],
    clientProvides: ["Signed contract", "Approved plans", "Any body corporate or estate consents"],
  },
  {
    number: 6,
    title: "Construction",
    summary: "We build to the approved plans, keeping the site safe, tidy and on programme.",
    details: [
      "A named site lead manages daily work, trades and deliveries.",
      "Inspections at key stages, such as foundations, structure and roof.",
      "Regular progress updates with photographs and an updated programme.",
    ],
    clientProvides: ["Timely decisions on any changes", "Agreed progress payments"],
  },
  {
    number: 7,
    title: "Quality checks and handover",
    summary:
      "We inspect every area with you, fix what needs attention and hand over a complete pack.",
    details: [
      "Joint walk-through and snag list.",
      "Snags resolved before final handover.",
      "Handover pack with compliance certificates, warranties and maintenance guidance.",
    ],
    clientProvides: ["Time for the final walk-through", "Sign-off once snags are resolved"],
  },
  {
    number: 8,
    title: "Aftercare",
    summary:
      "We stay available after handover and return to deal with defects during the agreed period.",
    details: [
      "Agreed defects liability period in the contract.",
      "A single contact for questions after you move in.",
      "Final inspection at the end of the defects period.",
    ],
    clientProvides: ["Notice of any defects you find", "Access for repairs"],
  },
];

export const processPage: ProcessPageContent = {
  hero: {
    eyebrow: "Process",
    title: "A clear process from first conversation to handover",
    intro:
      "Eight stages, each with a defined purpose and outcome, so you always know where your project stands and what is needed from you.",
    image: images.processHero,
  },
  communication: {
    eyebrow: "Communication",
    title: "How we keep you informed",
    intro:
      "Good communication prevents most construction problems. These are the commitments we would make to every client.",
    items: [
      {
        title: "One point of contact",
        description: "A named person who knows your project and answers your questions.",
      },
      {
        title: "Regular written updates",
        description:
          "Progress reports with photographs, so you can follow the work even when you are away.",
      },
      {
        title: "No surprises on cost",
        description: "Changes are priced and agreed in writing before the work is done.",
      },
      {
        title: "Decisions recorded",
        description: "Site meeting notes with clear actions, owners and dates.",
      },
    ],
  },
  cta: {
    eyebrow: "Get started",
    title: "Book a consultation",
    description:
      "The first step is a conversation about what you want to build. There is no obligation.",
    primary: { label: "Book a consultation", href: "/contact" },
  },
};
