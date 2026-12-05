import type { ContactPageContent } from "@/types/content";
import { images } from "./images";

/**
 * Contact page content. The enquiry form is demonstration-only: it validates
 * in the browser and sends, logs and stores nothing.
 */
export const contact: ContactPageContent = {
  hero: {
    eyebrow: "Contact",
    title: "Tell us about your project",
    intro:
      "Share a few details and we will explain the next steps. This is a demonstration website, so no message is sent.",
    image: images.processHero,
  },
  form: {
    title: "Project enquiry",
    intro: "Fields marked with an asterisk (*) are required.",
    demoNotice:
      "Demonstration form: your details stay in your browser. Nothing is sent, saved or shared.",
    successTitle: "Thank you. This was a demonstration.",
    successBody:
      "Your enquiry passed validation, but because this is a demonstration website nothing was sent or saved. The form has been cleared.",
  },
  consent:
    "I understand that this is a demonstration form and that a real company would use my details only to respond to my enquiry, in line with the Protection of Personal Information Act (POPIA).",
};
