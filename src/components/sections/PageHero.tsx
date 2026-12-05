import Image from "next/image";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/cn";
import type { ImageAsset } from "@/types/content";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  intro: string;
  /** Omit for a compact, text-only hero (used where a form is the focus). */
  image?: ImageAsset;
  /** Extra content under the intro: buttons, badges or notices. */
  children?: ReactNode;
  /** Larger type for the home page. */
  size?: "default" | "large";
}

/**
 * Dark page hero: text on the left, framed image on the right (stacked on
 * small screens). The image sits beside the text rather than behind it, so
 * text contrast never depends on the photograph, and it keeps its natural
 * aspect ratio so nothing (including placeholder labels) is cropped.
 */
export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  children,
  size = "default",
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-charcoal-950 blueprint-grid text-white">
      <Container className="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:py-24">
        <div className={image ? "lg:col-span-6" : "lg:col-span-9"}>
          <Eyebrow tone="dark">{eyebrow}</Eyebrow>
          <h1
            className={cn(
              "mt-5 font-bold text-balance",
              size === "large"
                ? "text-[clamp(2.25rem,1.2rem+4.2vw,4.75rem)] leading-[0.98] font-extrabold uppercase font-stretch-expanded"
                : "text-h1",
            )}
          >
            {title}
          </h1>
          <p className="mt-6 max-w-xl text-lead text-steel-300">{intro}</p>
          {children ? <div className="mt-10">{children}</div> : null}
        </div>
        {image ? (
          <div className="relative lg:col-span-6">
            <div
              aria-hidden="true"
              className="absolute -top-3 -right-3 h-24 w-24 border-t-4 border-r-4 border-orange-500 sm:-top-4 sm:-right-4"
            />
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              priority
              sizes="(min-width: 1280px) 600px, (min-width: 1024px) 50vw, 100vw"
              className="relative h-auto w-full border border-white/10"
            />
          </div>
        ) : null}
      </Container>
    </section>
  );
}
