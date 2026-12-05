/**
 * HTTP response headers sent with every route, set in next.config.ts.
 *
 * Kept free of imports so next.config.ts can read it, and pure so unit tests
 * can check it.
 *
 * Content-Security-Policy: a static policy (approved in the Phase 7 scope).
 * Next.js adds small inline scripts to every prerendered page, so a strict
 * nonce-based policy would force every page to render per request. This
 * policy keeps pages prerendered and still allows nothing from other
 * origins: no third-party scripts, styles, fonts, images, frames or
 * connections, no plugins, no framing and no form posts elsewhere.
 * `upgrade-insecure-requests` and HSTS are left to the host that serves the
 * site over HTTPS: on plain-HTTP localhost they would break local testing.
 */

interface SecurityHeaderOptions {
  /** Development server: React needs eval for debugging, and HMR needs websockets. */
  isDev: boolean;
  /** Send X-Robots-Tag so crawlers that skip the HTML still see noindex. */
  noIndex: boolean;
}

export interface Header {
  key: string;
  value: string;
}

export function contentSecurityPolicy({ isDev }: Pick<SecurityHeaderOptions, "isDev">): string {
  const directives: Record<string, string[]> = {
    "default-src": ["'self'"],
    "script-src": ["'self'", "'unsafe-inline'", ...(isDev ? ["'unsafe-eval'"] : [])],
    "style-src": ["'self'", "'unsafe-inline'"],
    "img-src": ["'self'", "data:", "blob:"],
    "font-src": ["'self'"],
    "connect-src": ["'self'", ...(isDev ? ["ws:"] : [])],
    "media-src": ["'self'"],
    "manifest-src": ["'self'"],
    "worker-src": ["'self'"],
    "frame-src": ["'none'"],
    "object-src": ["'none'"],
    "base-uri": ["'self'"],
    "form-action": ["'self'"],
    "frame-ancestors": ["'none'"],
  };
  return Object.entries(directives)
    .map(([name, values]) => `${name} ${values.join(" ")}`)
    .join("; ");
}

export function securityHeaders({ isDev, noIndex }: SecurityHeaderOptions): Header[] {
  return [
    { key: "Content-Security-Policy", value: contentSecurityPolicy({ isDev }) },
    { key: "X-Content-Type-Options", value: "nosniff" },
    // Older browsers that ignore frame-ancestors.
    { key: "X-Frame-Options", value: "DENY" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    {
      key: "Permissions-Policy",
      value:
        "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=(), interest-cohort=()",
    },
    { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
    { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
    ...(noIndex ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] : []),
  ];
}
