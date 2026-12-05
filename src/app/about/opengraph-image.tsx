import { renderSocialCard, socialCardSize } from "@/components/seo/social-card";
import { about } from "@/content/about";
import { pageShareAlt } from "@/lib/seo";

export const alt = pageShareAlt("About", about.hero.title);
export const size = socialCardSize;
export const contentType = "image/png";

export default function Image() {
  return renderSocialCard({ eyebrow: "About", title: about.hero.title });
}
