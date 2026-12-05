import { renderSocialCard, socialCardSize } from "@/components/seo/social-card";
import { businessRecords } from "@/content/business-records";
import { pageShareAlt } from "@/lib/seo";

export const alt = pageShareAlt("Business records", businessRecords.hero.title);
export const size = socialCardSize;
export const contentType = "image/png";

export default function Image() {
  return renderSocialCard({ eyebrow: "Business records", title: businessRecords.hero.title });
}
