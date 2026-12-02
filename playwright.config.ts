import { defineConfig } from "@playwright/test";

const baseURL = process.env.ROMA_TEST_URL ?? "http://127.0.0.1:3127";
const port = new URL(baseURL).port || "3127";

export default defineConfig({
  testDir: "./tests/e2e",
  workers: 2,
  timeout: 45000,
  use: { baseURL, trace: "retain-on-failure" },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
    {
      name: "mobile",
      use: {
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
      },
    },
  ],
  webServer: {
    command: `node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port ${port}`,
    url: baseURL,
    reuseExistingServer: true,
    timeout: 60000,
  },
});
