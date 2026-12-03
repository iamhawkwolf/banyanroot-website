import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "e2e",
  testMatch: /.*\.spec\.ts/,
  timeout: 60_000,
  fullyParallel: false,
  workers: 1,
  reporter: [["list"]],
  use: { baseURL: "http://127.0.0.1:3200", trace: "off", screenshot: "off" },
  projects: [
    {
      name: "chromium",
      use: {
        browserName: "chromium",
        // Only needed where the pre-installed browser differs from Playwright's own (set PW_CHROMIUM_PATH).
        launchOptions: process.env.PW_CHROMIUM_PATH ? { executablePath: process.env.PW_CHROMIUM_PATH } : {},
      },
    },
  ],
});
