import { expect, test, type Page } from "@playwright/test";
import { projects } from "../../src/content/projects";

/**
 * Phase 7: production-readiness checks against the production build.
 * Security headers and Content-Security-Policy, indexing safeguards, share
 * images, structured data, 404s and WCAG 2.2 target size. These run in every
 * browser engine the suite is run with (Chromium, Firefox and WebKit in CI).
 */

const pages = ["/", "/about", "/services", "/projects", "/process", "/contact"];
const caseStudies = projects.map((project) => `/projects/${project.slug}`);
const routes = [...pages, ...caseStudies];

/** Collect CSP violations reported by the browser, from the first script on. */
async function watchCspViolations(page: Page) {
  await page.addInitScript(() => {
    const store: string[] = [];
    (window as unknown as { __cspViolations: string[] }).__cspViolations = store;
    document.addEventListener("securitypolicyviolation", (event) => {
      store.push(`${event.effectiveDirective} blocked ${event.blockedURI || "inline"}`);
    });
  });
  return () =>
    page.evaluate(() => (window as unknown as { __cspViolations: string[] }).__cspViolations);
}

test.describe("security headers", () => {
  test.skip(({ isMobile }) => isMobile, "Header checks run once per engine");

  for (const path of ["/", "/contact", caseStudies[0], "/missing-page", "/opengraph-image"]) {
    test(`${path} sends the security headers and no framework banner`, async ({ request }) => {
      const response = await request.get(path);
      const headers = response.headers();
      const csp = headers["content-security-policy"];
      expect(csp).toBeTruthy();
      for (const directive of [
        "default-src 'self'",
        "script-src 'self' 'unsafe-inline'",
        "style-src 'self' 'unsafe-inline'",
        "img-src 'self' data: blob:",
        "font-src 'self'",
        "connect-src 'self'",
        "frame-src 'none'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        "frame-ancestors 'none'",
      ]) {
        expect(csp).toContain(directive);
      }
      // The production build must never allow eval or websockets.
      expect(csp).not.toContain("unsafe-eval");
      expect(csp).not.toContain("ws:");
      expect(csp).not.toMatch(/https?:\/\//);

      expect(headers["x-content-type-options"]).toBe("nosniff");
      expect(headers["x-frame-options"]).toBe("DENY");
      expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
      expect(headers["permissions-policy"]).toContain("camera=()");
      expect(headers["permissions-policy"]).toContain("geolocation=()");
      expect(headers["cross-origin-opener-policy"]).toBe("same-origin");
      expect(headers["x-robots-tag"]).toBe("noindex, nofollow");
      expect(headers["x-powered-by"]).toBeUndefined();
    });
  }
});

test.describe("Content-Security-Policy in the browser", () => {
  for (const route of routes) {
    test(`${route} loads without any CSP violation`, async ({ page }) => {
      const violations = await watchCspViolations(page);
      await page.goto(route);
      await page.waitForLoadState("networkidle");
      // Scroll through so lazy images and scroll effects run too.
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await page.waitForLoadState("networkidle");
      expect(await violations()).toEqual([]);
    });
  }

  test("interactive features run without any CSP violation", async ({ page, isMobile }) => {
    const violations = await watchCspViolations(page);

    // Project filter and client-side navigation to a case study.
    await page.goto("/projects");
    await page.getByRole("button", { name: "Commercial" }).click();
    await page
      .getByRole("link", { name: /Marula Junction/ })
      .first()
      .click();
    await expect(page.locator("h1:visible")).toContainText("Marula Junction");

    // Lightbox.
    await page
      .getByRole("link", { name: /view full size/ })
      .first()
      .click();
    await expect(page.getByRole("dialog", { name: "Image viewer" })).toBeVisible();
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("Escape");

    // Mobile menu.
    if (isMobile) {
      await page.getByRole("button", { name: "Open menu" }).click();
      await page.keyboard.press("Escape");
    }

    // FAQ.
    await page.goto("/services");
    await page.locator("summary").first().click();

    // The enquiry form, with errors and then a valid demonstration submit.
    await page.goto("/contact");
    await page.getByRole("button", { name: "Check my enquiry" }).click();
    await expect(page.getByRole("alert").first()).toBeVisible();
    await page.getByLabel(/^Full name/).fill("Test Visitor");
    await page.getByLabel(/^Email address/).fill("visitor@example.co.za");
    await page.getByLabel("Residential (home owner)").check();
    await page.getByLabel(/^Service needed/).selectOption("renovations-and-extensions");
    await page.getByLabel(/^Project province/).selectOption("Gauteng");
    await page.getByLabel(/^Indicative budget/).selectOption("500k-2m");
    await page.getByLabel(/^Preferred start/).selectOption("3-6-months");
    await page.getByLabel(/^Project details/).fill("A second-storey extension with two bedrooms.");
    await page.getByRole("checkbox").check();
    await page.getByRole("button", { name: "Check my enquiry" }).click();
    await expect(
      page.getByRole("status").filter({ hasText: "This was a demonstration" }),
    ).toBeVisible();

    expect(await violations()).toEqual([]);
  });

  test("the page cannot be framed by another site", async ({ page }) => {
    // frame-ancestors 'none' and X-Frame-Options DENY: an embedding page gets an empty frame.
    await page.goto("/");
    const blocked = await page.evaluate(async () => {
      const frame = document.createElement("iframe");
      frame.src = "/about";
      document.body.append(frame);
      await new Promise((resolve) => setTimeout(resolve, 1500));
      try {
        return !frame.contentDocument?.querySelector("h1");
      } catch {
        return true;
      }
    });
    expect(blocked).toBe(true);
  });
});

test.describe("privacy", () => {
  test("no page contacts another host, sets a cookie or uses storage", async ({ page }) => {
    const origin = new URL(test.info().project.use.baseURL!).origin;
    const external: string[] = [];
    page.on("request", (request) => {
      const url = new URL(request.url());
      if (!["http:", "https:"].includes(url.protocol)) return;
      if (url.origin !== origin) external.push(request.url());
    });
    for (const route of routes) {
      await page.goto(route);
      await page.waitForLoadState("networkidle");
    }
    expect(external).toEqual([]);
    expect(await page.context().cookies()).toEqual([]);
    expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
  });
});

test.describe("indexing safeguards", () => {
  test.skip(({ isMobile }) => isMobile, "Indexing checks run once per engine");

  test("every page, the 404 page and the style guide are noindex", async ({ page }) => {
    for (const path of [...routes, "/styleguide", "/missing-page"]) {
      await page.goto(path);
      // The 404 page also gets Next.js's own noindex tag; every tag must say noindex.
      const robots = await page
        .locator('meta[name="robots"]')
        .evaluateAll((tags) => tags.map((tag) => tag.getAttribute("content")));
      expect(robots.length, path).toBeGreaterThan(0);
      for (const content of robots) expect(content, path).toMatch(/noindex/);
      expect(robots, path).toContain("noindex, nofollow");
    }
  });

  test("robots.txt blocks every crawler and does not advertise the sitemap", async ({
    request,
  }) => {
    const text = await (await request.get("/robots.txt")).text();
    expect(text).toMatch(/User-Agent: \*\s+Disallow: \//);
    expect(text).not.toMatch(/^Allow:/m);
    expect(text).not.toMatch(/Sitemap:/i);
  });

  test("every sitemap URL resolves and the style guide is left out", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    const paths = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
    expect(paths).toHaveLength(routes.length);
    expect(paths).not.toContain("/styleguide");
    for (const path of paths) {
      expect((await request.get(path)).status(), path).toBe(200);
    }
  });
});

test.describe("share images and structured data", () => {
  test.skip(({ isMobile }) => isMobile, "Metadata checks run once per engine");

  test("every page has an Open Graph and Twitter image with alt text", async ({ page }) => {
    for (const route of routes) {
      await page.goto(route);
      for (const selector of ['meta[property="og:image"]', 'meta[name="twitter:image"]']) {
        await expect(page.locator(selector), `${route} ${selector}`).toHaveAttribute(
          "content",
          /\/opengraph-image$/,
        );
      }
      await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute(
        "content",
        /fictional/i,
      );
      await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute(
        "content",
        "1200",
      );
    }
  });

  test("the share image is a 1200 by 630 PNG", async ({ request }) => {
    const response = await request.get("/opengraph-image");
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toBe("image/png");
    const png = await response.body();
    // PNG signature, then the IHDR chunk with width and height.
    expect(png.subarray(1, 4).toString()).toBe("PNG");
    expect(png.readUInt32BE(16)).toBe(1200);
    expect(png.readUInt32BE(20)).toBe(630);
  });

  test("structured data is valid JSON and says the company is fictional", async ({ page }) => {
    await page.goto("/");
    const home = await page
      .locator('script[type="application/ld+json"]')
      .evaluateAll((nodes) => nodes.map((node) => JSON.parse(node.textContent ?? "")));
    expect(home).toHaveLength(1);
    expect(home[0]["@type"]).toBe("Organization");
    expect(home[0].description).toMatch(/fictional/i);
    for (const key of ["telephone", "address", "aggregateRating", "review", "award"]) {
      expect(home[0]).not.toHaveProperty(key);
    }

    await page.goto(caseStudies[0]);
    const study = await page
      .locator('script[type="application/ld+json"]')
      .evaluateAll((nodes) => nodes.map((node) => JSON.parse(node.textContent ?? "")));
    const breadcrumbs = study.find((item) => item["@type"] === "BreadcrumbList");
    expect(breadcrumbs.itemListElement.map((item: { position: number }) => item.position)).toEqual([
      1, 2, 3,
    ]);
  });
});

test.describe("404 handling", () => {
  test.skip(({ isMobile }) => isMobile, "Status checks run once per engine");

  for (const path of [
    "/missing-page",
    "/projects/not-a-project",
    "/services/extra",
    "/about/team",
    "/projects/kestrel-lane-family-home-extension/extra",
  ]) {
    test(`${path} returns a real 404 with a way back`, async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(404);
      await expect(page.locator("h1")).toBeVisible();
      await expect(page.getByRole("link", { name: /home/i }).first()).toBeVisible();
    });
  }
});

test.describe("WCAG 2.2 target size (2.5.8)", () => {
  for (const route of [...pages, caseStudies[0], "/missing-page"]) {
    test(`${route}: every control is at least 24 by 24 px`, async ({ page }) => {
      await page.goto(route);
      const small = await page.evaluate(() =>
        [
          ...document.querySelectorAll<HTMLElement>(
            "a[href], button, input, select, textarea, summary, [role='button']",
          ),
        ]
          .filter((el) => {
            const style = getComputedStyle(el);
            const box = el.getBoundingClientRect();
            // Links inside a sentence are exempt (inline exception), and
            // visually hidden elements such as the skip link take no space.
            if (style.display === "inline" || box.width <= 1 || box.height <= 1) return false;
            if (style.visibility === "hidden" || el.closest("[hidden], [inert]")) return false;
            return box.width < 24 || box.height < 24;
          })
          .map((el) => {
            const box = el.getBoundingClientRect();
            const name = el.getAttribute("aria-label") ?? el.textContent?.trim().slice(0, 30);
            return `${el.tagName.toLowerCase()} "${name}" ${Math.round(box.width)}x${Math.round(box.height)}`;
          }),
      );
      expect(small).toEqual([]);
    });
  }
});

test.describe("WCAG 2.2 non-text contrast (1.4.11)", () => {
  test.skip(({ isMobile }) => isMobile, "Colour checks run once per engine");

  test("form field borders have at least 3:1 contrast with the page", async ({ page }) => {
    await page.goto("/contact");
    const ratios = await page.evaluate(() => {
      // Resolve any CSS colour (including oklab with alpha) to sRGB over white.
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 1;
      const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
      const toRgb = (colour: string) => {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, 1, 1);
        ctx.fillStyle = colour;
        ctx.fillRect(0, 0, 1, 1);
        return [...ctx.getImageData(0, 0, 1, 1).data.slice(0, 3)];
      };
      const luminance = (rgb: number[]) => {
        const [r, g, b] = rgb.map((v) => {
          const c = v / 255;
          return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      };
      const fields = [
        ...document.querySelectorAll<HTMLElement>(
          "form input:not([type=radio]):not([type=checkbox]):not([type=hidden]), form select, form textarea",
        ),
        ...[...document.querySelectorAll<HTMLInputElement>("form input[type=radio]")].map((radio) =>
          radio.closest("label")!,
        ),
      ];
      return fields.map((field) => {
        const border = luminance(toRgb(getComputedStyle(field).borderTopColor));
        const white = 1;
        return {
          name: field.getAttribute("name") ?? field.textContent?.trim(),
          ratio: (Math.max(border, white) + 0.05) / (Math.min(border, white) + 0.05),
        };
      });
    });
    expect(ratios.length).toBeGreaterThan(5);
    for (const { name, ratio } of ratios) expect(ratio, String(name)).toBeGreaterThanOrEqual(3);
  });
});

test.describe("console", () => {
  test("no page logs an error or a hydration warning", async ({ page }) => {
    const messages: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error" || /hydrat/i.test(message.text())) {
        messages.push(`${page.url()}: ${message.text().slice(0, 200)}`);
      }
    });
    page.on("pageerror", (error) => messages.push(`${page.url()}: ${error.message}`));
    for (const route of routes) {
      await page.goto(route);
      await page.waitForLoadState("networkidle");
    }
    // The form's character counter renders on the server and in the browser.
    await page.goto("/contact");
    await page.getByLabel(/^Project details/).fill("x".repeat(1850));
    await expect(page.getByText("1 850 of 2 000 characters")).toBeVisible();
    expect(messages).toEqual([]);
  });
});
