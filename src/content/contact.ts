import type { ContactPageContent } from "@/types/content";
import { facts } from "./facts";

export const contact: ContactPageContent = {
  hero: {
    eyebrow: "Contact",
    title: "Tell us the task. We'll clarify the next step.",
    highlight: "the next step.",
    intro:
      "WhatsApp is the quickest way to start. A conversation starts in writing, and scope, fee and delivery are confirmed before any work begins.",
  },
  channels: {
    title: "Contact details",
    intro: facts.serviceArea,
  },
  send: {
    title: "Helpful in a first message",
    items: [
      "What you need: a review, pricing or a records setup",
      "The tender reference and closing date, if there is one",
      "What needs checking, and any deadline",
    ],
  },
  doNotSend: {
    title: "Please don't send in a first message",
    items: ["ID copies", "Bank details", "Private client documents"],
  },
  terms: [
    "Sending an enquiry is not an accepted quotation or booking.",
    "Agree secure document handling before sharing confidential files.",
    "Invoices and banking details are sent privately once scope is agreed.",
  ],
  builder: {
    title: "Prepare your message",
    intro:
      "Answer a few questions and we'll write a clear first message for you to send on WhatsApp or by email.",
    privacyNote:
      "This page does not send or store anything you type. Your message goes only when you choose to send it from WhatsApp or your email app.",
    readyTitle: "Your message is ready",
    readyBody:
      "Check it, then open WhatsApp or your email app to send it. Nothing has been sent yet.",
  },
};
