import Image from "next/image";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";
import type { CallToAction, ImageAsset } from "@/types/content";

interface IntroSplitProps {
  eyebrow: string;
  title: string;
  /** Id for the heading, so the parent section can reference it. */
  titleId?: string;
  body: string[];
  image: ImageAsset;
  cta?: CallToAction;
  /** Put the image on the left on large screens. */
  reverse?: boolean;
  children?: ReactNode;
}

/** Two-column text and image block for introductions and overviews. */
export function IntroSplit({
  eyebrow,
  title,
  titleId,
  body,
  image,
  cta,
  reverse,
  children,
}: IntroSplitProps) {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
      <div className={cn("lg:col-span-6", reverse && "lg:order-2")}>
        <SectionHeading id={titleId} eyebrow={eyebrow} title={title} />
        <div className="mt-6 space-y-4 text-charcoal-600">
          {body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        {children}
        {cta ? (
          <ButtonLink href={cta.href} variant="outline" arrow className="mt-8">
            {cta.label}
          </ButtonLink>
        ) : null}
      </div>
      <Reveal className={cn("relative lg:col-span-6", reverse && "lg:order-1")}>
        <div
          aria-hidden="true"
          className="absolute -bottom-3 -left-3 h-24 w-24 border-b-4 border-l-4 border-orange-500 sm:-bottom-4 sm:-left-4"
        />
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="(min-width: 1280px) 600px, (min-width: 1024px) 50vw, 100vw"
          className="relative h-auto w-full"
        />
      </Reveal>
    </div>
  );
}
