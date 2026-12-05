import { analyzeAccessibility } from "./helpers/axe";
import { expect, test, type Page } from "@playwright/test";
import { projects } from "../../src/content/projects";
import { services } from "../../src/content/services";

/**
 * Phase 4 behaviour: working links and calls to action, visible fictional
 * notices, the project filter and the demonstration-only enquiry form.
 */

const pages = ["/", "/about", "/services", "/projects", "/process", "/contact"];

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
    for (const route of [...pages, `/projects/${projects[0].slug}`]) {
      await page.goto(route);
      for (const href of await internalLinks(page)) {
        const [path, hash] = href.split("#");
        const target = path || route;
        if (!checked.has(target)) {
          checked.set(target, (await request.get(target)).status());
        }
        expect(checked.get(target), `${href} on ${route}`).toBe(200);
        if (hash && hash !== "top") {
          // Anchors must point at an element that exists on the target page.
          if (target !== route) await page.goto(target);
          await expect(page.locator(`#${hash}`), `${href} on ${route}`).toHaveCount(1);
          if (target !== route) await page.goto(route);
        }
      }
    }
    expect(checked.size).toBeGreaterThan(10);
  });

  test("primary calls to action lead to the contact page", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("main").getByRole("link", { name: "Request a quote" }).first().click();
    await expect(page).toHaveURL(/\/contact$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Tell us about your project");
  });

  test("service cards link to their section on the services page", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /Learn more about civil and structural works/i }).click();
    await expect(page).toHaveURL(/\/services#civil-and-structural-works$/);
    await expect(
      page.getByRole("heading", { level: 2, name: "Civil and structural works" }),
    ).toBeInViewport();
  });

  test("every service has its own section with inclusions", async ({ page }) => {
    await page.goto("/services");
    for (const service of services) {
      const section = page.locator(`article#${service.slug}`);
      await expect(section.getByRole("heading", { level: 2 })).toHaveText(service.title);
      await expect(
        section.getByRole("listitem").filter({ hasText: service.inclusions[0] }),
      ).toHaveCount(1);
    }
  });
});

test.describe("fictional projects", () => {
  test("projects page shows the notice and labels every project", async ({ page }) => {
    await page.goto("/projects");
    const main = page.getByRole("main");
    await expect(
      main.getByRole("complementary", { name: "Fictional projects notice" }),
    ).toBeVisible();
    const cards = main.getByRole("article");
    await expect(cards).toHaveCount(projects.length);
    for (const card of await cards.all()) {
      await expect(card.getByText("Fictional demonstration")).toBeVisible();
    }
  });

  test("filter shows only the chosen sector and announces the count", async ({ page }) => {
    await page.goto("/projects");
    const group = page.getByRole("group", { name: "Filter projects by sector" });
    const commercial = group.getByRole("button", { name: /^Commercial/ });
    await commercial.click();
    await expect(commercial).toHaveAttribute("aria-pressed", "true");
    const expected = projects.filter((project) => project.sector === "commercial");
    await expect(page.getByRole("main").getByRole("article")).toHaveCount(expected.length);
    await expect(
      page.getByText(`Showing ${expected.length} of ${projects.length} fictional projects`),
    ).toBeVisible();
    await group.getByRole("button", { name: /^All projects/ }).click();
    await expect(page.getByRole("main").getByRole("article")).toHaveCount(projects.length);
  });

  test("project cards open their case study", async ({ page }) => {
    await page.goto("/projects");
    await page.getByRole("link", { name: projects[2].title }).click();
    await expect(page).toHaveURL(new RegExp(`/projects/${projects[2].slug}$`));
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(projects[2].title);
  });

  test("home page featured projects keep the fictional notice", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("complementary", { name: "Fictional projects notice" }),
    ).toBeVisible();
  });

  for (const project of projects) {
    test(`case study ${project.slug} is labelled fictional with rand figures`, async ({ page }) => {
      await page.goto(`/projects/${project.slug}`);
      const main = page.getByRole("main");
      await expect(main.getByRole("heading", { level: 1 })).toHaveText(project.title);
      await expect(main.getByText("Fictional demonstration").first()).toBeVisible();
      await expect(
        main.getByRole("complementary", { name: "Fictional projects notice" }),
      ).toBeVisible();
      await expect(main.getByText("All figures are fictional")).toBeVisible();
      // en-ZA currency: "R" then groups separated by non-breaking spaces.
      await expect(main.getByText(/^R \d{1,3}( \d{3})+$/)).toBeVisible();
      await expect(page).toHaveTitle(/fictional project/);
      const jsonLd = await page.locator('script[type="application/ld+json"]').textContent();
      expect(JSON.parse(jsonLd!)["@type"]).toBe("BreadcrumbList");
    });
  }

  test("unknown project returns the 404 page with a 404 status", async ({ page }) => {
    // Twice: the first request must not be a "soft 404" with a 200 status.
    for (const slug of ["not-a-real-project", "not-a-real-project"]) {
      expect((await page.goto(`/projects/${slug}`))?.status()).toBe(404);
    }
    await expect(page.getByRole("heading", { level: 1 })).toContainText("isn’t on the plans");
  });

  test("structured data makes no review, rating or credential claims", async ({ page }) => {
    await page.goto("/");
    const data = await page.locator('script[type="application/ld+json"]').textContent();
    expect(data).toMatch(/fictional/i);
    expect(data).not.toMatch(/aggregateRating|review|award|hasCredential/i);
  });
});

test.describe("demonstration enquiry form", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/contact");
    await page.waitForLoadState("networkidle");
  });

  test("shows that the form is demonstration-only", async ({ page }) => {
    await expect(page.getByText(/Nothing is sent, saved or shared/)).toBeVisible();
    await expect(page.locator("form")).toHaveAttribute("method", "dialog");
    await expect(page.locator("form")).not.toHaveAttribute("action");
  });

  test("empty submit lists errors and focuses the first invalid field", async ({ page }) => {
    await page.getByRole("button", { name: "Check my enquiry" }).click();
    const summary = page.getByRole("main").getByRole("alert");
    await expect(summary).toContainText("There are 9 problems with your enquiry");
    const name = page.getByLabel(/^Full name/);
    await expect(name).toBeFocused();
    await expect(name).toHaveAttribute("aria-invalid", "true");
    await expect(name).toHaveAccessibleDescription(/Enter your full name/);
    // Optional phone is not an error when empty.
    await expect(page.getByLabel(/^Phone number/)).not.toHaveAttribute("aria-invalid");
    // Summary links move focus to the field.
    await summary.getByRole("link", { name: /Select the province/ }).click();
    await expect(page.getByLabel(/^Project province/)).toBeFocused();
  });

  // Kept apart from the test above: in Firefox, running axe in the same page
  // straight after Playwright's accessible-description query crashes the
  // browser tab (a test-tool interaction, reproduced in CI; see
  // docs/QA-REPORT.md). The page state checked here is the same.
  test("the error state has no detectable WCAG 2.2 AA violations", async ({ page }) => {
    await page.getByRole("button", { name: "Check my enquiry" }).click();
    const summary = page.getByRole("main").getByRole("alert");
    await expect(summary).toContainText("There are 9 problems with your enquiry");
    await summary.getByRole("link", { name: /Select the province/ }).click();
    await expect(page.getByLabel(/^Project province/)).toBeFocused();
    const results = await analyzeAccessibility(page, [
      "wcag2a",
      "wcag2aa",
      "wcag21a",
      "wcag21aa",
      "wcag22aa",
    ]);
    expect(results.violations).toEqual([]);
  });

  test("checks email and South African phone formats, and clears fixed errors", async ({
    page,
  }) => {
    await page.getByLabel(/^Email address/).fill("not-an-email");
    await page.getByLabel(/^Phone number/).fill("12345");
    await page.getByRole("button", { name: "Check my enquiry" }).click();
    await expect(
      page.getByText("Enter an email address in the correct format").first(),
    ).toBeVisible();
    await expect(page.getByText("Enter a South African phone number").first()).toBeVisible();
    await page.getByLabel(/^Phone number/).fill("+27 (0)82 123-4567");
    await expect(page.getByLabel(/^Phone number/)).not.toHaveAttribute("aria-invalid");
  });

  test("a valid enquiry shows the confirmation and sends nothing", async ({ page }) => {
    // Record every request after the page has loaded. Next.js may prefetch
    // other pages as their links scroll into view (GET ?_rsc= requests) and
    // load static assets; those carry no form data. Anything else, such as a
    // POST, a third-party call or a reload of /contact, would mean the form sent data.
    const requests: string[] = [];
    page.on("request", (request) => {
      const url = new URL(request.url());
      const isPrefetchOrAsset =
        request.method() === "GET" &&
        url.origin === new URL(page.url()).origin &&
        (url.searchParams.has("_rsc") || url.pathname.startsWith("/_next/"));
      if (!isPrefetchOrAsset) requests.push(`${request.method()} ${request.url()}`);
    });

    await page.getByLabel(/^Full name/).fill("Test Visitor");
    await page.getByLabel(/^Email address/).fill("visitor@example.co.za");
    await page.getByLabel(/^Phone number/).fill("082 123 4567");
    await page.getByLabel("Residential (home owner)").check();
    await page.getByLabel(/^Service needed/).selectOption("renovations-and-extensions");
    await page.getByLabel(/^Project province/).selectOption("Gauteng");
    await page.getByLabel(/^Indicative budget/).selectOption("500k-2m");
    await page.getByLabel(/^Preferred start/).selectOption("3-6-months");
    await page.getByLabel(/^Project details/).fill("A second-storey extension with two bedrooms.");
    await page.getByRole("checkbox").check();
    await page.getByRole("button", { name: "Check my enquiry" }).click();

    const status = page.getByRole("status").filter({ hasText: "This was a demonstration" });
    await expect(status).toBeVisible();
    await expect(status).toBeFocused();
    await expect(page).toHaveURL(/\/contact$/);
    expect(requests).toEqual([]);

    await page.getByRole("button", { name: "Start a new enquiry" }).click();
    await expect(page.getByLabel(/^Full name/)).toBeFocused();
    await expect(page.getByLabel(/^Full name/)).toHaveValue("");
    expect(requests).toEqual([]);
  });

  test("nothing is written to browser storage", async ({ page }) => {
    await page.getByLabel(/^Full name/).fill("Test Visitor");
    await page.getByRole("button", { name: "Check my enquiry" }).click();
    const stored = await page.evaluate(() => localStorage.length + sessionStorage.length);
    expect(stored).toBe(0);
    expect(await page.context().cookies()).toEqual([]);
  });
});
