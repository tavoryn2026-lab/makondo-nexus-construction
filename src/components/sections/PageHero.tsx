import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/cn";
import type { ImageAsset } from "@/types/content";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  intro: string;
  /** A phrase within the title to show in the blue-to-green logo gradient. */
  highlight?: string;
  /** Omit for a compact, text-only hero (used where a form is the focus). */
  image?: ImageAsset;
  /** A coded illustration for the right column, used instead of `image`. */
  visual?: ReactNode;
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
 *
 * Motion: the eyebrow, intro and green corner ease in once on load. The h1
 * and image are never faded, so the largest contentful paint is not delayed.
 */
export function PageHero({
  eyebrow,
  title,
  intro,
  highlight,
  image,
  visual,
  children,
  size = "default",
}: PageHeroProps) {
  const hasMedia = Boolean(image ?? visual);
  return (
    <section className="relative overflow-hidden bg-charcoal-950 nexus-glow text-white">
      <Container className="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:py-24">
        <div className={hasMedia ? "lg:col-span-6" : "lg:col-span-9"}>
          <Eyebrow tone="dark" data-enter="">
            {eyebrow}
          </Eyebrow>
          <h1
            className={cn(
              "mt-5 font-bold text-balance",
              size === "large"
                ? "text-[clamp(1.875rem,1rem+3vw,3.75rem)] leading-[1.02] font-extrabold hyphens-auto uppercase font-stretch-expanded"
                : "text-h1",
            )}
          >
            <HighlightedTitle title={title} highlight={highlight} />
          </h1>
          <p
            data-enter=""
            style={{ "--enter-step": 1 } as CSSProperties}
            className="mt-6 max-w-xl text-lead text-steel-300"
          >
            {intro}
          </p>
          {/* Buttons and preview notices are never animated, so they
              are visible and usable from the first frame. */}
          {children ? <div className="mt-10">{children}</div> : null}
        </div>
        {hasMedia ? (
          <div className="relative lg:col-span-6">
            <div
              aria-hidden="true"
              data-enter="corner"
              className="absolute -top-3 -right-3 h-24 w-24 border-t-4 border-r-4 border-green-500 sm:-top-4 sm:-right-4"
            />
            {image ? (
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                preload
                fetchPriority="high"
                sizes="(min-width: 1280px) 600px, (min-width: 1024px) 50vw, 100vw"
                className="relative h-auto w-full border border-white/10"
              />
            ) : (
              <div className="relative">{visual}</div>
            )}
          </div>
        ) : null}
      </Container>
    </section>
  );
}

/** Renders the title with one phrase in the logo gradient, if it appears. */
function HighlightedTitle({ title, highlight }: { title: string; highlight?: string }) {
  const at = highlight ? title.indexOf(highlight) : -1;
  if (!highlight || at < 0) return title;
  return (
    <>
      {title.slice(0, at)}
      <span className="text-gradient-nexus">{highlight}</span>
      {title.slice(at + highlight.length)}
    </>
  );
}
