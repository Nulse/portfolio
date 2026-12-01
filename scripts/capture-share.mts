// Pictures seen outside the site: the preview of a shared link, in each
// language, and the icon of the home screen of a phone.
// Usage: pnpm build, pnpm start -p 3124, then pnpm capture:share.
import { readFile } from "node:fs/promises";
import { chromium } from "@playwright/test";

const BASE_URL = process.env.BASE_URL ?? "http://localhost:3124";
const PATHS = { fr: "/", en: "/en" };
const ICON_SIZE = 180;

// The hero, with only what stays readable in a small preview: the name, the
// roles and the sentence, larger, over the relief.
const SHARE_CSS = `
  nextjs-portal, body::after, .site-tools, #top figure img { display: none }
  #top p:has(> a), #top h1 + p > span + span { display: none }
  #top { align-items: end; padding-block: 0 3.5rem }
  #top > div { grid-column: 1 / -1 }
  #top h1 { margin-bottom: 1.75rem; font-size: 1.5rem; line-height: 1 }
  #top h1 + p > span { font-size: 5.5rem }
  #top figure { position: absolute; inset: 0 }
  .site-name { top: 2.75rem; font-size: 2.25rem }
  .motif-portrait {
    --motif-x: 0.72;
    --motif-y: 0.4;
    --motif-solid: 45%;
    inset: -45% -22% auto auto;
    width: 95%;
    height: 170%;
  }
`;

const browser = await chromium.launch({ channel: "chrome" });

for (const [locale, path] of Object.entries(PATHS)) {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    locale,
  });
  await page.goto(`${BASE_URL}${path}`, { waitUntil: "networkidle" });
  await page.addStyleTag({ content: SHARE_CSS });
  await page.waitForTimeout(3000);
  await page.screenshot({
    path: `src/assets/share/${locale}.jpg`,
    quality: 90,
  });
  await page.close();
}

// iOS rounds the corners itself.
const icon = await readFile("src/app/icon.svg", "utf8");
const page = await browser.newPage({
  viewport: { width: ICON_SIZE, height: ICON_SIZE },
});
await page.setContent(
  `<style>body { margin: 0 } svg { display: block }</style>${icon.replace('rx="7" ', "")}`,
);
await page.screenshot({ path: "src/app/apple-icon.png" });

await browser.close();
