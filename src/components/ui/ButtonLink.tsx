import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { ButtonArrow } from "./ButtonArrow";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "./button-styles";

interface ButtonLinkProps extends ComponentPropsWithoutRef<typeof Link> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  arrow?: boolean;
  /** Open in a new tab (for WhatsApp and other sites), announced to screen readers. */
  external?: boolean;
}

/**
 * A link styled as a button, for calls to action. Site paths use next/link;
 * tel:, mailto: and other sites use a plain anchor.
 */
export function ButtonLink({
  variant,
  size,
  arrow = false,
  external = false,
  className,
  children,
  href,
  ...props
}: ButtonLinkProps) {
  const classes = buttonClasses({ variant, size, className });
  const content = (
    <>
      {children}
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
      {arrow ? <ButtonArrow /> : null}
    </>
  );
  if (typeof href === "string" && !href.startsWith("/")) {
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...(props as ComponentPropsWithoutRef<"a">)}
      >
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...props}>
      {content}
    </Link>
  );
}
