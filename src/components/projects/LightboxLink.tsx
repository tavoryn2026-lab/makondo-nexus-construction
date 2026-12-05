import { Expand } from "lucide-react";
import type { ReactNode } from "react";
import type { ImageAsset } from "@/types/content";

/**
 * Link around a case-study image. Without JavaScript it opens the full-size
 * file; with JavaScript the <Lightbox> on the page opens it in the viewer.
 * The image's alt text is the link text, plus "(view full size)".
 */
export function LightboxLink({
  image,
  index,
  children,
}: {
  image: ImageAsset;
  index: number;
  children: ReactNode;
}) {
  return (
    <a
      href={image.src}
      data-lightbox={index}
      className="group/zoom relative block cursor-zoom-in focus-visible:outline-offset-4"
    >
      {children}
      <span className="sr-only"> (view full size)</span>
      <span
        aria-hidden="true"
        className="absolute right-3 bottom-3 inline-flex size-10 items-center justify-center bg-charcoal-950/85 text-white opacity-80 transition-[opacity,background-color] duration-200 group-hover/zoom:bg-orange-500 group-hover/zoom:text-charcoal-950 group-hover/zoom:opacity-100 group-focus-visible/zoom:bg-orange-500 group-focus-visible/zoom:text-charcoal-950 group-focus-visible/zoom:opacity-100"
      >
        <Expand className="size-4" />
      </span>
    </a>
  );
}
