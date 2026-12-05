import { analyzeAccessibility } from "./helpers/axe";
import { expect, test } from "@playwright/test";
import { projects } from "../../src/content/projects";

const pages = ["/", "/about", "/services", "/projects", "/process", "/contact"];
const caseStudies = projects.map((project) => `/projects/${project.slug}`);
const routes = [...pages, ...caseStudies, "/styleguide"];

for (const route of routes) {
  test.describe(`route ${route}`, () => {
    test("renders with one h1 and en-ZA language", async ({ page }) => {
      const response = await page.goto(route);
      expect(response?.status()).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", "en-ZA");
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page).toHaveTitle(/Makondo Nexus Construction/);
    });

    test("does not scroll horizontally", async ({ page }) => {
      await page.goto(route);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBe(0);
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
  expect(urls).toEqual([...pages, ...caseStudies]);
  expect(urls).not.toContain("/styleguide");
});

test("home page shows the fictional company notice", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("main").getByText(/fictional company/i)).toBeVisible();
});

test("rand amounts use South African formatting", async ({ page }) => {
  await page.goto("/styleguide");
  // en-ZA uses non-breaking spaces as thousands separators.
  await expect(page.getByText("formatZAR(2500000) → R 2 500 000")).toBeVisible();
});
