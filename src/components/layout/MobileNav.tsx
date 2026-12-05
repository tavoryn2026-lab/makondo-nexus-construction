"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { cn } from "@/lib/cn";
import type { CallToAction, ContactChannel, NavItem } from "@/types/content";
import { isActivePath } from "./nav";
import { BreakableText } from "@/components/ui/BreakableText";

interface MobileNavProps {
  items: NavItem[];
  cta: CallToAction;
  contacts: ContactChannel[];
  notice: string;
}

/**
 * Full-screen menu for small and medium screens, built on the native modal
 * <dialog>: the browser traps focus, closes on Escape, makes the rest of the
 * page inert and returns focus to the menu button on close.
 */
export function MobileNav({ items, cta, contacts, notice }: MobileNavProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const dialogId = useId();

  function show() {
    dialogRef.current?.showModal();
    setOpen(true);
  }

  function close() {
    dialogRef.current?.close();
  }

  // Close the menu if the viewport grows to the desktop layout.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 64rem)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) dialogRef.current?.close();
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={show}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={dialogId}
        className="inline-flex size-11 items-center justify-center border border-white/20 text-white transition-colors hover:border-lime-400 hover:text-lime-300"
      >
        <Menu aria-hidden="true" className="size-5" />
        <span className="sr-only">Open menu</span>
      </button>

      <dialog
        ref={dialogRef}
        id={dialogId}
        aria-label="Site menu"
        onClose={() => setOpen(false)}
        className="mobile-menu m-0 h-dvh max-h-none w-full max-w-none bg-charcoal-950 blueprint-grid p-0 text-white backdrop:bg-charcoal-950/60"
      >
        <div className="flex min-h-full flex-col px-5 pb-8 sm:px-8">
          <div className="flex h-20 items-center justify-between">
            <Logo tone="dark" size="sm" href="/" />
            <button
              type="button"
              onClick={close}
              autoFocus
              className="inline-flex size-11 items-center justify-center border border-white/20 transition-colors hover:border-lime-400 hover:text-lime-300"
            >
              <X aria-hidden="true" className="size-5" />
              <span className="sr-only">Close menu</span>
            </button>
          </div>

          <nav aria-label="Mobile" className="mt-6 flex-1">
            <ol className="border-t border-white/10">
              {items.map((item, index) => {
                const active = isActivePath(pathname, item.href);
                return (
                  <li
                    key={item.href}
                    className="mobile-menu-item border-b border-white/10"
                    style={{ "--item-index": index } as CSSProperties}
                  >
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "group flex min-h-16 items-baseline gap-5 py-4 transition-colors",
                        active ? "text-lime-400" : "text-white hover:text-lime-300",
                      )}
                    >
                      <span aria-hidden="true" className="font-mono text-xs text-steel-500">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-2xl font-bold uppercase font-stretch-expanded sm:text-3xl">
                        {item.label}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </nav>

          <div className="mt-10 space-y-6">
            <ButtonLink href={cta.href} onClick={close} size="lg" arrow className="w-full">
              {cta.label}
            </ButtonLink>
            <dl className="grid gap-3 text-sm sm:grid-cols-2">
              {contacts.map((c) => (
                <div key={c.label}>
                  <dt className="font-mono text-xs tracking-widest text-steel-400 uppercase">
                    {c.label}
                  </dt>
                  <dd className="mt-1 text-steel-300">
                    {c.href ? (
                      <a
                        href={c.href}
                        {...(c.href.startsWith("https://")
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="inline-flex min-h-10 items-center text-white underline decoration-lime-400 underline-offset-4"
                      >
                        <BreakableText text={c.value} />
                        {c.href.startsWith("https://") ? (
                          <span className="sr-only"> (opens in a new tab)</span>
                        ) : null}
                      </a>
                    ) : (
                      c.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="text-xs text-steel-400">{notice}</p>
          </div>
        </div>
      </dialog>
    </div>
  );
}
