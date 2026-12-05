"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { ImageAsset } from "@/types/content";

/**
 * Full-size image viewer for a case study, built on the native modal
 * <dialog>: the browser keeps focus inside it, closes it on Escape and makes
 * the rest of the page inert.
 *
 * Progressive enhancement: each image on the page is a normal link to the
 * full-size file, marked with data-lightbox="<index>". Without JavaScript the
 * link simply opens the image. With JavaScript this component intercepts the
 * click (or Enter) and shows the viewer instead, then returns focus to the
 * link when it closes.
 */
export function Lightbox({ images }: { images: ImageAsset[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const [index, setIndex] = useState<number | null>(null);
  const count = images.length;

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) return;
      // Let people open the image in a new tab or window as usual.
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest<HTMLAnchorElement>("a[data-lightbox]");
      if (!link) return;
      const target = Number(link.dataset.lightbox);
      if (!Number.isInteger(target) || target < 0 || target >= count) return;
      event.preventDefault();
      triggerRef.current = link;
      setIndex(target);
      dialogRef.current?.showModal();
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [count]);

  function close() {
    dialogRef.current?.close();
  }

  function step(delta: number) {
    setIndex((current) => (current === null ? current : (current + delta + count) % count));
  }

  const image = index === null ? null : images[index];

  return (
    <dialog
      ref={dialogRef}
      aria-label="Image viewer"
      onClose={() => {
        setIndex(null);
        triggerRef.current?.focus();
      }}
      onClick={(event) => {
        // A click on the backdrop closes the viewer: the dialog itself, or the
        // empty space around the image (elements marked data-backdrop). Clicks
        // on the image, caption and buttons do not.
        const target = event.target as HTMLElement;
        if (target === event.currentTarget || target.hasAttribute("data-backdrop")) close();
      }}
      onKeyDown={(event) => {
        if (count < 2) return;
        if (event.key === "ArrowRight") {
          event.preventDefault();
          step(1);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          step(-1);
        }
      }}
      className="lightbox m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 text-white backdrop:bg-charcoal-950/95"
    >
      {image ? (
        <div data-backdrop="" className="lightbox-content flex h-full flex-col px-4 py-4 sm:px-8">
          <div data-backdrop="" className="flex items-center justify-between gap-4">
            <p
              aria-live="polite"
              className="font-mono text-xs tracking-widest text-steel-300 uppercase"
            >
              Image {index! + 1} of {count}
            </p>
            <button
              type="button"
              onClick={close}
              autoFocus
              className="inline-flex size-11 items-center justify-center border border-white/30 transition-colors hover:border-orange-500 hover:text-orange-500"
            >
              <X aria-hidden="true" className="size-5" />
              <span className="sr-only">Close image viewer</span>
            </button>
          </div>
          <figure
            data-backdrop=""
            className="flex min-h-0 flex-1 flex-col items-center justify-center gap-4 py-4"
          >
            <Image
              key={image.src}
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="100vw"
              className="h-auto max-h-[calc(100dvh-11rem)] w-auto max-w-full object-contain"
            />
            <figcaption className="max-w-3xl text-center text-sm text-steel-300">
              {image.alt}
            </figcaption>
          </figure>
          {count > 1 ? (
            <div data-backdrop="" className="flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => step(-1)}
                className="inline-flex size-11 items-center justify-center border border-white/30 transition-colors hover:border-orange-500 hover:text-orange-500"
              >
                <ChevronLeft aria-hidden="true" className="size-5" />
                <span className="sr-only">Previous image</span>
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                className="inline-flex size-11 items-center justify-center border border-white/30 transition-colors hover:border-orange-500 hover:text-orange-500"
              >
                <ChevronRight aria-hidden="true" className="size-5" />
                <span className="sr-only">Next image</span>
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </dialog>
  );
}
