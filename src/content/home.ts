import type { HomeContent } from "@/types/content";
import { formatZAR } from "@/lib/format";
import { facts } from "./facts";

export const home: HomeContent = {
  hero: {
    eyebrow: "Construction support · Brits, working across South Africa",
    title: "Tender pricing and BOQ reviews for South African contractors",
    highlight: "BOQ reviews",
    intro:
      "Written reviews, pricing workbooks and practical business records for construction SMMEs. Clear scope, published starting fees and written outputs you can act on.",
    primaryCta: { label: "Request a pricing quote", href: "/contact" },
    secondaryCta: { label: "See services and starting fees", href: "/tender-pricing" },
  },
  keyFacts: [
    {
      label: "Written Tender Readiness Review, starting fee",
      value: formatZAR(facts.tenderTiers.readinessReview.fromZAR),
    },
    {
      label: "Published tender pricing scopes",
      value: String(Object.keys(facts.tenderTiers).length),
    },
    {
      label: "Business records setup target, in business days",
      value: String(facts.businessRecords.targetBusinessDays),
    },
    { label: "Remote, document-based support across South Africa", value: "Nationwide" },
  ],
  tenders: {
    eyebrow: "Tender pricing",
    title: "A missing cost does not disappear. It waits.",
    intro:
      "Three published scopes for the tender you actually have. Larger, complex or urgent work is quoted separately in writing.",
  },
  records: {
    eyebrow: "Business records",
    title: "Put your records where decisions can find them.",
    intro:
      "A records setup for owner-managed businesses: a folder structure, a configured workbook and a short operating guide, priced by written quotation.",
    points: [
      "A folder structure for received documents, working files and final records",
      `Up to ${facts.businessRecords.maxTrackers} standard trackers plus an Overview`,
      `Up to ${facts.businessRecords.maxOpeningRecords} opening records from information you supply`,
      `One consolidated feedback round within ${facts.businessRecords.feedbackRoundDays} days`,
    ],
  },
  process: {
    eyebrow: "Working together",
    title: "Bring the documents. We'll clarify the next step.",
    intro: "Every assignment follows the same four steps, and scope is agreed in writing first.",
  },
  director: {
    eyebrow: "The person behind Nexus",
    title: "Site experience. Commercial clarity. Practical support.",
    body: [
      `${facts.director.name} holds a ${facts.director.diploma} from the ${facts.director.diplomaInstitution} (${facts.director.diplomaYear}) and has worked as a ${facts.director.roles.join(", ").replace(/, ([^,]*)$/, " and $1")}.`,
      "That site experience covers roads, municipal water and sewer infrastructure, power station civil works, landfill works and tailings storage facilities.",
    ],
    cta: { label: "About Makondo Nexus", href: "/about" },
  },
  boundaries: {
    eyebrow: "Clear boundaries",
    title: "What we do, and what we don't",
    intro: "Honest scope is part of the service. These limits apply to every assignment.",
    items: [
      {
        title: "Your decisions stay yours",
        description:
          "You keep the final tender and commercial decisions. Outputs support them; they do not replace them.",
      },
      {
        title: "No guarantee of award",
        description:
          "A well-priced tender can still lose. Nobody can promise an award, and we don't.",
      },
      {
        title: "No engineering design",
        description: "Professional engineering design and statutory certification are not offered.",
      },
      {
        title: "Assumptions in writing",
        description:
          "Inputs, assumptions and substantive changes are recorded, so you can see how a price was built.",
      },
    ],
  },
  cta: {
    eyebrow: "Start a conversation",
    title: "A competitive price starts with a price you can explain.",
    description:
      "Send the tender reference, closing date and what needs checking. We'll confirm scope, fee and delivery in writing.",
    primary: { label: "Talk to Nexus", href: "/contact" },
    secondary: { label: "See tender pricing", href: "/tender-pricing" },
  },
};
