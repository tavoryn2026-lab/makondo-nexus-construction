/** First focusable element on every page: jumps keyboard users past the header. */
export function SkipLink() {
  return (
    <a
      href="#main"
      className="fixed top-3 left-3 z-[100] -translate-y-24 bg-orange-500 px-5 py-3 font-semibold text-charcoal-950 transition-transform focus-visible:translate-y-0"
    >
      Skip to main content
    </a>
  );
}
