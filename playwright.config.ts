import { defineConfig } from "@playwright/test";
export default defineConfig({
  use: {
    baseURL: "http://127.0.0.1:4173",
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  webServer: {
    command: "npm run preview -- --host 127.0.0.1 --port 4173 --strictPort",
    port: 4173,
  },
  projects: [
    { name: "adapter", testMatch: "**/adapter.spec.ts" },
    { name: "desktop", testMatch: "**/store.spec.ts" },
    {
      name: "mobile",
      testMatch: "**/store.spec.ts",
      use: { viewport: { width: 375, height: 812 } },
    },
  ],
});
