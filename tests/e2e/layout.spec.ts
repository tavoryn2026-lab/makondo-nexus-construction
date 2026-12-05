import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const AXE_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

test.describe("site shell", () => {
  test("shows the demonstration banner, header and footer disclaimer", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("note", { name: "Demonstration notice" })).toContainText(
      "fictional company",
    );
    await expect(page.getByRole("banner")).toBeVisible();
    const footer = page.getByRole("contentinfo");
    await expect(footer).toContainText("Fictional demonstration");
    await expect(footer).toContainText("fictional company created for demonstration purposes");
    // Every contact detail is visibly marked as a placeholder.
    await expect(footer.getByText("Placeholder", { exact: true })).toHaveCount(5);
  });

  test("logo links home with an accessible name", async ({ page }) => {
    await page.goto("/styleguide");
    await page
      .getByRole("link", { name: /^Makondo Nexus Construction home page$/ })
      .first()
      .click();
    await expect(page).toHaveURL(/\/$/);
  });

  test("skip link is the first focusable element and jumps to main", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Skip to main content" });
    await expect(skip).toBeFocused();
    await expect(skip).toBeInViewport();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#main$/);
  });

  test("custom 404 page returns 404 and offers a way back", async ({ page }) => {
    const response = await page.goto("/this-page-does-not-exist");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("isn’t on the plans");
    await expect(page.getByRole("main").getByRole("link", { name: "Back to home" })).toBeVisible();
    const results = await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze();
    expect(results.violations).toEqual([]);
  });
});

test.describe("desktop navigation", () => {
  test.skip(({ isMobile }) => isMobile, "Desktop layout only");

  test("shows primary links, marks the current page and hides the menu button", async ({
    page,
  }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Primary" });
    await expect(nav.getByRole("link")).toHaveCount(6);
    await expect(nav.getByRole("link", { name: "Home" })).toHaveAttribute("aria-current", "page");
    await expect(nav.getByRole("link", { name: "About" })).not.toHaveAttribute("aria-current");
    await expect(page.getByRole("button", { name: "Open menu" })).toBeHidden();
    await expect(
      page.getByRole("banner").getByRole("link", { name: "Request a quote" }),
    ).toBeVisible();
  });

  test("header compacts after scrolling", async ({ page }) => {
    await page.goto("/styleguide");
    const header = page.getByRole("banner");
    await expect(header).not.toHaveAttribute("data-scrolled");
    await page.mouse.wheel(0, 600);
    await expect(header).toHaveAttribute("data-scrolled", "true");
  });
});

test.describe("mobile menu", () => {
  test.skip(({ isMobile }) => !isMobile, "Mobile layout only");

  test("opens as a modal, traps focus and closes with Escape", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("navigation", { name: "Primary" })).toBeHidden();

    const toggle = page.getByRole("button", { name: "Open menu" });
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await toggle.click();

    const dialog = page.getByRole("dialog", { name: "Site menu" });
    await expect(dialog).toBeVisible();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(dialog.getByRole("button", { name: "Close menu" })).toBeFocused();
    await expect(dialog.getByRole("link", { name: /Home/ })).toHaveAttribute(
      "aria-current",
      "page",
    );

    // Focus stays inside the modal while tabbing.
    for (let i = 0; i < 12; i++) {
      await page.keyboard.press("Tab");
      const inside = await page.evaluate(
        () =>
          !!document.activeElement?.closest("dialog[open]") ||
          document.activeElement === document.body,
      );
      expect(inside).toBe(true);
    }

    // Page behind the menu does not scroll.
    await expect(page.locator("html")).toHaveCSS("overflow", "hidden");

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(toggle).toBeFocused();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
  });

  test("menu has no accessibility violations and closes on navigation", async ({ page }) => {
    await page.goto("/styleguide");
    await page.getByRole("button", { name: "Open menu" }).click();
    const dialog = page.getByRole("dialog", { name: "Site menu" });
    await expect(dialog).toBeVisible();
    await page.waitForTimeout(400); // let the entry transition finish before measuring contrast
    const results = await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze();
    expect(results.violations).toEqual([]);

    await dialog.getByRole("link", { name: /Home/ }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(dialog).toBeHidden();
  });
});

test.describe("responsive layout", () => {
  test.skip(({ isMobile }) => isMobile, "Viewport sizes set explicitly");

  for (const width of [320, 360, 390, 768, 1024, 1280, 1440, 1920]) {
    test(`no horizontal scroll and correct navigation at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      for (const route of [
        "/",
        "/about",
        "/services",
        "/projects",
        "/projects/marula-junction-retail-centre",
        "/process",
        "/contact",
        "/styleguide",
        "/missing-page",
      ]) {
        await page.goto(route);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(overflow, `${route} at ${width}px`).toBe(0);
      }
      const desktop = width >= 1024;
      await expect(page.getByRole("navigation", { name: "Primary" })).toBeVisible({
        visible: desktop,
      });
      await expect(page.getByRole("button", { name: "Open menu" })).toBeVisible({
        visible: !desktop,
      });
    });
  }
});
