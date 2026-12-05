import type { AboutContent } from "@/types/content";
import { facts } from "./facts";
import { images } from "./images";

const { director } = facts;

export const about: AboutContent = {
  hero: {
    eyebrow: "About Makondo Nexus",
    title: "Site experience. Commercial clarity. Practical support.",
    intro:
      "A South African business focused on construction tender pricing and practical business records, based in Brits and working remotely across the country.",
  },
  director: {
    eyebrow: "Meet the director",
    name: director.name,
    role: director.role,
    title: "Civil engineering experience. Practical commercial judgement.",
    body: [
      `${director.name} has worked as a ${director.roles.join(", ").replace(/, ([^,]*)$/, " and $1")} on roads, municipal water and sewer infrastructure, power station civil works, landfill works and tailings storage facilities.`,
      "That work covered tender reviews, estimating and pricing, measurement and valuations, cost monitoring, contract administration and contractual notices, as well as coordinating teams and subcontractors and working with clients and engineers.",
    ],
    education: [
      {
        title: director.diploma,
        detail: `${director.diplomaInstitution}, ${director.diplomaYear}`,
      },
      {
        title: "Bachelor of Laws (LLB)",
        detail: "University of South Africa (UNISA), in progress",
      },
    ],
    note: `This is ${director.name}'s personal career history. Makondo Nexus was registered in ${facts.registeredYear}. Legal services are not offered.`,
    photo: images.directorPortrait,
  },
  company: {
    eyebrow: "Company information",
    title: "Based in Brits. Working across South Africa.",
    items: [
      {
        title: "Legal identity",
        description: `${facts.legalName}, registration number ${facts.registrationNumber}, registered in South Africa in ${facts.registeredYear}.`,
      },
      { title: "Registered office", description: facts.registeredOffice },
      { title: "Service area", description: facts.serviceArea },
      {
        title: "Company documents",
        description:
          "Registration documents are available on request. Tax compliance status is checked when a client needs it.",
      },
    ],
  },
  howWeWork: {
    eyebrow: "How we work",
    title: "Clarity is part of the deliverable.",
    items: [
      {
        title: "Agree the work",
        description: "Scope, deliverables, inputs, fees and timing are confirmed in writing.",
      },
      {
        title: "Preserve the record",
        description:
          "Originals you send are kept, and assumptions and substantive changes are explained.",
      },
      {
        title: "Make it usable",
        description: "Reports, workbooks and documents are built to support real decisions.",
      },
      {
        title: "Keep decisions clear",
        description: "No guaranteed tender awards, employment outcomes or profits.",
      },
    ],
  },
  cta: {
    eyebrow: "Next step",
    title: "Start with the task in front of you.",
    description: "Tell us what needs checking, pricing or organising, and any deadline.",
    primary: { label: "Talk to Nexus", href: "/contact" },
    secondary: { label: "See tender pricing", href: "/tender-pricing" },
  },
};
