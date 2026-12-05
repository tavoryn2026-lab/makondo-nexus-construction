import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { analyzeAccessibility } from "./helpers/axe";
import { demoTrackers } from "../../src/content/demo-records";
import { facts } from "../../src/content/facts";

/**
 * The read-only Business Records demo: fictional sample data only, clearly
 * labelled, static, out of search, and separate from the real page.
 */
const route = "/demo/business-records";

test.describe("Business Records demo", () => {
  test("renders, is labelled as fictional sample data and asks not to be indexed", async ({
    page,
  }) => {
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.getByRole("note", { name: "Demo notice" })).toContainText(
      "Fictional sample data",
    );
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    expect(response?.headers()["x-robots-tag"]).toMatch(/noindex/);
  });

  test("shows every sample tracker with its rows", async ({ page }) => {
    await page.goto(route);
    for (const tracker of demoTrackers) {
      const table = page.getByRole("region", { name: `${tracker.title} table (sample data)` });
      await expect(table.locator("tbody tr")).toHaveCount(tracker.rows.length);
    }
  });

  test("is read-only: no form, field or button that could take data", async ({ page }) => {
    await page.goto(route);
    const main = page.locator("main");
    await expect(main.locator("form, input, textarea, select, [contenteditable]")).toHaveCount(0);
    await expect(main.locator("button")).toHaveCount(0);
  });

  test("makes no request outside the site and stores nothing", async ({ page }) => {
    const external: string[] = [];
    page.on("request", (request) => {
      if (!request.url().startsWith("http://localhost")) external.push(request.url());
    });
    await page.goto(route);
    await page.waitForLoadState("networkidle");
    expect(external).toEqual([]);
    const stored = await page.evaluate(() => [localStorage.length, sessionStorage.length]);
    expect(stored).toEqual([0, 0]);
    expect(await page.context().cookies()).toEqual([]);
  });

  test("has no detectable WCAG 2.2 AA violations and no horizontal scroll", async ({ page }) => {
    await page.goto(route);
    const results = await analyzeAccessibility(page, [
      "wcag2a",
      "wcag2aa",
      "wcag21a",
      "wcag21aa",
      "wcag22aa",
    ]);
    expect(results.violations).toEqual([]);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBe(0);
  });

  test("is not linked from the navigation or listed in the sitemap", async ({ page, request }) => {
    await page.goto("/");
    await expect(page.locator(`header a[href="${route}"], footer a[href="${route}"]`)).toHaveCount(
      0,
    );
    expect(await (await request.get("/sitemap.xml")).text()).not.toContain("/demo/");
  });

  test("sample data uses no real contact details or company facts", () => {
    const data = readFileSync("src/content/demo-records.ts", "utf8");
    for (const real of [
      facts.email,
      facts.phoneDisplay,
      facts.whatsappNumber,
      facts.registrationNumber,
      facts.privacyContact.email,
      facts.director.name,
    ]) {
      expect(data, real).not.toContain(real);
    }
    expect(data).not.toMatch(/@/);
  });

  test("the real Business Records page is unchanged and shows no sample data", async ({ page }) => {
    await page.goto("/business-records");
    await expect(page.getByText("Fictional sample data")).toHaveCount(0);
    await expect(page.getByText(/\(sample\)/)).toHaveCount(0);
  });
});
