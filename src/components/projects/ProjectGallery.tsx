import Image from "next/image";
import { cn } from "@/lib/cn";
import type { ImageAsset } from "@/types/content";
import { LightboxLink } from "./LightboxLink";

/**
 * Responsive image grid for a case study: one column, or two when there are
 * several images. Each image opens the full-size viewer; `startIndex` is the
 * position of the first image in the viewer (the cover image is 0).
 */
export function ProjectGallery({
  images,
  startIndex = 0,
}: {
  images: ImageAsset[];
  startIndex?: number;
}) {
  return (
    <ul className={cn("grid gap-6", images.length > 1 && "sm:grid-cols-2")}>
      {images.map((image, index) => (
        <li key={image.src}>
          <LightboxLink image={image} index={startIndex + index}>
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes={
                images.length > 1
                  ? "(min-width: 640px) 50vw, 100vw"
                  : "(min-width: 1280px) 1200px, 100vw"
              }
              className="h-auto w-full border border-concrete-200"
            />
          </LightboxLink>
        </li>
      ))}
    </ul>
  );
}
