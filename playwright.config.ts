import { defineConfig } from "@playwright/test";

const PORT = 3124;

// Runs against the production build, in the installed Chrome.
export default defineConfig({
  testDir: "tests",
  outputDir: ".verify/results",
  reporter: [["list"]],
  fullyParallel: true,
  use: {
    baseURL: `http://localhost:${PORT}`,
    channel: "chrome",
    locale: "fr-FR",
    contextOptions: { reducedMotion: "reduce" },
  },
  webServer: {
    command: `pnpm start -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: false,
  },
});
