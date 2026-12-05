import { MessageSquareText, Phone } from "lucide-react";
import { site } from "@/content/site";

/**
 * Quick contact bar fixed to the bottom of small screens: WhatsApp (the
 * company's preferred first contact) and a phone call. Plain links, so it
 * works without JavaScript. Hidden from large screens, where the header
 * call to action is always visible. The body reserves its height, so it
 * never covers the end of the page.
 */
export function MobileContactBar() {
  const { whatsapp, phone } = site.contact;
  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-white/10 bg-charcoal-950 pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <a
        href={whatsapp.href}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-14 items-center justify-center gap-2 bg-lime-400 font-semibold text-charcoal-950 hover:bg-lime-300 focus-visible:bg-lime-300"
      >
        <MessageSquareText aria-hidden="true" className="size-5" />
        WhatsApp
        <span className="sr-only"> Makondo Nexus (opens in a new tab)</span>
      </a>
      <a
        href={phone.href}
        className="flex min-h-14 items-center justify-center gap-2 font-semibold text-white hover:text-lime-300 focus-visible:text-lime-300"
      >
        <Phone aria-hidden="true" className="size-5" />
        Call
        <span className="sr-only"> {phone.value}</span>
      </a>
    </nav>
  );
}
