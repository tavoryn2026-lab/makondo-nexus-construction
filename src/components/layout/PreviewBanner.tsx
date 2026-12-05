import { site } from "@/content/site";

/** Site-wide notice that this is a redesign preview, not the live site. Not dismissible. */
export function PreviewBanner() {
  return (
    <div
      role="note"
      aria-label="Preview notice"
      className="border-b border-white/10 bg-charcoal-900 text-steel-300"
    >
      <p className="mx-auto flex max-w-site items-center justify-center gap-2.5 px-5 py-2 text-center text-xs leading-snug sm:px-8 lg:px-10">
        <span aria-hidden="true" className="size-1.5 shrink-0 bg-orange-500" />
        {site.previewNotice}
      </p>
    </div>
  );
}
