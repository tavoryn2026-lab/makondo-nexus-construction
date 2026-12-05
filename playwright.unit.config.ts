import { defineConfig } from "@playwright/test";

/**
 * Fast, browser-free unit tests for pure logic such as form validation and
 * formatting. Uses the Playwright test runner the project already has, so no
 * extra test framework is needed. No web server or browser is started.
 */
export default defineConfig({
  testDir: "./tests/unit",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? "github" : "list",
});
