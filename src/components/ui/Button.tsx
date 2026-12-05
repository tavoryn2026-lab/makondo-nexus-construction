import type { ComponentPropsWithoutRef } from "react";
import { ButtonArrow } from "./ButtonArrow";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "./button-styles";

interface ButtonProps extends ComponentPropsWithoutRef<"button"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Show a trailing arrow that animates on hover. */
  arrow?: boolean;
}

/** A <button> for actions. For navigation, use <ButtonLink>. */
export function Button({
  variant,
  size,
  arrow = false,
  className,
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button type={type} className={buttonClasses({ variant, size, className })} {...props}>
      {children}
      {arrow ? <ButtonArrow /> : null}
    </button>
  );
}
