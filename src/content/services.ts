import type { ProcessStep, ServiceLine, ServiceTier } from "@/types/content";
import { formatZAR } from "@/lib/format";
import { facts } from "./facts";

const { readinessReview, smallPricing, standardPricing } = facts.tenderTiers;

/** The two service lines, each with its own page. */
export const serviceLines: ServiceLine[] = [
  {
    slug: "tender-pricing",
    href: "/tender-pricing",
    eyebrow: "Construction support",
    title: "Tender pricing and BOQ reviews",
    summary:
      "Written tender reviews and pricing workbooks for South African construction SMMEs, with a practical scope and published starting fees.",
    highlights: [
      `Written Tender Readiness Review from ${formatZAR(readinessReview.fromZAR)}`,
      "Pricing workbooks with recorded assumptions",
      "Rate build-ups and supplier comparisons",
    ],
    whatsappMessage:
      "Hello Makondo Nexus. I would like help with a tender. Tender reference: . Closing date: . What needs checking: .",
  },
  {
    slug: "business-records",
    href: "/business-records",
    eyebrow: "Business support",
    title: "Business records and administration",
    summary:
      "Practical filing systems, configured records workbooks and short operating guides for owner-managed businesses.",
    highlights: [
      "A folder structure you can maintain",
      `Up to ${facts.businessRecords.maxTrackers} standard trackers plus an Overview`,
      "Opening records and a written handover",
    ],
    whatsappMessage:
      "Hello Makondo Nexus. I would like to discuss a business records setup. Type of business: . Records causing difficulty: .",
  },
];

/** Tender pricing tiers, as published by the company. */
export const tenderTiers: ServiceTier[] = [
  {
    slug: "readiness-review",
    title: "Written Tender Readiness Review",
    fromZAR: readinessReview.fromZAR,
    summary:
      "Written findings on missing information, pricing gaps, cost impacts and recommended fixes.",
    limits: [
      "One straightforward tender",
      `Up to ${readinessReview.maxHours} hours`,
      "Full pricing is quoted separately",
    ],
    enquiryLabel: "Discuss a review",
  },
  {
    slug: "small-pricing",
    title: "Small Tender Pricing",
    fromZAR: smallPricing.fromZAR,
    summary:
      "A pricing workbook and cost summary built from the quantities and cost information you supply.",
    limits: [
      "One straightforward tender",
      "One revision",
      `Up to ${smallPricing.maxHours} hours`,
      "Inputs and assumptions recorded",
    ],
    enquiryLabel: "Discuss small pricing",
  },
  {
    slug: "standard-pricing",
    title: "Standard Tender Pricing",
    fromZAR: standardPricing.fromZAR,
    summary:
      "Rate build-ups, supplier comparisons, a cost summary and recorded pricing assumptions.",
    limits: [
      "One tender",
      "One revision",
      `Up to ${standardPricing.maxHours} hours`,
      "Scope confirmed before work starts",
    ],
    enquiryLabel: "Discuss standard pricing",
  },
];

/** How every assignment runs, as the company describes it. */
export const processSteps: ProcessStep[] = [
  {
    number: 1,
    title: "Send the current pack",
    summary: "Share the documents and information the work needs, such as the BOQ and addenda.",
  },
  {
    number: 2,
    title: "Confirm scope and fee",
    summary:
      "Availability, deliverables, required inputs, payment terms and delivery are confirmed in writing.",
  },
  {
    number: 3,
    title: "Receive written outputs",
    summary: "A review, workbook or cost summary, with assumptions and findings recorded.",
  },
  {
    number: 4,
    title: "Review and decide",
    summary: "You resolve clarifications and approve your own final submission.",
  },
];
