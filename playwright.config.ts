import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  workers: 2,
  reporter: "list",
  timeout: 45000,
  use: {
    baseURL: "http://127.0.0.1:3151",
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
    {
      name: "mobile",
      use: {
        viewport: { width: 390, height: 844 },
        hasTouch: true,
        isMobile: true,
      },
    },
  ],
  webServer: {
    command: "npm run start -- -H 127.0.0.1 -p 3151",
    url: "http://127.0.0.1:3151",
    reuseExistingServer: false,
  },
});
