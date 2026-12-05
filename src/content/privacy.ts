import type { PrivacyContent } from "@/types/content";
import { facts } from "./facts";

/**
 * Privacy notice for this redesign preview. It covers only what this site
 * does. The company's own notice for enquiries stays on its live site until
 * the owner confirms the privacy contact (audit question 5).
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
      title: "Your rights",
      body: [
        "Under the Protection of Personal Information Act (POPIA), you may ask what personal information Makondo Nexus holds about you, and ask for it to be corrected or deleted where that applies. You may also complain to the Information Regulator.",
      ],
    },
  ],
};
