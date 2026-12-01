// Picture of the home page shown beside the link to its case study.
// Usage: pnpm build, pnpm start -p 3124, then pnpm capture:hero.
import { chromium } from "@playwright/test";

const BASE_URL = process.env.BASE_URL ?? "http://localhost:3124";
const PATHS = { fr: "/", en: "/en" };

const browser = await chromium.launch({ channel: "chrome" });

for (const [locale, path] of Object.entries(PATHS)) {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    locale,
  });
  await page.goto(`${BASE_URL}${path}`, { waitUntil: "networkidle" });
  // The page that shows the picture adds its own grain.
  await page.addStyleTag({ content: "body::after { display: none }" });
  await page.waitForTimeout(3000);
  await page.screenshot({
    path: `src/assets/study/home-${locale}.jpg`,
    quality: 88,
  });
  await page.close();
}

await browser.close();
