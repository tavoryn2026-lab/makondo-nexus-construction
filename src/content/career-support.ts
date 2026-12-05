import type { CareerSupportContent } from "@/types/content";

/**
 * Career Support is a proposed service. The live site shows conflicting
 * prices and intake status, so this page states only what is consistent
 * until the owner confirms the details (audit question 6).
 */
export const careerSupport: CareerSupportContent = {
  hero: {
    eyebrow: "Career Support · Preview",
    title: "A proposed CV service, still in development.",
    intro:
      "Makondo Nexus is developing a Career Support service: tailored CVs and researched job-advert recommendations for job seekers.",
  },
  status: {
    title: "Current status",
    body: [
      "Orders, payments and real CV uploads are not open. Please don't send a CV or payment.",
      "Prices and the full scope will be published here once they are confirmed.",
    ],
  },
  boundaries: {
    title: "What Career Support will not do",
    items: [
      "Guarantee employment, interviews or selection",
      "Apply for jobs on your behalf",
      "Add qualifications or experience you don't have",
      "Act for, or partner with, any employer or advertiser",
    ],
  },
};
