import { analyzeAccessibility } from "./helpers/axe";
import { expect, test, type Page } from "@playwright/test";
import { facts } from "../../src/content/facts";
import { tenderTiers } from "../../src/content/services";

/**
 * Behaviour: working links and calls to action, real contact links, the
 * tender tiers, redirects from the live site's addresses and the contact
 * page's message helper (which sends nothing itself).
 */

const pages = [
  "/",
  "/tender-pricing",
  "/business-records",
  "/about",
  "/contact",
  "/career-support",
  "/privacy",
];

/** Internal links on the page, split into paths and same-page anchors. */
async function internalLinks(page: Page) {
  return page.evaluate(() =>
    [...document.querySelectorAll<HTMLAnchorElement>("a[href]")]
      .map((a) => a.getAttribute("href")!)
      .filter((href) => href.startsWith("/") || href.startsWith("#")),
  );
}

test.describe("links and calls to action", () => {
  test.skip(({ isMobile }) => isMobile, "Link checks run once");

  test("every internal link and anchor on every page resolves", async ({ page, request }) => {
    const checked = new Map<string, number>();
    for (const route of pages) {
      await page.goto(route);
      for (const href of await internalLinks(page)) {
        const [path, hash] = href.split("#");
        const target = (path || route).split("?")[0];
        if (!checked.has(target)) {
          checked.set(target, (await request.get(target)).status());
        }
        expect(checked.get(target), `${href} on ${route}`).toBe(200);
        if (hash && hash !== "top") {
          if (target !== route) await page.goto(target);
          await expect(page.locator(`#${hash}`), `${href} on ${route}`).toHaveCount(1);
          if (target !== route) await page.goto(route);
        }
      }
    }
    expect(checked.size).toBeGreaterThanOrEqual(pages.length);
  });

  test("external links go only to the company's own WhatsApp, phone and email", async ({
    page,
  }) => {
    for (const route of pages) {
      await page.goto(route);
      const hrefs = await page.evaluate(() =>
        [...document.querySelectorAll<HTMLAnchorElement>("a[href]")]
          .map((a) => a.getAttribute("href")!)
          .filter((href) => !href.startsWith("/") && !href.startsWith("#")),
      );
      for (const href of hrefs) {
        const ok =
          href.startsWith(`https://wa.me/${facts.whatsappNumber}`) ||
          href === `tel:${facts.phoneInternational}` ||
          href.startsWith(`mailto:${facts.email}`) ||
          (route === "/privacy" &&
            (href.startsWith(`mailto:${facts.privacyContact.email}?`) ||
              href === `tel:${facts.privacyContact.phoneInternational}`));
        expect(ok, `${href} on ${route}`).toBe(true);
      }
    }
  });

  test("new-tab links are announced and isolated", async ({ page }) => {
    await page.goto("/contact");
    for (const link of await page.locator('a[target="_blank"]').all()) {
      await expect(link).toHaveAttribute("rel", /noopener/);
      await expect(link).toContainText("opens in a new tab");
    }
  });

  test("the hero call to action leads to the contact page", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("main").getByRole("link", { name: "Request a pricing quote" }).click();
    await expect(page).toHaveURL(/\/contact$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Tell us the task. We'll clarify the next step.",
    );
  });

  test("tender tiers show published fees and pre-select the service", async ({ page }) => {
    await page.goto("/tender-pricing");
    for (const tier of tenderTiers) {
      const card = page.locator(`li#${tier.slug}`);
      await expect(card.getByRole("heading", { level: 3 })).toHaveText(tier.title);
      await expect(card).toContainText(`R ${tier.fromZAR!.toLocaleString("en-ZA")}`);
    }
    await page.getByRole("link", { name: /Discuss standard pricing/ }).click();
    await expect(page).toHaveURL(/\/contact\?service=standard-pricing$/);
    await expect(page.getByLabel(/What do you need help with/)).toHaveValue("standard-pricing");
  });

  test("the BOQ line check starts from the illustrative figures", async ({ page }) => {
    await page.goto("/tender-pricing");
    const figure = page.getByRole("figure", { name: /Try a BOQ line check/ });
    await expect(figure).toContainText("R\u00a010\u00a0200,00");
    await expect(figure).toContainText("Amount understated by R\u00a09\u00a0180,00");
  });
});

test.describe("redirects from the live site's addresses", () => {
  test.skip(({ isMobile }) => isMobile, "Redirect checks run once");

  const redirects: [string, string][] = [
    ["/index.html", "/"],
    ["/tender-pricing.html", "/tender-pricing"],
    ["/business-support.html", "/business-records"],
    ["/business-support", "/business-records"],
    ["/career-support.html", "/career-support"],
    ["/about.html", "/about"],
    ["/contact.html", "/contact"],
    ["/privacy.html", "/privacy"],
  ];
  for (const [from, to] of redirects) {
    test(`${from} moves permanently to ${to}`, async ({ request }) => {
      const response = await request.get(from, { maxRedirects: 0 });
      expect(response.status()).toBe(308);
      expect(new URL(response.headers().location, "http://x").pathname).toBe(to);
    });
  }
});

test.describe("BOQ line check", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/tender-pricing");
    await page.waitForLoadState("networkidle");
  });

  test("recalculates as figures change, with cents and either decimal style", async ({ page }) => {
    const figure = page.getByRole("figure", { name: /Try a BOQ line check/ });
    const verdict = figure.locator('[aria-live="polite"]');
    await figure.getByLabel("Rate (R)").fill("85,50");
    await expect(figure).toContainText("R\u00a010\u00a0260,00");
    await figure.getByLabel("Entered amount (R)").fill("10 260.00");
    await expect(verdict).toHaveText("The entered amount matches quantity × rate.");
    await figure.getByLabel("Entered amount (R)").fill("12000");
    await expect(verdict).toHaveText("Amount overstated by R\u00a01\u00a0740,00.");
  });

  test("flags a field that is not a number and sends nothing", async ({ page }) => {
    const requests: string[] = [];
    page.on("request", (request) => {
      const url = new URL(request.url());
      if (!url.searchParams.has("_rsc") && !url.pathname.startsWith("/_next/"))
        requests.push(request.url());
    });
    const figure = page.getByRole("figure", { name: /Try a BOQ line check/ });
    const quantity = figure.getByLabel(/^Quantity/);
    await quantity.fill("abc");
    await expect(quantity).toHaveAttribute("aria-invalid", "true");
    await expect(figure.locator('[aria-live="polite"]')).toHaveText(
      "Enter a number in every field to check the line.",
    );
    const results = await analyzeAccessibility(page, [
      "wcag2a",
      "wcag2aa",
      "wcag21a",
      "wcag21aa",
      "wcag22aa",
    ]);
    expect(results.violations).toEqual([]);
    expect(requests).toEqual([]);
  });

  test("the home page has the same check", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("figure", { name: /Try a BOQ line check/ })).toBeVisible();
  });
});

test.describe("quick contact bar", () => {
  test("shows WhatsApp and Call on small screens and never covers the footer", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/about");
    const bar = page.getByRole("navigation", { name: "Quick contact" });
    await expect(bar).toBeVisible();
    await expect(bar.getByRole("link", { name: /WhatsApp/ })).toHaveAttribute(
      "href",
      `https://wa.me/${facts.whatsappNumber}`,
    );
    await expect(bar.getByRole("link", { name: /Call/ })).toHaveAttribute(
      "href",
      `tel:${facts.phoneInternational}`,
    );
    // At the very bottom, the last footer link sits above the bar.
    // "instant": the site uses smooth scrolling, and the boxes are measured
    // relative to the viewport, so the scroll must have finished.
    await page.evaluate(() =>
      window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }),
    );
    const backToTop = page.getByRole("link", { name: "Back to top" });
    await expect
      .poll(async () => {
        const link = (await backToTop.boundingBox())!;
        const barBox = (await bar.boundingBox())!;
        return barBox.y - (link.y + link.height);
      })
      .toBeGreaterThanOrEqual(0);
  });

  test("is hidden on large screens", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");
    await expect(page.getByRole("navigation", { name: "Quick contact" })).toBeHidden();
  });
});

test.describe("pages without owner-supplied media", () => {
  test("heroes use the coded blueprint scene, hidden from assistive technology", async ({
    page,
  }) => {
    for (const route of ["/", "/tender-pricing", "/about"]) {
      await page.goto(route);
      const hero = page.locator("main section").first();
      await expect(hero.locator("img"), route).toHaveCount(0);
      const scenes = hero.locator("svg.scene");
      expect(await scenes.count(), route).toBeGreaterThan(0);
      for (const scene of await scenes.all()) {
        await expect(scene).toHaveAttribute("aria-hidden", "true");
      }
    }
  });

  test("the home stats band shows only verified figures", async ({ page }) => {
    await page.goto("/");
    const band = page.getByRole("region", { name: "Key facts" });
    await expect(band).toContainText("R 750");
    await expect(band).toContainText(String(facts.businessRecords.targetBusinessDays));
  });

  test("the About page shows a verified profile card and no placeholder", async ({ page }) => {
    await page.goto("/about");
    const main = page.locator("main");
    await expect(main.getByText("Placeholder", { exact: true })).toHaveCount(0);
    await expect(main.locator("img")).toHaveCount(0);
    for (const role of facts.director.roles) {
      await expect(main.getByText(role, { exact: true })).toBeVisible();
    }
  });

  test("the privacy page gives the published privacy contact", async ({ page }) => {
    await page.goto("/privacy");
    const section = page.getByRole("region", { name: "Privacy requests" });
    await expect(section.getByRole("link", { name: facts.privacyContact.email })).toHaveAttribute(
      "href",
      `mailto:${facts.privacyContact.email}?subject=Privacy%20request`,
    );
    await expect(
      section.getByRole("link", { name: facts.privacyContact.phoneDisplay }),
    ).toHaveAttribute("href", `tel:${facts.privacyContact.phoneInternational}`);
    await expect(page.getByText("Placeholder", { exact: true })).toHaveCount(0);
  });
});

test.describe("structured data", () => {
  test("states only verified facts, with no review, rating or credential claims", async ({
    page,
  }) => {
    await page.goto("/");
    const data = JSON.parse(
      (await page.locator('script[type="application/ld+json"]').textContent())!,
    );
    expect(data["@type"]).toBe("ProfessionalService");
    expect(data.legalName).toBe(facts.legalName);
    expect(data.email).toBe(facts.email);
    expect(data.telephone).toBe(facts.phoneInternational);
    for (const key of ["aggregateRating", "review", "award", "hasCredential", "openingHours"]) {
      expect(data).not.toHaveProperty(key);
    }
  });
});

test.describe("message helper", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/contact");
    await page.waitForLoadState("networkidle");
  });

  test("says that nothing is sent, and cannot submit anywhere", async ({ page }) => {
    await expect(page.getByText(/does not send or store anything you type/)).toBeVisible();
    await expect(page.locator("form")).toHaveAttribute("method", "dialog");
    await expect(page.locator("form")).not.toHaveAttribute("action");
  });

  test("empty submit lists errors and focuses the first invalid field", async ({ page }) => {
    await page.getByRole("button", { name: "Write my message" }).click();
    const summary = page.getByRole("main").getByRole("alert");
    await expect(summary).toContainText("There are 3 problems with your message");
    const name = page.getByLabel(/^Your name/);
    await expect(name).toBeFocused();
    await expect(name).toHaveAttribute("aria-invalid", "true");
    await expect(name).toHaveAccessibleDescription(/Enter your name/);
    await expect(page.getByLabel(/^Business name/)).not.toHaveAttribute("aria-invalid");
    await summary.getByRole("link", { name: /Select what you need help with/ }).click();
    await expect(page.getByLabel(/What do you need help with/)).toBeFocused();
  });

  // Kept apart from the test above, and without a focus assertion: in
  // Firefox, running axe straight after Playwright's toBeFocused() on a
  // focused select crashes the browser tab (see docs/QA-REPORT.md).
  test("the error state has no detectable WCAG 2.2 AA violations", async ({ page }) => {
    await page.getByRole("button", { name: "Write my message" }).click();
    await expect(page.getByRole("main").getByRole("alert")).toContainText("3 problems");
    const results = await analyzeAccessibility(page, [
      "wcag2a",
      "wcag2aa",
      "wcag21a",
      "wcag21aa",
      "wcag22aa",
    ]);
    expect(results.violations).toEqual([]);
  });

  test("a valid message is shown with send links, and nothing is sent", async ({ page }) => {
    // Record every request after the page has loaded, except same-origin
    // prefetches and static assets, which carry no form data.
    const requests: string[] = [];
    page.on("request", (request) => {
      const url = new URL(request.url());
      const isPrefetchOrAsset =
        request.method() === "GET" &&
        url.origin === new URL(page.url()).origin &&
        (url.searchParams.has("_rsc") || url.pathname.startsWith("/_next/"));
      if (!isPrefetchOrAsset) requests.push(`${request.method()} ${request.url()}`);
    });

    await page.getByLabel(/^Your name/).fill("Test Visitor");
    await page.getByLabel(/What do you need help with/).selectOption("readiness-review");
    await page.getByLabel(/^Tender reference/).fill("BID-2027-014");
    await page.getByLabel(/^Closing date/).fill("2027-01-31");
    await page.getByLabel(/What needs checking/).fill("Please check the BOQ before we submit.");
    await page.getByRole("button", { name: "Write my message" }).click();

    const ready = page.getByRole("region", { name: "Your message is ready" });
    await expect(ready).toBeVisible();
    await expect(ready).toBeFocused();
    await expect(ready.getByLabel("Your message")).toContainText("Closing date: 31 January 2027");
    const wa = await ready.getByRole("link", { name: /Open in WhatsApp/ }).getAttribute("href");
    expect(wa).toMatch(new RegExp(`^https://wa\\.me/${facts.whatsappNumber}\\?text=`));
    const mail = await ready
      .getByRole("link", { name: /Open in my email app/ })
      .getAttribute("href");
    expect(mail).toMatch(new RegExp(`^mailto:${facts.email}\\?`));
    await expect(page).toHaveURL(/\/contact$/);
    expect(requests).toEqual([]);

    await page.getByRole("button", { name: "Edit my message" }).click();
    await expect(page.getByLabel(/What needs checking/)).toBeFocused();
    await expect(page.getByLabel(/^Your name/)).toHaveValue("Test Visitor");
    expect(requests).toEqual([]);
  });

  test("nothing is written to browser storage", async ({ page }) => {
    await page.getByLabel(/^Your name/).fill("Test Visitor");
    await page.getByRole("button", { name: "Write my message" }).click();
    const stored = await page.evaluate(() => localStorage.length + sessionStorage.length);
    expect(stored).toBe(0);
    expect(await page.context().cookies()).toEqual([]);
  });
});
