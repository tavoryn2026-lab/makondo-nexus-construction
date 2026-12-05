import { expect, test, type Page } from "@playwright/test";

/**
 * Phase 6: motion and polish. Every animation is an enhancement: content is
 * visible without it, reduced motion turns it off, it causes no layout shift,
 * and it never touches the preview and placeholder labels.
 */

const routes = [
  "/",
  "/tender-pricing",
  "/business-records",
  "/about",
  "/contact",
  "/career-support",
  "/privacy",
];
const SITE_SUFFIX = " | Makondo Nexus";

/** Elements that carry motion, and their computed animation state. */
async function animatedElements(page: Page) {
  return page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>("[data-reveal], [data-enter]")].map((element) => {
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

  test("FAQ answers open without transitions", async ({ page }) => {
    await page.goto("/tender-pricing");
    const details = page.locator("details.accordion-item").first();
    await details.locator("summary").click();
    await expect(details).toHaveAttribute("open", "");
    await expect(details.locator("p")).toBeVisible();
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
    await page.goto("/tender-pricing");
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

  test("preview and placeholder labels are never inside an animated element", async ({ page }) => {
    for (const route of routes) {
      await page.goto(route);
      const animated = await page.evaluate(
        () =>
          [...document.querySelectorAll("[role='note'], span, figcaption")]
            .filter(
              (el) =>
                /^(Redesign preview|Placeholder)$/i.test(el.textContent?.trim() ?? "") ||
                el.matches("[role='note']"),
            )
            .filter((el) => el.closest("[data-reveal], [data-enter]")).length,
      );
      expect(animated, route).toBe(0);
    }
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

test.describe("FAQ", () => {
  test("opens and closes with the keyboard, one answer at a time", async ({ page }) => {
    await page.goto("/tender-pricing");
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

  for (const route of routes) {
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

/** The moving parts of the hero scene: crane hoist, jib and the four site workers. */
const SCENE_PARTS = [
  ["cable", "d"],
  ["jib", "d"],
  // Every worker's arms are always busy: walking, tying, guiding, writing.
  ["dA-arms", "d"],
  ["dB-arms", "d"],
  ["s1-arms", "d"],
  ["g1-arms", "d"],
  ["c1-arms", "d"],
  ["i1-arms", "d"],
  // And at least the rigger and the carrier visibly cross the site.
  ["g1", "transform"],
  ["c1", "transform"],
] as const;

async function sceneState(page: Page) {
  return page.evaluate(
    (parts) =>
      parts.map(
        ([key, attribute]) =>
          document.querySelector(`[data-k="${key}"]`)?.getAttribute(attribute) ?? null,
      ),
    SCENE_PARTS,
  );
}

test.describe("hero scene", () => {
  test("the crane and every site worker move continuously, with no pause control", async ({
    page,
  }) => {
    await page.goto("/");
    // The scene sleeps while off screen (below the hero text on small phones).
    await page.locator(".tower").scrollIntoViewIfNeeded();
    const first = await sceneState(page);
    expect(first.every((value) => value !== null)).toBe(true);
    // Workers stop now and then to signal or work, and the jib holds still
    // while a load is set down, so allow up to 12 seconds.
    const moved = first.map(() => false);
    for (let i = 0; i < 24 && !moved.every(Boolean); i++) {
      await page.waitForTimeout(500);
      const next = await sceneState(page);
      next.forEach((value, index) => {
        if (value !== first[index]) moved[index] = true;
      });
    }
    expect(moved).toEqual(first.map(() => true));
    await expect(page.locator(".tower button")).toHaveCount(0);
  });

  test.describe("with reduced motion", () => {
    test.use({ reducedMotion: "reduce" });

    test("the scene is still", async ({ page }) => {
      await page.goto("/");
      await page.locator(".tower").scrollIntoViewIfNeeded();
      const first = await sceneState(page);
      await page.waitForTimeout(1500);
      expect(await sceneState(page)).toEqual(first);
    });
  });
});
