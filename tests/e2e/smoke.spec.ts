import { analyzeAccessibility } from "./helpers/axe";
import { expect, test } from "@playwright/test";
import { sitemapRoutes } from "../../src/app/sitemap";

const pages = sitemapRoutes.map((route) => route.path);
const routes = [...pages, "/career-support", "/styleguide"];

for (const route of routes) {
  test.describe(`route ${route}`, () => {
    test("renders with one h1 and en-ZA language", async ({ page }) => {
      const response = await page.goto(route);
      expect(response?.status()).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", "en-ZA");
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page).toHaveTitle(/Makondo Nexus/);
    });

    test("does not scroll horizontally", async ({ page }) => {
      await page.goto(route);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBe(0);
      // A section that clips its overflow can hide a too-wide column, so also
      // check that the h1 and intro sit inside the viewport.
      const width = await page.evaluate(() => document.documentElement.clientWidth);
      const box = await page.locator("main h1").boundingBox();
      expect(box!.x + box!.width).toBeLessThanOrEqual(width + 1);
    });

    test("has no detectable WCAG 2.2 AA violations", async ({ page }) => {
      await page.goto(route);
      const results = await analyzeAccessibility(page, [
        "wcag2a",
        "wcag2aa",
        "wcag21a",
        "wcag21aa",
        "wcag22aa",
      ]);
      expect(results.violations).toEqual([]);
    });
  });
}

test("demo site asks search engines not to index", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("Disallow: /");
});

test("sitemap lists only implemented, indexable routes", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  expect(urls).toEqual(pages);
  expect(urls).not.toContain("/career-support");
  expect(urls).not.toContain("/styleguide");
});

test("home page shows the redesign preview notice", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("main").getByText(/Redesign preview\. The current/)).toBeVisible();
});

test("rand amounts use South African formatting", async ({ page }) => {
  await page.goto("/styleguide");
  // en-ZA uses non-breaking spaces as thousands separators.
  await expect(page.getByText("formatZAR(2500000) → R 2 500 000")).toBeVisible();
});
