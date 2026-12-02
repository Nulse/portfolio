// Pictures seen outside the site: the preview of a shared link, in each
// language, and the icon of the home screen of a phone.
// Usage: pnpm build, pnpm start -p 3124, then pnpm capture:share.
import { readFile } from "node:fs/promises";
import { chromium } from "@playwright/test";

const BASE_URL = process.env.BASE_URL ?? "http://localhost:3124";
const PATHS = { fr: "/", en: "/en" };
const ICON_SIZE = 180;

// The sentence of the hero, large enough to read in a small preview, with the
// first role above it. The name is written beside the preview anyway.
const SHARE_CSS = `
  nextjs-portal, body::after, .site-header, #top figure img { display: none }
  #top p:has(> a), #top h1 + p > span + span { display: none }
  #top { display: block; min-height: 0; height: 100svh; padding: 0 }
  #top > div { position: absolute; inset: 5.5rem; display: flex; flex-direction: column; justify-content: space-between }
  #top h1 { margin: 0; font-size: 1.75rem; line-height: 1 }
  .share-dot { margin-inline: 0.45em; font-size: 1.5em; font-weight: 700; line-height: 0; vertical-align: -0.08em }
  #top h1 + p > span { font-size: 7.375rem; line-height: 1.02; font-weight: 400 }
  #top figure { position: absolute; inset: 0 }
  .motif-portrait {
    --motif-x: 0.6;
    --motif-y: 0.45;
    --motif-solid: 55%;
    inset: -45% -32% auto auto;
    width: 70%;
    height: 190%;
    color: var(--color-ink);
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
  // The name, the coral dot, then the first role only.
  await page.locator("#top h1").evaluate((title) => {
    const name = title.querySelector(".sr-only")?.textContent ?? "";
    const dot = title.querySelector(".text-accent");
    const role = [...title.childNodes].find(
      (node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim(),
    );
    if (!dot || !role) throw new Error("The hero title has changed.");
    dot.className = "share-dot text-accent";
    title.replaceChildren(name.replace(/,\s*$/, ""), dot, role);
  });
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
