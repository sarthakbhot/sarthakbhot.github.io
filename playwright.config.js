import { defineConfig, devices } from "@playwright/test";

const iphone = {
  ...devices["iPhone 13"],
  browserName: "webkit",
  defaultBrowserType: "webkit",
};

export default defineConfig({
  testDir: "./tests/cashout",
  testMatch: /browser\.spec\.js/,
  fullyParallel: false,
  retries: 0,
  reporter: "line",
  use: {
    baseURL: "http://127.0.0.1:4173",
    trace: "off",
  },
  webServer: {
    command: "python3 -m http.server 4173 --bind 127.0.0.1",
    port: 4173,
    reuseExistingServer: false,
  },
  projects: [
    { name: "iphone-13", use: iphone },
    {
      name: "iphone-15",
      use: {
        ...devices["iPhone 15"],
        browserName: "webkit",
        defaultBrowserType: "webkit",
      },
    },
  ],
});
