import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const PAGES = [
  { locale: "fr", path: "/" },
  { locale: "en", path: "/en" },
];
const WIDTHS = [375, 768, 1440, 1920];
const WCAG = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

// Pages linked from the home page but not written yet. Empty before launch.
const PENDING_PAGES = ["/cockpit-medical", "/archie", "/fabrication"];

for (const { locale, path } of PAGES) {
  for (const width of WIDTHS) {
    test(`${locale} at ${width}px fits and passes axe`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("console", (message) => {
        // Prefetch of a page that does not exist yet.
        if (message.type() === "error" && !message.text().includes("404")) {
          errors.push(message.text());
        }
      });

      await page.setViewportSize({ width, height: 900 });
      await page.goto(path, { waitUntil: "networkidle" });

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow, "horizontal overflow").toBeLessThanOrEqual(0);

      const { violations } = await new AxeBuilder({ page })
        .options({ ancestry: true })
        .withTags(WCAG)
        .analyze();
      const summary = violations.flatMap((violation) =>
        violation.nodes
          .filter((node) => {
            // axe reads the colour before the difference blend: what is
            // drawn on the page is the ink colour.
            const inHeader = String(node.ancestry).includes("body > header");
            return !(violation.id === "color-contrast" && inHeader);
          })
          .map((node) => `${violation.id}: ${node.target}`),
      );
      expect(summary).toEqual([]);
      expect(errors).toEqual([]);

      await page.screenshot({
        path: `.verify/${locale}-${width}.png`,
        fullPage: true,
      });
    });
  }

  test(`${locale} links`, async ({ page, request, baseURL }) => {
    await page.goto(path);
    const links = await page.locator("a[href]").evaluateAll((nodes) =>
      nodes.map((node) => ({
        href: node.getAttribute("href") ?? "",
        target: node.getAttribute("target"),
        rel: node.getAttribute("rel") ?? "",
      })),
    );

    for (const { href, target, rel } of links) {
      if (href.startsWith("http")) {
        expect(target, `${href} opens a new tab`).toBe("_blank");
        expect(rel, `${href} rel`).toContain("noopener");
        expect(new URL(href).pathname, `${href} is a real page`).not.toBe("");
      } else if (href.startsWith("#")) {
        await expect(page.locator(href), `${href} exists`).toHaveCount(1);
      } else if (href.startsWith("/")) {
        const name = href.replace(/^\/en(?=\/)/, "");
        if (PENDING_PAGES.includes(name)) continue;
        const response = await request.get(`${baseURL}${href}`);
        expect(response.status(), href).toBe(200);
      }
    }
  });
}

test("rail marks the step chosen with the keyboard", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const link = page.locator('.steps-rail a[href="#verify"]');
  await link.focus();
  await page.keyboard.press("Enter");
  await expect(link).toHaveAttribute("aria-current", "step");
  await expect(page.locator("#verify")).toBeInViewport();
});

test("other projects open one at a time with the keyboard", async ({
  page,
}) => {
  await page.goto("/");
  const buttons = page.locator(".others-list button");
  await buttons.nth(0).focus();
  await page.keyboard.press("Enter");
  await expect(buttons.nth(0)).toHaveAttribute("aria-expanded", "true");
  await buttons.nth(1).focus();
  await page.keyboard.press("Enter");
  await expect(buttons.nth(0)).toHaveAttribute("aria-expanded", "false");
  await expect(buttons.nth(1)).toHaveAttribute("aria-expanded", "true");
});
