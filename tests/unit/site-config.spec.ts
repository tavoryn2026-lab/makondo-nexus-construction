import { expect, test } from "@playwright/test";
import { SITE_NO_INDEX } from "../../src/config/indexing";
import { contentSecurityPolicy, securityHeaders } from "../../src/config/security-headers";
import { LOCAL_SITE_URL, resolveSiteUrl } from "../../src/lib/site-url";

/** Phase 7: indexing safeguards, site URL guard and security headers. */

test.describe("indexing safeguard", () => {
  test("the demonstration site stays noindex", () => {
    // Making the site indexable is a deliberate, reviewed decision: change
    // this test together with SITE_NO_INDEX and set NEXT_PUBLIC_SITE_URL.
    expect(SITE_NO_INDEX).toBe(true);
  });
});

test.describe("resolveSiteUrl", () => {
  test("falls back to localhost while the site is noindex", () => {
    expect(resolveSiteUrl({ envUrl: undefined, noIndex: true, isProduction: true })).toBe(
      LOCAL_SITE_URL,
    );
    expect(resolveSiteUrl({ envUrl: "  ", noIndex: true, isProduction: true })).toBe(
      LOCAL_SITE_URL,
    );
  });

  test("allows localhost for an indexable development server", () => {
    expect(resolveSiteUrl({ envUrl: undefined, noIndex: false, isProduction: false })).toBe(
      LOCAL_SITE_URL,
    );
  });

  test("stops an indexable production build that has no site URL", () => {
    expect(() => resolveSiteUrl({ envUrl: undefined, noIndex: false, isProduction: true })).toThrow(
      /NEXT_PUBLIC_SITE_URL must be set/,
    );
  });

  test("requires https for an indexable production build", () => {
    expect(() =>
      resolveSiteUrl({ envUrl: "http://example.com", noIndex: false, isProduction: true }),
    ).toThrow(/https/);
    expect(
      resolveSiteUrl({ envUrl: "https://example.com", noIndex: false, isProduction: true }),
    ).toBe("https://example.com");
  });

  test("keeps only the origin, so paths join cleanly", () => {
    expect(
      resolveSiteUrl({
        envUrl: "https://example.com/some/path/",
        noIndex: true,
        isProduction: true,
      }),
    ).toBe("https://example.com");
  });

  test("rejects invalid or non-web URLs", () => {
    expect(() =>
      resolveSiteUrl({ envUrl: "not a url", noIndex: true, isProduction: false }),
    ).toThrow(/not a valid URL/);
    expect(() =>
      resolveSiteUrl({ envUrl: "ftp://example.com", noIndex: true, isProduction: false }),
    ).toThrow(/http or https/);
  });
});

test.describe("security headers", () => {
  test("the production policy allows nothing from other origins and no eval", () => {
    const csp = contentSecurityPolicy({ isDev: false });
    expect(csp).toContain("default-src 'self'");
    expect(csp).toContain("object-src 'none'");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain("form-action 'self'");
    expect(csp).toContain("base-uri 'self'");
    expect(csp).not.toContain("unsafe-eval");
    expect(csp).not.toContain("ws:");
    expect(csp).not.toMatch(/https?:|\*/);
  });

  test("the development policy adds only what the dev server needs", () => {
    const csp = contentSecurityPolicy({ isDev: true });
    expect(csp).toContain("'unsafe-eval'");
    expect(csp).toContain("connect-src 'self' ws:");
  });

  test("noindex adds X-Robots-Tag; every other header is always sent", () => {
    const keys = (noIndex: boolean) =>
      securityHeaders({ isDev: false, noIndex }).map((header) => header.key);
    expect(keys(true)).toContain("X-Robots-Tag");
    expect(keys(false)).not.toContain("X-Robots-Tag");
    for (const key of [
      "Content-Security-Policy",
      "X-Content-Type-Options",
      "X-Frame-Options",
      "Referrer-Policy",
      "Permissions-Policy",
      "Cross-Origin-Opener-Policy",
    ]) {
      expect(keys(false)).toContain(key);
    }
  });
});
