/**
 * Verified business facts: the only facts this site may state about Makondo
 * Nexus. Each one is published by the company on its own live website,
 * makondonexus.co.za, read on 5 December 2026 (see the audit report). None
 * has been checked against CIPC or any other register.
 *
 * Do not add a fact here unless the company publishes it or the owner
 * confirms it in writing. Tests check that page content does not contradict
 * these values and that key figures appear only as recorded here.
 */
export const facts = {
  sourceUrl: "https://makondonexus.co.za/",
  readOn: "5 December 2026",

  tradingName: "Makondo Nexus",
  legalName: "Makondo Nexus (Pty) Ltd",
  registrationNumber: "2026/880706/07",
  registeredYear: 2026,

  director: {
    name: "Proud Makondo",
    role: "Director",
    diploma: "National Diploma in Civil Engineering",
    diplomaInstitution: "University of Johannesburg",
    diplomaYear: 2015,
    roles: ["Site Engineer", "Site Agent", "Construction Manager"],
    projectTypes: [
      "roads",
      "municipal water and sewer infrastructure",
      "power station civil works",
      "landfill works",
      "tailings storage facilities",
    ],
    currentStudy: "Bachelor of Laws (LLB), University of South Africa (UNISA), in progress",
  },

  registeredOffice: "20 Sweet Thorn Crescent, Ngwenya River Estate, Brits, North West, 0250",
  serviceArea:
    "Remote, document-based support across South Africa. In-person work or travel is agreed separately.",

  phoneDisplay: "060 357 3504",
  phoneInternational: "+27603573504",
  whatsappNumber: "27603573504",
  email: "proud@makondonexus.co.za",

  /**
   * Privacy contact exactly as the company's live privacy page publishes it
   * (privacy.html). It differs from the general email above; the owner has
   * not yet said which to use, so the published privacy contact is kept.
   */
  privacyContact: {
    name: "Proud Makondo",
    email: "proudmakondo@gmail.com",
    phoneDisplay: "060 357 3504",
    phoneInternational: "+27603573504",
  },

  vatCharged: false,

  tenderTiers: {
    readinessReview: { fromZAR: 750, maxHours: 2 },
    smallPricing: { fromZAR: 2500, maxHours: 6, revisions: 1 },
    standardPricing: { fromZAR: 4500, maxHours: 10, revisions: 1 },
  },

  businessRecords: {
    maxTrackers: 6,
    maxOpeningRecords: 20,
    feedbackRoundDays: 7,
    targetBusinessDays: 5,
  },

  notOffered: [
    "professional engineering design",
    "statutory certification",
    "guarantees of tender award",
    "payroll",
    "tax filing",
    "audit claims",
    "legal services",
  ],
} as const;
