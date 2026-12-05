import type { TenderPricingContent } from "@/types/content";

export const tenderPricing: TenderPricingContent = {
  hero: {
    eyebrow: "Construction support",
    title: "See the cost before it becomes the consequence.",
    highlight: "the consequence.",
    intro:
      "Written tender reviews and pricing workbooks for South African construction SMMEs, with published starting fees and a practical scope.",
  },
  tiers: {
    eyebrow: "Choose your scope",
    title: "Support for the tender you actually have.",
    intro:
      "Starting fees apply only to the stated scope. Larger, complex or urgent assignments need a separate written quotation.",
    note: "Prices are in rand. VAT is not charged.",
  },
  inputs: {
    eyebrow: "What to send",
    title: "Bring the current pack.",
    intro:
      "The more complete the pack, the more useful the review. For a first enquiry, the tender reference, closing date and what needs checking are enough.",
    items: [
      "Bill of quantities (BOQ)",
      "Tender reference",
      "Specifications",
      "Addenda",
      "Location",
      "Closing date",
      "Cost inputs you already have",
    ],
  },
  example: {
    eyebrow: "A simple example",
    title: "Check the arithmetic. Then question the price.",
    intro:
      "A single BOQ line where the entered amount does not match quantity times rate. Correct multiplication is only one part of a review.",
    quantity: 120,
    unit: "m²",
    rateZAR: 85,
    enteredZAR: 1020,
    disclaimer:
      "Arithmetic illustration only, with figures chosen for this example. It is not a market rate, cost estimate, client saving or pricing recommendation.",
  },
  process: { eyebrow: "Working together", title: "From documents to a decision." },
  boundaries: {
    eyebrow: "Boundaries",
    title: "What is not included",
    items: [
      "Professional engineering design",
      "Statutory certification",
      "Guarantees of tender award",
      "Larger, complex or urgent work without a separate written quotation",
    ],
  },
  faq: {
    eyebrow: "Questions",
    title: "Before you enquire",
    items: [
      {
        question: "Who makes the final pricing decisions?",
        answer:
          "You do. You keep the final tender and commercial decisions. Your documents are preserved, and substantive changes are recorded.",
      },
      {
        question: "What if I am competing against another client?",
        answer:
          "Where competing bids could create a conflict, confidentiality and independence are addressed before the assignment is accepted.",
      },
      {
        question: "How quickly can the work be done?",
        answer:
          "Each scope has an hour limit, and delivery is confirmed in writing before work starts. Tell us the closing date in your first message.",
      },
      {
        question: "Is VAT added to the fees?",
        answer: "No. VAT is not charged.",
      },
    ],
  },
  cta: {
    eyebrow: "Start with the tender",
    title: "A competitive price starts with a price you can explain.",
    description:
      "Send the tender reference, closing date and what needs checking. We'll confirm scope, fee and delivery in writing.",
    primary: { label: "Prepare an enquiry", href: "/contact?service=tender-pricing" },
  },
};
