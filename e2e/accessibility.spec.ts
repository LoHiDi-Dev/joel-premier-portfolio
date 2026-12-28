import { expect, test, type Page } from "@playwright/test";

const studies = [
  "jillamy",
  "ulta-beauty",
  "tractor-supply-co",
  "aetna",
  "american-airlines",
];
const routes = ["/", "/work", ...studies.map((slug) => `/work/${slug}`), "/about", "/resume", "/contact"];

async function open(page: Page, route: string) {
  const response = await page.goto(route, { waitUntil: "domcontentloaded" });
  expect([200, 304]).toContain(response?.status());
  await expect(page.locator("main")).toBeVisible();
  // Wait until React has attached its event handlers before interacting.
  await page.waitForFunction(() => {
    const controls = [...document.querySelectorAll("main a, main button, header button")];
    return (
      controls.length > 0 &&
      controls.every((el) => Object.keys(el).some((key) => key.startsWith("__reactProps$")))
    );
  });
  await page.evaluate(() => new Promise<void>((resolve) => setTimeout(resolve, 0)));
}

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("featured homepage images remain visible", async ({ page }) => {
    await open(page, "/");
    const images = page.locator(".featured-project-image");
    await expect(images).toHaveCount(2);
    for (let i = 0; i < 2; i++) {
      const image = images.nth(i);
      await image.scrollIntoViewIfNeeded();
      await expect(image).toHaveCSS("opacity", "1");
      await expect(image).toHaveCSS("transform", "none");
      await expect
        .poll(() => image.locator("img").evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0))
        .toBe(true);
    }
  });

  test("featured homepage images are visible before hydration", async ({ browser, baseURL }) => {
    const context = await browser.newContext({
      baseURL,
      javaScriptEnabled: false,
      reducedMotion: "reduce",
      viewport: { width: 390, height: 844 },
    });
    const page = await context.newPage();
    await page.goto("/");
    for (const image of await page.locator(".featured-project-image").all()) {
      await expect(image).toHaveCSS("opacity", "1");
      await expect(image).toHaveCSS("transform", "none");
    }
    await expect(page.locator(".featured-project-image")).toHaveCount(2);
    await context.close();
  });
});

test("skip link and landmarks support keyboard navigation", async ({ page, browserName }) => {
  test.setTimeout(120_000);
  for (const route of routes) {
    await open(page, route);
    await expect(page.locator("main")).toHaveCount(1);
    await expect(page.locator("#main-content")).toHaveCount(1);
    await expect(page.getByRole("link", { name: "Skip to main content" })).toHaveAttribute("href", "#main-content");
    await expect(page.locator("main h1")).toHaveCount(1);
    await expect(page.locator("main header[role=banner]")).toHaveCount(0);
    await expect(page.getByRole("banner")).toHaveCount(1);

    const skip = page.getByRole("link", { name: "Skip to main content" });
    await skip.focus();
    await expect(skip).toBeInViewport();
    await page.keyboard.press("Enter");
    await expect(page.locator("main")).toBeFocused();
    if (browserName !== "webkit") {
      await page.keyboard.press("Tab");
      expect(await page.evaluate(() => !!document.activeElement?.closest("main"))).toBe(true);
    }
  }
});

test.describe("hydration with motion preferences", () => {
  for (const preference of ["reduce", "no-preference"] as const) {
    test(`all routes hydrate consistently with ${preference}`, async ({ browser, baseURL }) => {
      test.setTimeout(120_000);
      const context = await browser.newContext({ baseURL, reducedMotion: preference });
      const page = await context.newPage();
      const errors: string[] = [];
      page.on("console", (message) => {
        if (/hydration|hydrated|did not match|Minified React error #(418|423|425)/i.test(message.text())) {
          errors.push(message.text());
        }
      });
      page.on("pageerror", (error) => errors.push(error.message));
      for (const route of routes) {
        await open(page, route);
        await expect(page.locator("main h1")).toBeVisible();
      }
      expect(errors).toEqual([]);
      await context.close();
    });
  }
});

test("case study keyboard navigation avoids obscured controls", async ({ page }) => {
  for (const width of [320, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await open(page, "/work/ulta-beauty");
    await expect(page.locator("#case-study-hero").getByRole("link", { name: /Back to Work/ })).toHaveCount(0);

    const checkFocus = async () => {
      const result = await page.evaluate(() => {
        const el = document.activeElement as HTMLElement | null;
        if (!el || el === document.body) return null;
        const r = el.getBoundingClientRect();
        const x = Math.min(innerWidth - 1, Math.max(0, r.left + r.width / 2));
        const y = Math.min(innerHeight - 1, Math.max(0, r.top + r.height / 2));
        const hit = document.elementFromPoint(x, y);
        return {
          name: el.getAttribute("aria-label") || el.textContent?.trim().slice(0, 60),
          visible: r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight,
          hit: !!hit && (el === hit || el.contains(hit) || hit.contains(el)),
        };
      });
      if (result) {
        expect(result.visible, `focused control visible: ${result.name}`).toBe(true);
        expect(result.hit, `focused control unobscured: ${result.name}`).toBe(true);
      }
    };

    if (width === 1440) {
      const work = page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Work" });
      await page.keyboard.press("Tab");
      await work.focus();
      await expect(work).toHaveCSS("outline-color", "rgb(255, 255, 255)");
    }
    await page.getByRole("link", { name: "Skip to main content" }).focus();
    for (let i = 0; i < 8; i++) {
      await page.keyboard.press("Tab");
      await page.waitForTimeout(100);
      await checkFocus();
    }
    for (let i = 0; i < 8; i++) {
      await page.keyboard.press("Shift+Tab");
      await page.waitForTimeout(100);
      await checkFocus();
    }
  }
});

test("mobile menu closes with Escape and restores focus", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page, "/");
  const trigger = page.getByRole("button", { name: "Open menu" });
  await trigger.click();
  const menu = page.getByRole("navigation", { name: "Mobile navigation" });
  await expect(menu).toBeVisible();
  await menu.getByRole("link", { name: "Work" }).focus();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
});

test("project listings use descriptive links and ordered headings", async ({ page }) => {
  for (const route of ["/", "/work"]) {
    await open(page, route);
    const links = page.locator('main a[href^="/work/"]').filter({ hasText: "View Case Study" });
    await expect(links).toHaveCount(5);
    const names = await links.evaluateAll((els) => els.map((el) => el.getAttribute("aria-label")));
    expect(new Set(names).size).toBe(5);
    for (const name of names) expect(name).toMatch(/^View Case Study: .+/);
  }
  await expect(page.locator("main article h2")).toHaveCount(5);
});

test("every case study restores focus after lightbox and Back to top", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const slug of studies) {
    await open(page, `/work/${slug}`);
    const trigger = page.locator('main button[aria-label^="View "][aria-label$=" larger"]').first();
    await trigger.focus();
    await page.keyboard.press("Enter");
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("button", { name: "Close lightbox" })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();

    const top = page.getByRole("button", { name: /Back to top/ });
    await top.focus();
    await page.keyboard.press("Enter");
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(2);
    await expect(page.locator("#case-study-title")).toBeFocused();
  }
});

test("tablet case studies place narrative above comparison images", async ({ page }) => {
  for (const width of [768, 820, 1024]) {
    await page.setViewportSize({ width, height: 1024 });
    for (const slug of ["ulta-beauty", "tractor-supply-co"]) {
      await open(page, `/work/${slug}`);
      const chapters = page.locator("main article article");
      const count = await chapters.count();
      expect(count).toBeGreaterThan(0);
      for (let i = 0; i < count; i++) {
        const chapter = chapters.nth(i);
        const parts = chapter.locator(":scope > div");
        if ((await parts.count()) < 2) continue;
        const text = await parts.nth(0).boundingBox();
        const images = await parts.nth(1).boundingBox();
        expect(text).not.toBeNull();
        expect(images).not.toBeNull();
        expect(text!.width).toBeGreaterThan(500);
        expect(images!.y).toBeGreaterThanOrEqual(text!.y + text!.height - 1);
      }
    }
  }
});

test("footer links have separated touch targets", async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await open(page, "/work");
  const links = page.getByRole("navigation", { name: "Footer navigation" }).getByRole("link");
  await expect(links).toHaveCount(4);
  const boxes = [];
  for (let i = 0; i < 4; i++) {
    const box = await links.nth(i).boundingBox();
    expect(box).not.toBeNull();
    expect(box!.height).toBeGreaterThanOrEqual(44);
    expect(box!.width).toBeGreaterThanOrEqual(44);
    boxes.push(box!);
  }
  for (let i = 0; i < boxes.length; i++) {
    for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i];
      const b = boxes[j];
      const overlapX = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x);
      const overlapY = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y);
      expect(overlapX > 0 && overlapY > 0).toBe(false);
    }
  }
});

test("homepage decorations stay clear of heading text", async ({ page }) => {
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await open(page, "/");
    await page.waitForTimeout(width >= 1024 ? 2800 : 200);
    const collisions = await page.evaluate(() => {
      const heading = document.getElementById("hero-heading")!;
      const chips = [...heading.querySelectorAll("img")].filter((img) => getComputedStyle(img.parentElement!).display !== "none");
      const textRects: DOMRect[] = [];
      const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode;
        if (!node.textContent?.trim()) continue;
        const range = document.createRange();
        range.selectNodeContents(node);
        textRects.push(...range.getClientRects());
      }
      const found: string[] = [];
      for (const rect of textRects) {
        if (rect.left < 0 || rect.right > innerWidth) found.push("heading outside viewport");
      }
      for (const chip of chips) {
        const a = chip.getBoundingClientRect();
        for (const b of textRects) {
          if (Math.min(a.right, b.right) > Math.max(a.left, b.left) && Math.min(a.bottom, b.bottom) > Math.max(a.top, b.top)) {
            found.push("decorative chip overlaps heading");
          }
        }
      }
      return found;
    });
    expect(collisions, `homepage at ${width}px`).toEqual([]);
  }
});

test("metadata, résumé, and contact links use the corrected information", async ({ page, request }) => {
  await open(page, "/");
  const metadata = await page.evaluate(() => ({
    descriptions: [...document.querySelectorAll('meta[name="description"],meta[property="og:description"],meta[name="twitter:description"]')].map((el) => el.getAttribute("content") || ""),
    structured: [...document.querySelectorAll('script[type="application/ld+json"]')].map((el) => el.textContent || ""),
  }));
  expect(metadata.descriptions.length).toBe(3);
  for (const value of [...metadata.descriptions, ...metadata.structured]) {
    expect(value).not.toContain("12+");
  }

  await open(page, "/resume");
  expect(await page.locator("main").innerText()).not.toContain("12+");
  await expect(page.getByText(/Translated Baymard Institute UX audit findings/)).toBeVisible();
  await expect(page.getByText(/Nielsen Norman Group/)).toHaveCount(0);
  const pdf = page.locator('a[href="/Joel_Premier_Senior_Product_Designer.pdf"]');
  expect(await pdf.count()).toBeGreaterThan(0);
  const response = await request.get("/Joel_Premier_Senior_Product_Designer.pdf");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/pdf");

  await open(page, "/contact");
  await expect(page.locator('main a[href^="mailto:"]').first()).toHaveAttribute("href", /^mailto:[^\s@]+@[^\s@]+$/);
  await expect(page.locator('main a[href^="tel:"]').first()).toHaveAttribute("href", /^tel:\+?\d+$/);
});

test("all routes reflow with increased text spacing", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 700 });
  for (const route of routes) {
    await open(page, route);
    await page.addStyleTag({
      content: "* { line-height: 1.5 !important; letter-spacing: .12em !important; word-spacing: .16em !important; } p { margin-bottom: 2em !important; }",
    });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    expect(overflow, route).toBeLessThanOrEqual(1);
  }
});
