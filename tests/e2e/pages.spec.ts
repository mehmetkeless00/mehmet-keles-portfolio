import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { pages, themes, useTheme, watchConsole } from "./helpers";

for (const { name, path } of pages) {
  for (const theme of themes) {
    test.describe(`${name} · ${theme}`, () => {
      test.beforeEach(async ({ page }) => {
        await useTheme(page, theme);
      });

      test("renders without overflow or console errors", async ({ page }) => {
        const problems = watchConsole(page);
        const response = await page.goto(path, { waitUntil: "networkidle" });
        expect(response?.status()).toBe(200);
        await expect(page.locator("html")).toHaveAttribute("data-theme", theme);

        await expect(page.locator("h1")).toHaveCount(1);
        await expect(page.locator("main#main")).toBeVisible();

        // No horizontal scrolling at any width.
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(overflow, "horizontal overflow in px").toBeLessThanOrEqual(0);

        // Every image has loaded and has alt text.
        const images = await page.locator("img").evaluateAll((imgs) =>
          (imgs as HTMLImageElement[]).map((img) => ({ src: img.currentSrc || img.src, alt: img.getAttribute("alt") })),
        );
        for (const img of images) expect(img.alt, `alt for ${img.src}`).not.toBeNull();
        await page.evaluate(async () => {
          for (const img of Array.from(document.images)) {
            img.loading = "eager";
            if (!img.complete) await new Promise((r) => img.addEventListener("load", r, { once: true }));
          }
        });
        const broken = await page.locator("img").evaluateAll((imgs) =>
          (imgs as HTMLImageElement[]).filter((img) => img.naturalWidth === 0).map((img) => img.src),
        );
        expect(broken).toEqual([]);

        expect(problems).toEqual([]);
      });

      test("has no detectable accessibility violations", async ({ page }) => {
        await page.goto(path, { waitUntil: "networkidle" });
        const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
        const summary = results.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
        expect(summary).toEqual([]);
      });
    });
  }
}

test("unknown project slug returns the custom 404 on the first request", async ({ page, request }) => {
  // A fresh slug each run: the first request for an unlisted param is the one
  // that could stream a 200 shell before notFound() runs.
  const slug = `missing-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const response = await page.goto(`/projects/${slug}`);
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("doesn't exist");
  await expect(page.locator('meta[name="robots"]')).toHaveCount(1);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  expect((await request.get(`/projects/${slug}-og/opengraph-image`)).status()).toBe(404);
});

test("unknown route returns 404", async ({ page }) => {
  const response = await page.goto("/nothing-here");
  expect(response?.status()).toBe(404);
});
