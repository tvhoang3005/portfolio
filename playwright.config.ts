import { defineConfig } from "@playwright/test";

const port = 3100;

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: "list",
  use: { baseURL: `http://localhost:${port}`, channel: "chrome" },
  webServer: {
    command: `npm run start -- --port ${port}`,
    port,
  },
});
