import type { BusinessRecordsContent } from "@/types/content";
import { facts } from "./facts";

const { maxTrackers, maxOpeningRecords, feedbackRoundDays, targetBusinessDays } =
  facts.businessRecords;

export const businessRecords: BusinessRecordsContent = {
  hero: {
    eyebrow: "Business support",
    title: "Put your records where decisions can find them.",
    highlight: "decisions",
    intro:
      "Practical filing systems, configured records workbooks and short operating guides for owner-managed businesses. Priced by written quotation.",
  },
  setup: {
    eyebrow: "The setup",
    title: "One business. A manageable starting point.",
    items: [
      {
        title: "A folder structure you can maintain",
        description: "Clear places for received documents, working files and final records.",
      },
      {
        title: `Up to ${maxTrackers} standard trackers plus an Overview`,
        description:
          "Chosen from purchases, direct expenses, customer invoices, supplier bills, existing stock records and weekly actions.",
      },
      {
        title: "Opening records and a written handover",
        description: `Up to ${maxOpeningRecords} opening records from organised information you supply, with guidance on entries and balances.`,
      },
      {
        title: "One consolidated feedback round",
        description: `Your comments are collected once and addressed within ${feedbackRoundDays} days.`,
      },
    ],
  },
  needs: {
    eyebrow: "What we need from you",
    title: "Build around a real routine.",
    items: [
      {
        title: "Your type of business",
        description: "What you sell or deliver, how work flows and which decisions are difficult.",
      },
      {
        title: "The records causing friction",
        description:
          "Examples of the problem records, such as invoices, bills or lists. Shared only once secure handling and scope are agreed.",
      },
      {
        title: "Who will maintain the system",
        description: "A named person, and the software they can realistically use.",
      },
      {
        title: "The starting information",
        description:
          "Organised opening records and clear source documents. Balances are never assumed or made up.",
      },
    ],
  },
  delivery: {
    eyebrow: "Delivery and boundaries",
    title: "A setup is the start of a working habit.",
    body: [
      `The target is ${targetBusinessDays} business days after you accept the quotation, pay the agreed deposit and supply complete opening information. Final scope and timing are confirmed in writing.`,
      "The setup makes no tax, audit or statutory certification claim. VAT is not charged.",
    ],
    steps: [
      "Tell us your type of business, the records causing difficulty and who will maintain the system.",
      "We propose a practical scope and fee.",
      "You accept the written quotation and pay the agreed deposit.",
      "You supply complete, organised opening information.",
      "We build the folder structure, configured workbook and operating guide.",
      `One consolidated feedback round follows within ${feedbackRoundDays} days.`,
    ],
    excluded: {
      title: "Quoted separately when needed",
      items: [
        "Daily data capture and ongoing administration",
        "Extensive historical clean-up",
        "Payroll and tax filing",
        "Integrations or custom automation",
        "Training beyond the written handover",
      ],
    },
  },
  cta: {
    eyebrow: "Start a conversation",
    title: "What keeps getting lost in the paperwork?",
    description:
      "Tell us your type of business and the records causing difficulty. We'll propose a practical scope and fee.",
    primary: { label: "Discuss your record system", href: "/contact?service=business-records" },
  },
};
