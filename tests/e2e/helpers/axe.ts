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

/**
 * Run axe with the WCAG 2.2 A/AA rules once animations have settled.
 *
 * Scroll reveals are shown in their resting (fully visible) state first: a
 * card that is only partly scrolled into view is mid-fade, and axe would
 * measure its blended colours. motion.spec.ts checks separately that every
 * reveal rests fully visible.
 */
export async function analyzeAccessibility(page: Page, tags: string[] = WCAG_TAGS) {
  await settleAnimations(page);
  const style = await page.addStyleTag({
    content: "[data-reveal] { animation: none !important; }",
  });
  const results = await new AxeBuilder({ page }).withTags(tags).analyze();
  await style.evaluate((element) => (element as HTMLStyleElement).remove());
  return results;
}
