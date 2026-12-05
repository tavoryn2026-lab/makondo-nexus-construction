import { defineConfig, devices } from "@playwright/test";

const PORT = 3100;

/**
 * Browser engines to test, comma-separated: chromium, firefox, webkit.
 * Defaults to chromium so local runs need only one browser; CI runs each
 * engine in its own job (see .github/workflows/ci.yml).
 */
const engines = new Set(
  (process.env.E2E_BROWSERS ?? "chromium").split(",").map((name) => name.trim()),
);

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "on-first-retry",
    // Optional: point at a pre-installed Chromium when browsers cannot be downloaded.
    launchOptions: process.env.PLAYWRIGHT_CHROMIUM_PATH
      ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH }
      : undefined,
  },
  projects: [
    ...(engines.has("chromium")
      ? [
          { name: "desktop", use: { ...devices["Desktop Chrome"] } },
          { name: "mobile", use: { ...devices["Pixel 7"] } },
        ]
      : []),
    // Firefox has no mobile emulation in Playwright, so it runs desktop only.
    ...(engines.has("firefox")
      ? [{ name: "firefox", use: { ...devices["Desktop Firefox"] } }]
      : []),
    ...(engines.has("webkit")
      ? [
          { name: "webkit", use: { ...devices["Desktop Safari"] } },
          { name: "mobile-webkit", use: { ...devices["iPhone 15"] } },
        ]
      : []),
  ],
  // Tests run against the production build, as the site will be served.
  webServer: {
    command: `pnpm start --port ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
