// TEMPORARY diagnostic for a Firefox page crash; removed before review.
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Browser } from "@playwright/test";
import { WCAG_TAGS } from "./helpers/axe";

async function crashes(browser: Browser, rules: string[] | null, steps: string) {
  const context = await browser.newContext({ baseURL: "http://localhost:3100" });
  const page = await context.newPage();
  try {
    await page.goto("/contact");
    await page.getByRole("button", { name: "Check my enquiry" }).click();
    const summary = page.getByRole("main").getByRole("alert");
    await expect(summary).toContainText("There are 9 problems");
    if (steps.includes("a")) {
      const name = page.getByLabel(/^Full name/);
      await expect(name).toBeFocused();
      await expect(name).toHaveAccessibleDescription(/Enter your full name/);
    }
    if (steps.includes("l")) {
      await summary.getByRole("link", { name: /Select the province/ }).click();
    }
    await page.waitForTimeout(500);
    const builder = new AxeBuilder({ page });
    if (rules) builder.withRules(rules);
    else builder.withTags(WCAG_TAGS);
    await builder.analyze();
    return false;
  } catch (error) {
    return /crash/i.test(String(error)) ? true : `other: ${String(error).slice(0, 60)}`;
  } finally {
    await context.close().catch(() => undefined);
  }
}

test("diagnose Firefox crash in the form error state", async ({ browser, browserName }) => {
  test.skip(browserName !== "firefox", "Firefox only");
  test.setTimeout(900_000);
  for (const steps of ["", "a", "l", "al"]) {
    console.log(
      `DIAG steps=${steps || "none"} all-rules crash=${await crashes(browser, null, steps)}`,
    );
  }
  const ctx = await browser.newContext({ baseURL: "http://localhost:3100" });
  const p = await ctx.newPage();
  await p.goto("/contact");
  const all = await new AxeBuilder({ page: p }).withTags(WCAG_TAGS).analyze();
  await ctx.close();
  let rules = [...all.passes, ...all.inapplicable, ...all.incomplete, ...all.violations]
    .map((r) => r.id)
    .sort();
  console.log(`DIAG rules=${rules.length} full-list crash=${await crashes(browser, rules, "al")}`);
  // Bisect to the smallest crashing subset (assumes one culprit or pair).
  for (let round = 0; round < 8 && rules.length > 1; round++) {
    const half = Math.ceil(rules.length / 2);
    const a = rules.slice(0, half);
    const b = rules.slice(half);
    const ca = await crashes(browser, a, "al");
    const cb = await crashes(browser, b, "al");
    console.log(`DIAG round ${round}: A(${a.length})=${ca} B(${b.length})=${cb} A=${a.join(",")}`);
    if (ca === true) rules = a;
    else if (cb === true) rules = b;
    else break;
  }
  console.log(`DIAG final=${rules.join(",")}`);
});
