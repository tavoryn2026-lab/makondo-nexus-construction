import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { ButtonArrow } from "./ButtonArrow";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "./button-styles";

interface ButtonLinkProps extends ComponentPropsWithoutRef<typeof Link> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  arrow?: boolean;
}

/** A link styled as a button, for navigation calls to action. */
export function ButtonLink({
  variant,
  size,
  arrow = false,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link className={buttonClasses({ variant, size, className })} {...props}>
      {children}
      {arrow ? <ButtonArrow /> : null}
    </Link>
  );
}
