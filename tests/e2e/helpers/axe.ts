import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";

/** WCAG 2.0, 2.1 and 2.2 A and AA rules. */
export const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

/**
 * Let time-based CSS animations and transitions (fade-ins, menu stagger)
 * reach their final frame. axe measures colours as rendered, so a panel
 * caught half-way through a fade-in reports false contrast failures.
 * Scroll-driven animations never "finish" and are left alone.
 */
export async function settleAnimations(page: Page) {
  await page.evaluate(async () => {
    const running = document
      .getAnimations()
      .filter((animation) => animation.timeline === document.timeline);
    await Promise.race([
      Promise.all(running.map((animation) => animation.finished.catch(() => undefined))),
      new Promise((resolve) => setTimeout(resolve, 3000)),
    ]);
  });
}

/** Run axe with the WCAG 2.2 A/AA rules once animations have settled. */
export async function analyzeAccessibility(page: Page, tags: string[] = WCAG_TAGS) {
  await settleAnimations(page);
  return new AxeBuilder({ page }).withTags(tags).analyze();
}
