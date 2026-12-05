// TEMPORARY diagnostic for a Firefox page crash; removed before review.
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Browser, type Page } from "@playwright/test";
import { settleAnimations, WCAG_TAGS } from "./helpers/axe";

type Step = (page: Page) => Promise<void>;

async function run(browser: Browser, label: string, steps: Step[], reduce = false) {
  const context = await browser.newContext({
    baseURL: "http://localhost:3100",
    reducedMotion: reduce ? "reduce" : "no-preference",
  });
  const page = await context.newPage();
  let result = "ok";
  try {
    await page.goto("/contact");
    for (const step of steps) await step(page);
  } catch (error) {
    result = /crash/i.test(String(error)) ? "CRASH" : `other: ${String(error).slice(0, 80)}`;
  } finally {
    await context.close().catch(() => undefined);
  }
  console.log(`DIAG ${label}: ${result}`);
}

const submit: Step = async (page) => {
  await page.getByRole("button", { name: "Check my enquiry" }).click();
  await expect(page.getByRole("main").getByRole("alert")).toContainText("There are 9 problems");
};
const link: Step = async (page) => {
  await page
    .getByRole("main")
    .getByRole("alert")
    .getByRole("link", { name: /Select the province/ })
    .click();
};
const focused: Step = async (page) => {
  await expect(page.getByLabel(/^Project province/)).toBeFocused();
};
const settle: Step = (page) => settleAnimations(page);
const wait: Step = (page) => page.waitForTimeout(1500);
const blur: Step = async (page) => {
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
};
const axe: Step = async (page) => {
  await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
};
const axeContrastOnly: Step = async (page) => {
  await new AxeBuilder({ page }).withRules(["color-contrast"]).analyze();
};
const axeNoContrast: Step = async (page) => {
  await new AxeBuilder({ page }).withTags(WCAG_TAGS).disableRules(["color-contrast"]).analyze();
};

test("diagnose Firefox crash in the form error state", async ({ browser, browserName }) => {
  test.skip(browserName !== "firefox", "Firefox only");
  test.setTimeout(900_000);
  const activeIsProvince: Step = async (page) => {
    const ok = await page.evaluate(() => document.activeElement?.tagName === "SELECT");
    if (!ok) throw new Error("province not focused");
  };
  const variants: [string, Step[], boolean?][] = [
    ["submit, link, settle, axe (new test)", [submit, link, settle, axe]],
    ["submit, link, evaluate focus, settle, axe", [submit, link, activeIsProvince, settle, axe]],
    ["submit, link, focused, wait, axe", [submit, link, focused, wait, axe]],
    ["submit, link, focused, axe", [submit, link, focused, axe]],

    ["submit, axe", [submit, axe]],
    ["submit, wait, axe", [submit, wait, axe]],
    ["submit, link, axe", [submit, link, axe]],
    ["submit, link, wait, axe", [submit, link, wait, axe]],
    ["submit, link, focused, settle, axe (= test)", [submit, link, focused, settle, axe]],
    ["= test, reduced motion", [submit, link, focused, settle, axe], true],
    ["submit, link, wait, blur, axe", [submit, link, wait, blur, axe]],
    ["submit, link, wait, contrast only", [submit, link, wait, axeContrastOnly]],
    ["submit, link, wait, all but contrast", [submit, link, wait, axeNoContrast]],
    ["submit, wait, contrast only", [submit, wait, axeContrastOnly]],
  ];
  for (let i = 0; i < 2; i++) {
    for (const [label, steps, reduce] of variants)
      await run(browser, `#${i} ${label}`, steps, reduce);
  }
});
