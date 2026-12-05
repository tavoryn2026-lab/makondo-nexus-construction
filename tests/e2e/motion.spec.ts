import { analyzeAccessibility, settleAnimations } from "./helpers/axe";
import { expect, test, type Page } from "@playwright/test";
import { projects } from "../../src/content/projects";

/**
 * Phase 6: motion and polish. Every animation is an enhancement: content is
 * visible without it, reduced motion turns it off, it causes no layout shift,
 * and it never touches the fictional-content labels.
 */

const pages = ["/", "/about", "/services", "/projects", "/process", "/contact"];
const routes = [...pages, `/projects/${projects[0].slug}`];
const wcag = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const SITE_SUFFIX = " | Makondo Nexus Construction";

/** Elements that carry motion, and their computed animation state. */
async function animatedElements(page: Page) {
  return page.evaluate(() =>
    [
      ...document.querySelectorAll<HTMLElement>("[data-reveal], [data-enter], .timeline-progress"),
    ].map((element) => {
      const style = getComputedStyle(element);
      return {
        name: style.animationName,
        opacity: style.opacity,
        transform: style.transform,
      };
    }),
  );
}

async function scrollThrough(page: Page) {
  await page.evaluate(async () => {
    for (let y = 0; y <= document.body.scrollHeight; y += 200) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 30));
    }
  });
}

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  for (const route of routes) {
    test(`${route} shows every element in its final state, with no animation`, async ({ page }) => {
      await page.goto(route);
      const elements = await animatedElements(page);
      expect(elements.length).toBeGreaterThan(0);
      for (const element of elements) {
        expect(element.name).toBe("none");
        expect(element.opacity).toBe("1");
        expect(element.transform).toBe("none");
      }
    });
  }

  test("FAQ answers and the lightbox open without transitions", async ({ page }) => {
    await page.goto("/services");
    const details = page.locator("details.accordion-item").first();
    await details.locator("summary").click();
    await expect(details).toHaveAttribute("open", "");
    await expect(details.locator("p")).toBeVisible();

    await page.goto(`/projects/${projects[0].slug}`);
    await page
      .getByRole("link", { name: /view full size/ })
      .first()
      .click();
    const content = page.locator("dialog .lightbox-content");
    await expect(content).toBeVisible();
    const transition = await content.evaluate((el) => getComputedStyle(el).transitionDuration);
    expect(parseFloat(transition)).toBeLessThan(0.001);
  });

  test("mobile menu links appear without a stagger", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    const names = await page
      .locator(".mobile-menu-item")
      .evaluateAll((items) => items.map((item) => getComputedStyle(item).animationName));
    expect(names.every((name) => name === "none")).toBe(true);
  });
});

test.describe("progressive enhancement", () => {
  test("the resting state of every animated element is fully visible", async ({ page }) => {
    // Simulates a browser with no CSS animation support.
    for (const route of routes) {
      await page.goto(route);
      await page.addStyleTag({
        content:
          "*, *::before, *::after { animation: none !important; transition: none !important; }",
      });
      for (const element of await animatedElements(page)) {
        expect(element.opacity, route).toBe("1");
        expect(element.transform, route).toBe("none");
      }
    }
  });

  test("with motion on, revealed content ends fully visible after scrolling", async ({ page }) => {
    await page.goto("/services");
    await scrollThrough(page);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(300);
    const last = page.locator("[data-reveal]").last();
    await expect(last).toHaveCSS("opacity", "1");
  });

  test("the h1 and hero image are never faded, so LCP is not delayed", async ({ page }) => {
    for (const route of routes) {
      await page.goto(route);
      const h1 = page.locator("h1");
      await expect(h1).toHaveCSS("opacity", "1");
      await expect(h1).toHaveCSS("animation-name", "none");
      const heroImage = page.locator("main section").first().locator("img").first();
      if ((await heroImage.count()) > 0) {
        await expect(heroImage).toHaveCSS("animation-name", "none");
        await expect(heroImage).toHaveCSS("opacity", "1");
      }
    }
  });

  test("fictional labels and notices are never inside an animated element", async ({ page }) => {
    for (const route of routes) {
      await page.goto(route);
      const animatedLabels = await page.evaluate(() =>
        [...document.querySelectorAll("main *, [role='note']")]
          .filter((el) => el.children.length === 0 && /fictional/i.test(el.textContent ?? ""))
          .filter((el) => el.closest("[data-reveal], [data-enter]"))
          .map((el) => el.textContent?.trim()),
      );
      // Copy may mention the word "fictional" inside animated sections (for
      // example section intros), but badges and notices must not be animated.
      const badgesOrNotices = await page.evaluate(
        () =>
          [
            ...document.querySelectorAll(
              "[aria-label='Fictional projects notice'], [role='note'], span",
            ),
          ]
            .filter(
              (el) =>
                /^Fictional demonstration$/i.test(el.textContent?.trim() ?? "") ||
                el.matches("[aria-label='Fictional projects notice'], [role='note']"),
            )
            .filter((el) => el.closest("[data-reveal], [data-enter]")).length,
      );
      expect(badgesOrNotices, `${route}: ${animatedLabels.join(" | ")}`).toBe(0);
    }
  });
});

test.describe("without the View Transitions API", () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      // @ts-expect-error: simulate a browser without view transitions.
      delete Document.prototype.startViewTransition;
    });
  });

  test("filtering still works", async ({ page }) => {
    await page.goto("/projects");
    await page.waitForLoadState("networkidle");
    expect(await page.evaluate(() => "startViewTransition" in document)).toBe(false);
    const civil = page.getByRole("button", { name: /^Civil/ });
    await civil.click();
    await expect(civil).toHaveAttribute("aria-pressed", "true");
    const expected = projects.filter((project) => project.sector === "civil").length;
    await expect(page.getByRole("main").getByRole("article")).toHaveCount(expected);
  });

  test("opening a case study from a card still works", async ({ page }) => {
    await page.goto("/projects");
    await page.waitForLoadState("networkidle");
    await page.getByRole("link", { name: projects[1].title }).click();
    await expect(page).toHaveURL(new RegExp(`/projects/${projects[1].slug}$`));
    await expect(page.locator("h1:visible")).toHaveText(projects[1].title);
  });
});

test.describe("filter interaction", () => {
  test("focus stays on the pressed button and the count is announced", async ({ page }) => {
    await page.goto("/projects");
    await page.waitForLoadState("networkidle");
    const residential = page.getByRole("button", { name: /^Residential/ });
    await residential.focus();
    await page.keyboard.press("Enter");
    await expect(residential).toBeFocused();
    await expect(residential).toHaveAttribute("aria-pressed", "true");
    const expected = projects.filter((project) => project.sector === "residential").length;
    await expect(
      page.getByText(`Showing ${expected} of ${projects.length} fictional projects`),
    ).toBeVisible();
  });
});

test.describe("layout stability", () => {
  for (const route of routes) {
    test(`${route} has no layout shift while loading and scrolling`, async ({
      page,
      browserName,
    }) => {
      // Only Chromium has the Layout Instability API. Elsewhere the observer
      // records nothing, so the test would pass without measuring anything.
      test.skip(browserName !== "chromium", "Layout Instability API is Chromium-only");
      await page.addInitScript(() => {
        (window as unknown as { __cls: number }).__cls = 0;
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries() as (PerformanceEntry & {
            value: number;
            hadRecentInput: boolean;
          })[]) {
            if (!entry.hadRecentInput)
              (window as unknown as { __cls: number }).__cls += entry.value;
          }
        }).observe({ type: "layout-shift", buffered: true });
      });
      await page.goto(route);
      await page.waitForLoadState("networkidle");
      await scrollThrough(page);
      await page.waitForTimeout(300);
      const cls = await page.evaluate(() => (window as unknown as { __cls: number }).__cls);
      expect(cls).toBeLessThan(0.01);
    });
  }

  test("the header keeps the same height when the page scrolls", async ({ page }) => {
    await page.goto("/");
    const header = page.locator("header");
    const before = (await header.boundingBox())!.height;
    await page.evaluate(() => window.scrollTo(0, 600));
    await expect(header).toHaveAttribute("data-scrolled", "true");
    await page.waitForTimeout(400);
    expect((await header.boundingBox())!.height).toBe(before);
    expect(before).toBe(80);
  });
});

test.describe("gallery lightbox", () => {
  const slug = projects[2].slug;

  test.beforeEach(async ({ page }) => {
    await page.goto(`/projects/${slug}`);
    await page.waitForLoadState("networkidle");
  });

  test("opens from the cover, moves between images and returns focus", async ({ page }) => {
    const cover = page.getByRole("link", { name: /view full size/ }).first();
    await cover.click();
    const dialog = page.getByRole("dialog", { name: "Image viewer" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("button", { name: "Close image viewer" })).toBeFocused();
    await expect(dialog.getByText("Image 1 of 2")).toBeVisible();
    // Page scrolling is locked while the viewer is open.
    await expect(page.locator("html")).toHaveCSS("overflow", "hidden");

    await page.keyboard.press("ArrowRight");
    await expect(dialog.getByText("Image 2 of 2")).toBeVisible();
    await page.keyboard.press("ArrowRight");
    await expect(dialog.getByText("Image 1 of 2")).toBeVisible();
    await dialog.getByRole("button", { name: "Previous image" }).click();
    await expect(dialog.getByText("Image 2 of 2")).toBeVisible();
    await expect(dialog.getByRole("img")).toHaveAttribute("alt", projects[2].gallery[0].alt);

    const results = await analyzeAccessibility(page, wcag);
    expect(results.violations).toEqual([]);

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(cover).toBeFocused();
  });

  test("opens with the keyboard from a gallery image and closes on the backdrop", async ({
    page,
  }) => {
    const galleryLink = page.getByRole("link", { name: /view full size/ }).nth(1);
    await galleryLink.focus();
    await page.keyboard.press("Enter");
    const dialog = page.getByRole("dialog", { name: "Image viewer" });
    await expect(dialog.getByText("Image 2 of 2")).toBeVisible();
    // Click the empty margin beside the image once the opening transition has
    // finished, so the layout is the resting one in every browser.
    await settleAnimations(page);
    await page.mouse.click(5, 300);
    await expect(dialog).toBeHidden();
    await expect(galleryLink).toBeFocused();
  });

  test("without JavaScript, images are plain links to the full-size file", async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(`/projects/${slug}`);
    const cover = page.getByRole("link", { name: /view full size/ }).first();
    await expect(cover).toHaveAttribute("href", projects[2].coverImage.src);
    await context.close();
  });
});

test.describe("FAQ", () => {
  test("opens and closes with the keyboard, one answer at a time", async ({ page }) => {
    await page.goto("/services");
    const items = page.locator("details.accordion-item");
    await items.nth(0).locator("summary").focus();
    await page.keyboard.press("Enter");
    await expect(items.nth(0)).toHaveAttribute("open", "");
    await items.nth(1).locator("summary").focus();
    await page.keyboard.press("Enter");
    await expect(items.nth(1)).toHaveAttribute("open", "");
    await expect(items.nth(0)).not.toHaveAttribute("open");
    await page.keyboard.press("Enter");
    await expect(items.nth(1)).not.toHaveAttribute("open");
  });
});

test.describe("page titles and descriptions", () => {
  test.skip(({ isMobile }) => isMobile, "Metadata checks run once");

  for (const route of [...pages, ...projects.map((project) => `/projects/${project.slug}`)]) {
    test(`${route} keeps its title and description within search-result limits`, async ({
      page,
    }) => {
      await page.goto(route);
      const title = await page.title();
      const pageTitle = title.endsWith(SITE_SUFFIX) ? title.slice(0, -SITE_SUFFIX.length) : title;
      expect(pageTitle.length, title).toBeLessThanOrEqual(60);
      const description = await page.locator('meta[name="description"]').getAttribute("content");
      expect(description!.length, description!).toBeLessThanOrEqual(160);
      expect(description!.length).toBeGreaterThanOrEqual(50);
    });
  }
});
