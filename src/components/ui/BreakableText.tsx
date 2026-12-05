/**
 * Text that may wrap at a sensible place: an email address breaks after the
 * "@" (proud@ / makondonexus.co.za) instead of mid-word in a narrow card.
 * Assistive technology reads the address whole, from a visually hidden copy,
 * because some name calculations treat the break point as a space.
 */
export function BreakableText({ text }: { text: string }) {
  const at = text.indexOf("@");
  if (at < 0) return text;
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.slice(0, at + 1)}
        <wbr />
        {text.slice(at + 1)}
      </span>
    </>
  );
}
