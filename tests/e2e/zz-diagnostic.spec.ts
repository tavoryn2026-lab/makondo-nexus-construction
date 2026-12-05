// TEMPORARY diagnostic for a Firefox page crash; removed before review.
import AxeBuilder from "@axe-core/playwright";
import { test } from "@playwright/test";
import { WCAG_TAGS } from "./helpers/axe";

test("diagnose Firefox crash in the form error state", async ({ browser, browserName }) => {
  test.skip(browserName !== "firefox", "Firefox only");
  test.setTimeout(600_000);
  const ids = (
    await (async () => {
      const page = await (await browser.newContext()).newPage();
      await page.goto("/contact");
      const r = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
      await page.close();
      return [...r.passes, ...r.inapplicable, ...r.incomplete, ...r.violations].map((x) => x.id);
    })()
  ).sort();
  console.log("DIAG rules", ids.length);
  for (const step of ["errors", "errors+link"]) {
    for (const id of ids) {
      const page = await (await browser.newContext()).newPage();
      await page.goto("/contact");
      await page.getByRole("button", { name: "Check my enquiry" }).click();
      if (step === "errors+link") {
        await page
          .getByRole("main")
          .getByRole("alert")
          .getByRole("link", { name: /Select the province/ })
          .click();
      }
      try {
        await new AxeBuilder({ page }).withRules([id]).analyze();
      } catch (error) {
        console.log(`DIAG ${step} rule ${id} -> ${String(error).slice(0, 80)}`);
      }
      await page.close().catch(() => undefined);
    }
  }
  console.log("DIAG done");
});
