// Screen-by-screen captures of the home page, for the reviewing agents.
// Usage: pnpm build, pnpm start -p 3124, then pnpm capture.
import { mkdirSync } from "node:fs";
import { chromium } from "@playwright/test";

const BASE_URL = process.env.BASE_URL ?? "http://localhost:3124";
const OUTPUT = ".verify/tiles";
const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
];
const PATHS = { fr: "/", en: "/en" };

mkdirSync(OUTPUT, { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });

for (const [locale, path] of Object.entries(PATHS)) {
  for (const { name, width, height } of VIEWPORTS) {
    const page = await browser.newPage({
      viewport: { width, height },
      reducedMotion: "reduce",
    });
    await page.goto(`${BASE_URL}${path}`, { waitUntil: "networkidle" });
    const total = await page.evaluate(
      () => document.documentElement.scrollHeight,
    );
    const count = Math.ceil(total / height);
    for (let index = 0; index < count; index++) {
      await page.evaluate((top) => window.scrollTo(0, top), index * height);
      await page.waitForTimeout(300);
      const number = String(index + 1).padStart(2, "0");
      await page.screenshot({
        path: `${OUTPUT}/${locale}-${name}-${number}.png`,
      });
    }
    console.log(`${locale} ${name}: ${count} screens`);
    await page.close();
  }
}

await browser.close();
