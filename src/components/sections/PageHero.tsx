import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { ConstructionScene } from "@/components/brand/ConstructionScene";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/cn";
import type { ImageAsset } from "@/types/content";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  intro: string;
  /** A phrase within the title to show in the white-to-lime accent gradient. */
  highlight?: string;
  /** Omit for a compact, text-only hero (used where a form is the focus). */
  image?: ImageAsset;
  /** A coded illustration for the right column, used instead of `image`. */
  visual?: ReactNode;
  /** Extra content under the intro: buttons, badges or notices. */
  children?: ReactNode;
  /** Larger type for the home page. */
  size?: "default" | "large";
  /** A thin strip of facts along the bottom of a large hero. */
  footer?: ReactNode;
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
  footer,
}: PageHeroProps) {
  const hasMedia = Boolean(image ?? visual);
  const large = size === "large";
  return (
    <section
      className={cn(
        "relative isolate overflow-hidden bg-charcoal-950 nexus-glow text-white",
        large && "hero-cinematic",
      )}
    >
      {/* Blueprint construction scene behind the hero (decorative). On
          large screens it sits to the right, faded into the text side. */}
      {image || visual ? null : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 hidden md:block"
        >
          <ConstructionScene
            id="hero-scene"
            className={cn(
              "absolute top-1/2 -translate-y-1/2",
              large
                ? "right-[-4%] w-[64%] max-w-[1000px] opacity-100"
                : "right-[-10%] w-[62%] max-w-[900px] opacity-55",
            )}
          />
          <div className="absolute inset-0 bg-linear-to-r from-charcoal-950 via-charcoal-950/85 to-charcoal-950/10" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-charcoal-950 to-transparent" />
        </div>
      )}
      {large ? (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 arch-grid [mask-image:radial-gradient(ellipse_70%_80%_at_70%_40%,#000_30%,transparent_75%)]" />
          <div className="absolute top-[-20%] right-[-10%] size-[60rem] rounded-full bg-[radial-gradient(closest-side,rgb(194_241_75/0.10),transparent)]" />
          <div className="absolute bottom-[-30%] left-[20%] size-[50rem] rounded-full bg-[radial-gradient(closest-side,rgb(120_150_190/0.10),transparent)]" />
        </div>
      ) : null}
      <HudFrame />
      <Container
        className={cn(
          "grid items-center gap-12 lg:grid-cols-12 lg:gap-10",
          large
            ? "pt-12 pb-10 sm:pt-16 lg:min-h-[40rem] lg:pt-10 lg:pb-12"
            : "py-14 sm:py-20 lg:py-28",
        )}
      >
        <div className={cn("relative z-10", hasMedia ? "lg:col-span-6" : "lg:col-span-8")}>
          <Eyebrow data-enter="">{eyebrow}</Eyebrow>
          <h1
            className={cn(
              "mt-5 font-bold text-balance",
              large
                ? "text-[clamp(1.875rem,0.9rem+3.6vw,4rem)] leading-[1.02] font-extrabold tracking-[-0.02em] font-stretch-expanded"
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
          {/* Buttons and preview notices are not animated on inner pages, so
              they are usable from the first frame. On the home page (no
              notices in the hero) the buttons join the timed entrance. */}
          {children ? (
            <div
              className="mt-10"
              {...(large
                ? { "data-enter": "", style: { "--enter-step": 2 } as CSSProperties }
                : {})}
            >
              {children}
            </div>
          ) : null}
        </div>
        {hasMedia ? (
          <div
            className={cn(
              "relative min-w-0",
              large
                ? "-mx-4 sm:mx-0 lg:col-span-6 lg:-mr-24 lg:-ml-4 xl:-mr-32"
                : "lg:col-span-6 lg:pl-6 xl:pl-10",
            )}
          >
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
      {footer ? (
        <div
          data-enter=""
          style={{ "--enter-step": 4 } as CSSProperties}
          className="relative border-t border-white/10 bg-charcoal-950/60 backdrop-blur-sm"
        >
          <Container>{footer}</Container>
        </div>
      ) : null}
      {/* Small screens: the scene sits under the text instead of behind it. */}
      {image || visual ? null : (
        <div aria-hidden="true" className="pointer-events-none -mt-6 px-4 pb-8 md:hidden">
          <ConstructionScene id="hero-scene-sm" className="w-full opacity-80" />
        </div>
      )}
    </section>
  );
}

/** Thin technical corner marks around the hero, like a drawing sheet's frame. */
function HudFrame() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-4 hidden sm:block lg:inset-6"
    >
      <span className="absolute top-0 left-0 size-6 border-t border-l border-white/25" />
      <span className="absolute top-0 right-0 size-6 border-t border-r border-white/25" />
      <span className="absolute bottom-0 left-0 size-6 border-b border-l border-white/25" />
      <span className="absolute right-0 bottom-0 size-6 border-r border-b border-lime-400/70" />
    </div>
  );
}

/** Renders the title with one phrase in the accent gradient, if it appears. */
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
