import type { PrivacyContent } from "@/types/content";
import { facts } from "./facts";

/**
 * Privacy notice. It covers what this website does, and repeats the
 * retention and request terms and the privacy contact that the company
 * publishes on its live privacy page.
 */
export const privacy: PrivacyContent = {
  hero: {
    eyebrow: "Privacy",
    title: "Privacy and your information",
    intro: "This website does not collect, send or store the information you type into it.",
  },
  updated: "5 December 2026",
  sections: [
    {
      title: "Who is responsible",
      body: [
        `${facts.legalName}, registration number ${facts.registrationNumber}, ${facts.registeredOffice}.`,
      ],
    },
    {
      title: "What this website collects",
      body: [
        "Nothing you type. The message helper on the contact page runs only in your browser. It writes a message for you, and nothing leaves your device unless you choose to send it from WhatsApp or your email app.",
        "This website uses no cookies, analytics, advertising trackers or third-party fonts or scripts.",
        "The hosting platform may keep technical access logs, such as IP addresses and the pages requested, under its own arrangements.",
      ],
    },
    {
      title: "When you contact Makondo Nexus",
      body: [
        "If you send a message by WhatsApp, email or phone, your contact details, message and any documents you choose to share are used to respond to your enquiry, prepare a quotation and deliver agreed work.",
        "WhatsApp and email providers are separate services with their own privacy notices, and may process information outside South Africa.",
        "Please don't send ID copies, bank details or private client documents in a first message.",
      ],
    },
    {
      title: "How long information is kept",
      body: [
        "Makondo Nexus keeps relevant records for the purpose of the service and for applicable legal or accounting obligations, then deletes or de-identifies information when it is no longer required.",
      ],
    },
    {
      title: "Your rights",
      body: [
        "Under the Protection of Personal Information Act (POPIA), you may ask for access to the personal information Makondo Nexus holds about you, ask for it to be corrected, ask for it to be deleted where that applies, or object to its processing. Makondo Nexus may need to verify your identity first, and some records must be kept by law.",
        "You may also complain to the Information Regulator of South Africa.",
      ],
    },
  ],
};
