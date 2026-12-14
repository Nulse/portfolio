import AxeBuilder from "@axe-core/playwright";
import { expect, type Locator, test } from "@playwright/test";

const SLUGS = [
  "",
  "ai-agents",
  "design-system",
  "cockpit-medical",
  "archie",
  "legal",
];
const PAGES = SLUGS.flatMap((slug) => [
  { name: `fr/${slug}`, path: `/${slug}` },
  { name: `en/${slug}`, path: `/en/${slug}`.replace(/\/$/, "") },
]);
const WIDTHS = [375, 768, 1440, 1920];
const WCAG = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

// A slow machine shows the page before React answers on it.
async function expectHydrated(locator: Locator) {
  await expect
    .poll(() =>
      locator.evaluate((node) =>
        Object.keys(node).some((key) => key.startsWith("__reactProps")),
      ),
    )
    .toBe(true);
}

for (const { name, path } of PAGES) {
  for (const width of WIDTHS) {
    test(`${name} at ${width}px fits and passes axe`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("console", (message) => {
        if (message.type() === "error") errors.push(message.text());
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
            // axe reads the colour of the name before the difference blend:
            // what is drawn on the page is the ink colour.
            const isName = /body > header[^>]* > a[^>]*$/.test(
              String(node.ancestry),
            );
            return !(violation.id === "color-contrast" && isName);
          })
          .map((node) => `${violation.id}: ${node.target}`),
      );
      expect(summary).toEqual([]);
      expect(errors).toEqual([]);

      await page.screenshot({
        path: `.verify/${name.replaceAll("/", "-")}-${width}.png`,
        fullPage: true,
      });
    });
  }

  test(`${name} links`, async ({ page, request, baseURL }) => {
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
        const response = await request.get(`${baseURL}${href}`);
        expect(response.status(), href).toBe(200);
        const id = new URL(href, baseURL).hash.slice(1);
        if (id) expect(await response.text(), href).toContain(`id="${id}"`);
      }
    }
  });
}

test("each page tells its addresses and has a link preview", async ({
  page,
  request,
}) => {
  for (const { path } of PAGES) {
    await page.goto(path);
    const read = (selector: string, attribute: string) =>
      page.locator(selector).first().getAttribute(attribute);
    const slug = path.replace(/^\/en(?=\/|$)/, "").replace(/\/$/, "");
    const french = `https://ravier.dev${slug}`;
    const english = `https://ravier.dev/en${slug}`;

    expect(await read('link[rel="canonical"]', "href")).toBe(
      path.startsWith("/en") ? english : french,
    );
    expect(await read('link[hreflang="fr"]', "href")).toBe(french);
    expect(await read('link[hreflang="en"]', "href")).toBe(english);
    expect(await read('link[hreflang="x-default"]', "href")).toBe(english);
    expect(await read('meta[name="author"]', "content")).toBe(
      "Aurélien Ravier",
    );
    expect(await read('meta[property="og:title"]', "content")).toContain(
      "Aurélien Ravier",
    );
    const image = await read('meta[property="og:image"]', "content");
    const response = await request.get(new URL(image ?? "").pathname);
    expect(response.headers()["content-type"]).toBe("image/jpeg");
  }
});

test("the home page tells search engines who it is about", async ({
  page,
  request,
}) => {
  for (const path of ["/", "/en"]) {
    await page.goto(path);
    const json = await page
      .locator('script[type="application/ld+json"]')
      .textContent();
    const person = JSON.parse(json ?? "{}");

    expect(person["@type"]).toBe("Person");
    expect(person.name).toBe("Aurélien Ravier");
    expect(person.url).toBe(new URL(path, "https://ravier.dev").href);
    const photo = await request.get(new URL(person.image).pathname);
    expect(photo.headers()["content-type"]).toBe("image/jpeg");
  }
});

test("search engines stay out before the launch, and of unlisted pages", async ({
  page,
  request,
}) => {
  const robots = page.locator('meta[name="robots"]');
  await page.goto("/");
  const isOpen = process.env.SITE_INDEXED === "true";
  await expect(robots).toHaveAttribute("content", isOpen ? "index" : "noindex");
  await page.goto("/legal");
  await expect(robots).toHaveAttribute("content", "noindex");

  expect(await (await request.get("/robots.txt")).text()).toContain(
    "https://ravier.dev/sitemap.xml",
  );
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("<loc>https://ravier.dev/en/archie</loc>");
  expect(sitemap).toContain("<loc>https://ravier.dev/cockpit-medical</loc>");
  expect(sitemap).not.toContain("legal");
});

test("the sections of a study keep the full width", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const path of ["/archie", "/cockpit-medical", "/ai-agents"]) {
    await page.goto(path);
    const columns = await page
      .locator("main section[aria-labelledby]")
      .evaluateAll((nodes) =>
        nodes.map((node) => getComputedStyle(node).gridTemplateColumns),
      );
    for (const value of columns) {
      expect(value.split(" "), path).toHaveLength(1);
    }
  }
});

// A phone set to a large text size zooms the page: the screen is then about
// 280px wide. The page clips what runs past its edge, so the width of the
// document says nothing: each text and image is measured instead.
test("pages fit a phone zoomed for a large text size", async ({ page }) => {
  await page.setViewportSize({ width: 280, height: 800 });
  for (const { name, path } of PAGES) {
    await page.goto(path, { waitUntil: "networkidle" });
    const past = await page.evaluate(() => {
      const width = document.documentElement.clientWidth;
      // Inside a frame that scrolls or clips, past its edge is intended.
      // <main> itself clips: it hides the overflow this test looks for.
      const framed = (node: Element) => {
        for (let up = node.parentElement; up && up.tagName !== "MAIN"; ) {
          if (getComputedStyle(up).overflowX !== "visible") return true;
          up = up.parentElement;
        }
        return false;
      };
      const shown = (node: Element) =>
        node.closest(".sr-only, .tooltip") === null && !framed(node);
      return [...document.querySelectorAll("main *")]
        .filter((node) => {
          const hasText = [...node.childNodes].some(
            (child) =>
              child.nodeType === Node.TEXT_NODE && child.textContent?.trim(),
          );
          return hasText || node instanceof HTMLImageElement;
        })
        .filter(
          (node) =>
            shown(node) && node.getBoundingClientRect().right > width + 1,
        )
        .map((node) => node.textContent?.trim().slice(0, 40) || node.tagName);
    });
    expect(past, name).toEqual([]);
  }
});

test("rail marks the step chosen with the keyboard", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const link = page
    .getByRole("navigation", { name: "Les quatre étapes" })
    .getByRole("link", { name: "Vérifier" });
  await link.focus();
  await page.keyboard.press("Enter");
  await expect(link).toHaveAttribute("aria-current", "step");
  await expect(page.locator("#verify")).toBeInViewport();
});

test("other projects open one at a time with the keyboard", async ({
  page,
}) => {
  await page.goto("/");
  // The rows only: an open row also holds the button of its picture.
  const buttons = page.locator("#others button[aria-expanded]");
  await expectHydrated(buttons.nth(0));
  await buttons.nth(0).focus();
  await page.keyboard.press("Enter");
  await expect(buttons.nth(0)).toHaveAttribute("aria-expanded", "true");
  await buttons.nth(1).focus();
  await page.keyboard.press("Enter");
  await expect(buttons.nth(0)).toHaveAttribute("aria-expanded", "false");
  await expect(buttons.nth(1)).toHaveAttribute("aria-expanded", "true");
});

test("the old address of the portfolio study leads to the new one", async ({
  page,
}) => {
  await page.goto("/agents");
  await expect(page).toHaveURL(/\/ai-agents$/);
  await page.goto("/en/agents");
  await expect(page).toHaveURL(/\/en\/ai-agents$/);
});

test("the language link leads to the same page", async ({ page }) => {
  await page.goto("/ai-agents");
  await page.getByRole("link", { name: "EN English version" }).click();
  await expect(page).toHaveURL(/\/en\/ai-agents$/);
  await page.getByRole("link", { name: "FR Version française" }).click();
  await expect(page).toHaveURL(/\/ai-agents$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
});

test("an unknown address answers 404 in its language", async ({ page }) => {
  const french = await page.goto("/nulle-part");
  expect(french?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName(
    "Rien par ici…",
  );
  const english = await page.goto("/en/nowhere/at/all");
  expect(english?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName(
    "Nothing here…",
  );
  await expect(
    page.getByRole("link", { name: "Back to the home page" }),
  ).toHaveAttribute("href", "/en");
});

test.describe("with a browser in English", () => {
  test.use({ locale: "en-GB" });

  test("the banner offers English, then stays closed", async ({ page }) => {
    await page.goto("/");
    const banner = page.getByRole("complementary", {
      name: "This site is also in English.",
    });
    await expect(
      banner.getByRole("link", { name: "Read it in English" }),
    ).toHaveAttribute("href", "/en");
    const { violations } = await new AxeBuilder({ page })
      .include("aside")
      .withTags(WCAG)
      .analyze();
    expect(violations).toEqual([]);

    await banner.getByRole("button", { name: "Close" }).click();
    await expect(banner).toHaveCount(0);
    await page.reload();
    await page.waitForLoadState("networkidle");
    await expect(banner).toHaveCount(0);
  });

  test("the English pages have no banner", async ({ page }) => {
    await page.goto("/en", { waitUntil: "networkidle" });
    await expect(page.getByRole("complementary")).toHaveCount(0);
  });
});

test("a picture opens, changes and closes with the keyboard", async ({
  page,
}) => {
  await page.goto("/");
  const tiles = page.locator("#verify").getByRole("button", {
    name: /^Agrandir/,
  });
  await expectHydrated(tiles.first());
  await tiles.first().focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText("1 / 4");
  const { violations } = await new AxeBuilder({ page })
    .include("dialog")
    .withTags(WCAG)
    .analyze();
  expect(violations.map(({ id }) => id)).toEqual([]);

  await page.keyboard.press("ArrowRight");
  await expect(dialog).toContainText("2 / 4");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(tiles.nth(1)).toBeFocused();
});

test("a loop waits to be in view, and for the reader with reduced motion", async ({
  page,
}) => {
  const videos: string[] = [];
  page.on("request", (request) => {
    if (request.url().endsWith(".mp4")) videos.push(request.url());
  });
  await page.goto("/", { waitUntil: "networkidle" });
  expect(videos).toEqual([]);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/archie", { waitUntil: "networkidle" });
  const play = page.getByRole("button", { name: "Lire la vidéo" });
  await play.scrollIntoViewIfNeeded();
  expect(videos).toEqual([]);
  await play.click();
  await expect(
    page.getByRole("button", { name: "Mettre la vidéo en pause" }),
  ).toBeVisible();
});

test("other pages lead back to their place on the home page", async ({
  page,
}) => {
  await page.goto("/en/archie");
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  await expect(nav.getByRole("link")).toHaveText([
    "Back to projects",
    "Contact",
  ]);
  await nav.getByRole("link", { name: "Back to projects" }).click();
  await expect(page).toHaveURL(/\/en#verify$/);
  await expect(page.locator("#verify")).toBeInViewport();
});

test("a study leads to the next one", async ({ page }) => {
  await page.goto("/archie");
  await page
    .getByRole("navigation", { name: "Étude suivante" })
    .getByRole("link")
    .click();
  await expect(page).toHaveURL(/\/cockpit-medical$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName(
    "Cockpit Medical",
  );
});

test("the language of a link shows with the keyboard and Escape hides it", async ({
  page,
}) => {
  await page.goto("/en/archie");
  const link = page.getByRole("link", { name: /^Archie online .*In French$/ });
  const tooltip = link.locator(".tooltip");
  await expectHydrated(tooltip);
  await expect(tooltip).toHaveCSS("opacity", "0");
  await page.getByRole("link", { name: "Contact" }).first().focus();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await expect(link).toBeFocused();
  await expect(tooltip).toHaveCSS("opacity", "1");
  await page.keyboard.press("Escape");
  await expect(tooltip).toHaveCSS("opacity", "0");
});

test("the scores count up to their value when they come into view", async ({
  page,
}) => {
  const read = () =>
    page
      .locator(".count-number")
      .evaluateAll((nodes) =>
        nodes.map((node) =>
          getComputedStyle(node, "::before").getPropertyValue("--count"),
        ),
      );
  await page.goto("/archie", { waitUntil: "networkidle" });
  expect(await read()).toEqual(["0", "0", "0", "0"]);
  await page.locator(".count-number").first().scrollIntoViewIfNeeded();
  await expect.poll(read).toEqual(["100", "100", "96", "100"]);
});

test.describe("without JavaScript, as a search engine reads the HTML", () => {
  test.use({ javaScriptEnabled: false });

  test("a heading split into words reads as its whole text", async ({
    page,
  }) => {
    let count = 0;
    for (const { path } of PAGES) {
      await page.goto(path);
      const headings = await page
        .locator(":is(.words, .words-now)")
        .evaluateAll((nodes) =>
          nodes.map((node) => ({
            text: [...node.querySelectorAll(".word")]
              .map((word) => word.textContent)
              .join(" ")
              .replace(/- /g, "-"),
            name: node.querySelector(".sr-only")?.textContent,
          })),
        );
      for (const { text, name } of headings) {
        expect(text, path).toBe(name);
      }
      count += headings.length;
    }
    expect(count).toBeGreaterThan(10);
  });
});

test.describe("with motion", () => {
  test.use({ contextOptions: { reducedMotion: "no-preference" } });

  test("blocks slide in once, titles word by word, and the accents of a study draw in turn", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    const block = page.locator("#contact .reveal").first();
    await expect(block).not.toHaveAttribute("data-revealed");
    await block.scrollIntoViewIfNeeded();
    await expect(block).toHaveAttribute("data-revealed", "");
    await expect(block).toHaveCSS("opacity", "1");

    const words = await page
      .locator("#contact-title .word")
      .evaluateAll((nodes) =>
        nodes.map((node) => getComputedStyle(node).transitionDelay),
      );
    expect(words).toEqual(["0s", "0.06s"]);

    // Jumping past a block reveals it too.
    await page.goto("/#contact", { waitUntil: "networkidle" });
    await expect(page.locator("#steps-title")).toHaveAttribute(
      "data-revealed",
      "",
    );

    await page.goto("/archie", { waitUntil: "networkidle" });
    // The four columns under the lede: they come in once scrolled to.
    const columns = page.locator("article > header .drawn-rule");
    await columns.last().scrollIntoViewIfNeeded();
    await expect(columns.and(page.locator("[data-revealed]"))).toHaveCount(4);
    const delays = await columns.evaluateAll((nodes) =>
      nodes.map((node) =>
        getComputedStyle(node).getPropertyValue("--reveal-delay"),
      ),
    );
    expect(delays).toHaveLength(4);
    expect(new Set(delays).size).toBe(4);
  });
});
