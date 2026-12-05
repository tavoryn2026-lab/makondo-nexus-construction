import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

/**
 * Phase 5: enquiry form hardening. Pre-selection, input limits, the character
 * counter, keyboard use, accessibility of every state and behaviour without
 * JavaScript. Core validation and the "sends nothing" check live in
 * pages.spec.ts; the rules themselves are unit-tested in tests/unit.
 */

const wcag = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

async function expectNoAxeViolations(page: Page) {
  const results = await new AxeBuilder({ page }).withTags(wcag).analyze();
  expect(results.violations).toEqual([]);
}

async function fillValidEnquiry(page: Page) {
  await page.getByLabel(/^Full name/).fill("Test Visitor");
  await page.getByLabel(/^Email address/).fill("visitor@example.co.za");
  await page.getByLabel("Commercial (business or developer)").check();
  await page.getByLabel(/^Service needed/).selectOption("commercial-construction");
  await page.getByLabel(/^Project province/).selectOption("Western Cape");
  await page.getByLabel(/^Indicative budget/).selectOption("10m-50m");
  await page.getByLabel(/^Preferred start/).selectOption("planning");
  await page.getByLabel(/^Project details/).fill("A two-storey office building on a corner site.");
  await page.getByRole("checkbox").check();
}

test.describe("service pre-selection", () => {
  test("“Discuss this service” opens the form with that service chosen", async ({ page }) => {
    await page.goto("/services");
    await page
      .getByRole("link", { name: /Discuss this service \(Civil and structural works\)/ })
      .click();
    await expect(page).toHaveURL(/\/contact\?service=civil-and-structural-works$/);
    await expect(page.getByLabel(/^Service needed/)).toHaveValue("civil-and-structural-works");
    // Other choices are left for the visitor.
    await expect(page.getByLabel(/^Project province/)).toHaveValue("");
  });

  test("unknown or tampered values are ignored", async ({ page }) => {
    for (const value of ["plumbing", "%3Cimg%20src%3Dx%3E", "not-sure"]) {
      await page.goto(`/contact?service=${value}`);
      await page.waitForLoadState("networkidle");
      await expect(page.getByLabel(/^Service needed/)).toHaveValue("");
    }
  });
});

test.describe("input limits and character count", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/contact");
    await page.waitForLoadState("networkidle");
  });

  test("fields have length limits that match the validation", async ({ page }) => {
    await expect(page.getByLabel(/^Full name/)).toHaveAttribute("maxlength", "100");
    await expect(page.getByLabel(/^Email address/)).toHaveAttribute("maxlength", "254");
    await expect(page.getByLabel(/^Phone number/)).toHaveAttribute("maxlength", "20");
    await expect(page.getByLabel(/^Project details/)).toHaveAttribute("maxlength", "2000");
  });

  test("the counter updates and is announced only near the limit", async ({ page }) => {
    const details = page.getByLabel(/^Project details/);
    const announcer = page.locator('[aria-live="polite"]', { hasText: /remaining/ });

    await expect(page.getByText("0 of 2 000 characters")).toBeVisible();
    await details.fill("Twenty-two characters");
    await expect(page.getByText("21 of 2 000 characters")).toBeVisible();
    await expect(announcer).toHaveCount(0);

    await details.fill("x".repeat(1850));
    await expect(page.getByText("1 850 of 2 000 characters")).toBeVisible();
    await expect(announcer).toHaveText("You have 150 characters remaining");

    // The browser stops input at the limit.
    await details.fill("x".repeat(2100));
    await expect(details).toHaveValue("x".repeat(2000));
  });
});

test.describe("keyboard and accessibility", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/contact");
    await page.waitForLoadState("networkidle");
  });

  test("every control is reachable in a logical tab order", async ({ page }) => {
    await page.getByLabel(/^Full name/).focus();
    const order: string[] = [];
    for (let step = 0; step < 10; step += 1) {
      order.push(
        await page.evaluate(() => {
          const el = document.activeElement as HTMLInputElement | null;
          return el?.name || el?.textContent?.trim() || el?.tagName || "";
        }),
      );
      await page.keyboard.press("Tab");
    }
    expect(order).toEqual([
      "name",
      "email",
      "phone",
      "clientType",
      "service",
      "province",
      "budget",
      "timeline",
      "message",
      "consent",
    ]);
    await expect(page.getByRole("button", { name: "Check my enquiry" })).toBeFocused();
  });

  test("a complete enquiry can be made with the keyboard alone", async ({ page }) => {
    const name = page.getByLabel(/^Full name/);
    await name.focus();
    await page.keyboard.type("Keyboard Visitor");
    await page.keyboard.press("Tab");
    await page.keyboard.type("keys@example.co.za");
    await page.keyboard.press("Tab"); // phone (optional)
    await page.keyboard.press("Tab"); // project type radios
    await page.keyboard.press("Space");
    await expect(page.getByLabel("Residential (home owner)")).toBeChecked();
    await page.keyboard.press("ArrowRight");
    await expect(page.getByLabel("Commercial (business or developer)")).toBeChecked();
    for (const [label, value] of [
      [/^Service needed/, "residential-construction"],
      [/^Project province/, "Limpopo"],
      [/^Indicative budget/, "not-sure"],
      [/^Preferred start/, "asap"],
    ] as const) {
      await page.keyboard.press("Tab");
      await expect(page.getByLabel(label)).toBeFocused();
      // Selecting through the element keeps the test independent of OS menus.
      await page.getByLabel(label).selectOption(value);
    }
    await page.keyboard.press("Tab");
    await page.keyboard.type("A new three-bedroom home on a sloping site.");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Space");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");
    await expect(
      page.getByRole("status").filter({ hasText: "This was a demonstration" }),
    ).toBeFocused();
  });

  test("the success state has no accessibility violations", async ({ page }) => {
    await fillValidEnquiry(page);
    await page.getByRole("button", { name: "Check my enquiry" }).click();
    await expect(page.getByRole("heading", { name: /This was a demonstration/ })).toBeVisible();
    await expectNoAxeViolations(page);
  });

  test("a single error uses singular wording", async ({ page }) => {
    await fillValidEnquiry(page);
    await page.getByLabel(/^Email address/).fill("not-an-email");
    await page.getByRole("button", { name: "Check my enquiry" }).click();
    await expect(page.getByRole("main").getByRole("alert")).toContainText(
      "There is 1 problem with your enquiry",
    );
    await expect(page.getByLabel(/^Email address/)).toBeFocused();
  });
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("explains the limitation and a submit goes nowhere", async ({ page }) => {
    await page.goto("/contact");
    await expect(page.getByText(/needs JavaScript to check your answers/)).toBeVisible();

    const requests: string[] = [];
    page.on("request", (request) => requests.push(`${request.method()} ${request.url()}`));
    await page.getByLabel(/^Full name/).fill("No Script");
    await page.getByRole("button", { name: "Check my enquiry" }).click();
    await page.waitForTimeout(500);

    await expect(page).toHaveURL(/\/contact$/);
    await expect(page.getByLabel(/^Full name/)).toHaveValue("No Script");
    expect(requests).toEqual([]);
  });
});
