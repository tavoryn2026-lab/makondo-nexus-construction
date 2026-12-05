import { renderSocialCard, socialCardSize } from "@/components/seo/social-card";
import { contact } from "@/content/contact";
import { pageShareAlt } from "@/lib/seo";

export const alt = pageShareAlt("Contact", contact.hero.title);
export const size = socialCardSize;
export const contentType = "image/png";

export default function Image() {
  return renderSocialCard({ eyebrow: "Contact", title: contact.hero.title });
}
