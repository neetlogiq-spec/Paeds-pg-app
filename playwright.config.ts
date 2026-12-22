import { defineConfig, devices } from "@playwright/test";

// Tests the real static build under the same base path as GitHub Pages, on the
// bundled cases, so they need no database and never send a report.
const base = "/Paeds-pg-app";
const port = 4173;

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: "list",
  use: { actionTimeout: 5_000, baseURL: `http://localhost:${port}${base}/`, trace: "retain-on-failure" },
  projects: [
    { name: "phone", use: { ...devices["Pixel 7"] } },
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
  ],
  webServer: {
    command: "npm run build && npm run preview",
    url: `http://localhost:${port}${base}/`,
    env: {
      NEXT_PUBLIC_BASE_PATH: base,
      NEXT_PUBLIC_SHOW_DRAFTS: "1",
      NEXT_PUBLIC_SUPABASE_URL: "",
      NEXT_PUBLIC_SUPABASE_ANON_KEY: "",
      PORT: String(port),
    },
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
});
