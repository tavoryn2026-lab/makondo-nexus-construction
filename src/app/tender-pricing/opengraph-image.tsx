import { renderSocialCard, socialCardSize } from "@/components/seo/social-card";
import { tenderPricing } from "@/content/tender-pricing";
import { pageShareAlt } from "@/lib/seo";

export const alt = pageShareAlt("Tender pricing", tenderPricing.hero.title);
export const size = socialCardSize;
export const contentType = "image/png";

export default function Image() {
  return renderSocialCard({ eyebrow: "Tender pricing", title: tenderPricing.hero.title });
}
