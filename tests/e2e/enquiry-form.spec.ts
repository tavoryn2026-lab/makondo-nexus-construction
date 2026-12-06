import { analyzeAccessibility } from "./helpers/axe";
import { expect, test, type Page } from "@playwright/test";
import { facts } from "../../src/content/facts";

/**
 * The contact page's message helper: pre-selection, input limits, the
 * character counter, keyboard use, accessibility of every state and
 * behaviour without JavaScript. Core validation and the "sends nothing"
 * check live in pages.spec.ts; the rules themselves are unit-tested.
 */

const wcag = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

async function expectNoAxeViolations(page: Page) {
  const results = await analyzeAccessibility(page, wcag);
  expect(results.violations).toEqual([]);
}

async function fillValid(page: Page) {
  await page.getByLabel(/^Your name/).fill("Test Visitor");
  await page.getByLabel(/What do you need help with/).selectOption("business-records");
  await page.getByLabel(/What needs checking/).fill("Our supplier bills are hard to track.");
}

test.describe("service pre-selection", () => {
  test("business records links open the helper with that service chosen", async ({ page }) => {
    await page.goto("/business-records");
    await page.getByRole("link", { name: "Discuss your record system" }).first().click();
    await expect(page).toHaveURL(/\/contact\?service=business-records$/);
    await expect(page.getByLabel(/What do you need help with/)).toHaveValue("business-records");
  });

  test("unknown or tampered values are ignored", async ({ page }) => {
    for (const value of ["plumbing", "%3Cimg%20src%3Dx%3E", "residential-construction"]) {
      await page.goto(`/contact?service=${value}`);
      await page.waitForLoadState("networkidle");
      await expect(page.getByLabel(/What do you need help with/)).toHaveValue("");
    }
  });
});

test.describe("input limits and character count", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/contact");
    await page.waitForLoadState("networkidle");
  });

  test("fields have length limits that match the validation", async ({ page }) => {
    await expect(page.getByLabel(/^Your name/)).toHaveAttribute("maxlength", "100");
    await expect(page.getByLabel(/^Business name/)).toHaveAttribute("maxlength", "120");
    await expect(page.getByLabel(/^Tender reference/)).toHaveAttribute("maxlength", "100");
    await expect(page.getByLabel(/What needs checking/)).toHaveAttribute("maxlength", "1000");
  });

  test("the counter updates and is announced only near the limit", async ({ page }) => {
    const details = page.getByLabel(/What needs checking/);
    const announcer = page.locator('[aria-live="polite"]', { hasText: /remaining/ });

    await expect(page.getByText("0 of 1 000 characters")).toBeVisible();
    await details.fill("Twenty-two characters");
    await expect(page.getByText("21 of 1 000 characters")).toBeVisible();
    await expect(announcer).toHaveCount(0);

    await details.fill("x".repeat(925));
    await expect(page.getByText("925 of 1 000 characters")).toBeVisible();
    await expect(announcer).toHaveText("You have 75 characters remaining");

    // The browser stops input at the limit.
    await details.fill("x".repeat(1100));
    await expect(details).toHaveValue("x".repeat(1000));
  });
});

test.describe("keyboard and accessibility", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/contact");
    await page.waitForLoadState("networkidle");
  });

  test("every control is reachable in a logical tab order", async ({ page }) => {
    await page.getByLabel(/^Your name/).focus();
    const submit = page.getByRole("button", { name: "Write my message" });
    const order: string[] = [];
    // A date input can take several tab stops (day, month, year), so record
    // each field once, in the order it is first reached.
    for (
      let step = 0;
      step < 12 && !(await submit.evaluate((el) => el === document.activeElement));
      step += 1
    ) {
      const name = await page.evaluate(
        () => (document.activeElement as HTMLInputElement | null)?.name ?? "",
      );
      if (order.at(-1) !== name) order.push(name);
      await page.keyboard.press("Tab");
    }
    expect(order).toEqual([
      "name",
      "business",
      "service",
      "tenderReference",
      "closingDate",
      "message",
    ]);
    await expect(page.getByRole("button", { name: "Write my message" })).toBeFocused();
  });

  test("a complete message can be written with the keyboard alone", async ({ page }) => {
    await page.getByLabel(/^Your name/).focus();
    await page.keyboard.type("Keyboard Visitor");
    await page.keyboard.press("Tab"); // business (optional)
    await page.keyboard.press("Tab");
    const service = page.getByLabel(/What do you need help with/);
    await expect(service).toBeFocused();
    // Selecting through the element keeps the test independent of OS menus.
    await service.selectOption("small-pricing");
    await page.getByLabel(/What needs checking/).focus();
    await page.keyboard.type("Please price the attached BOQ.");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");
    await expect(page.getByRole("region", { name: "Your message is ready" })).toBeFocused();
  });

  test("the ready state has no accessibility violations", async ({ page }) => {
    await fillValid(page);
    await page.getByRole("button", { name: "Write my message" }).click();
    await expect(page.getByRole("heading", { name: "Your message is ready" })).toBeVisible();
    await expectNoAxeViolations(page);
  });

  test("a single error uses singular wording", async ({ page }) => {
    await fillValid(page);
    await page.getByLabel(/^Closing date/).fill("2027-01-31");
    await page.getByLabel(/What needs checking/).fill("short");
    await page.getByRole("button", { name: "Write my message" }).click();
    await expect(page.getByRole("main").getByRole("alert")).toContainText(
      "There is 1 problem with your message",
    );
    await expect(page.getByLabel(/What needs checking/)).toBeFocused();
  });
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("points to the direct links, and a submit goes nowhere", async ({ page }) => {
    await page.goto("/contact");
    await expect(page.getByText(/message helper needs JavaScript/)).toBeVisible();
    await expect(
      page.getByRole("main").getByRole("link", { name: /WhatsApp Nexus/ }),
    ).toHaveAttribute("href", `https://wa.me/${facts.whatsappNumber}`);

    const requests: string[] = [];
    page.on("request", (request) => requests.push(`${request.method()} ${request.url()}`));
    await page.getByLabel(/^Your name/).fill("No Script");
    await page.getByRole("button", { name: "Write my message" }).click();
    await page.waitForTimeout(500);

    await expect(page).toHaveURL(/\/contact$/);
    await expect(page.getByLabel(/^Your name/)).toHaveValue("No Script");
    expect(requests).toEqual([]);
  });
});
