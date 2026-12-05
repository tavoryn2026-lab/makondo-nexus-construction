import Image from "next/image";
import Link from "next/link";
import { brand } from "@/config/brand";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { Wordmark } from "./Wordmark";

interface LogoProps {
  tone?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  /** Wrap in a link to the home page (default true). */
  href?: string | null;
  className?: string;
}

/**
 * The site logo. Renders the coded wordmark while brand.logoMode is "text",
 * or the uploaded logo file when it is "image".
 */
export function Logo({ tone = "dark", size = "md", href = "/", className }: LogoProps) {
  const content =
    brand.logoMode === "image" ? (
      <Image
        src={tone === "dark" ? brand.logo.onDark : brand.logo.onLight}
        alt={site.name}
        width={brand.logo.width}
        height={brand.logo.height}
        loading="eager"
        className="h-10 w-auto sm:h-12"
      />
    ) : (
      <Wordmark tone={tone} size={size} />
    );

  if (href === null) return <span className={className}>{content}</span>;

  return (
    <Link href={href} className={cn("inline-flex shrink-0 outline-offset-4", className)}>
      {content}
      {/* Visible name stays first in the accessible name (WCAG 2.5.3 label in name). */}
      <span className="sr-only">home page</span>
    </Link>
  );
}
