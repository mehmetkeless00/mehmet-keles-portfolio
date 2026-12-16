import { expect, test } from "@playwright/test";
import { pages } from "./helpers";

test("all internal links resolve", async ({ page, request }) => {
  const hrefs = new Set<string>();
  for (const { path } of pages) {
    await page.goto(path);
    const found = await page.locator("a[href]").evaluateAll((as) => as.map((a) => a.getAttribute("href") ?? ""));
    for (const href of found) if (href.startsWith("/")) hrefs.add(href.split("#")[0] || "/");
  }
  for (const extra of ["/sitemap.xml", "/robots.txt", "/icon.svg", "/opengraph-image", "/projects/fitflow/opengraph-image"]) {
    hrefs.add(extra);
  }
  for (const href of hrefs) {
    const res = await request.get(href);
    expect(res.status(), href).toBe(200);
  }
});

test("external links open safely in a new tab", async ({ page }) => {
  for (const { path } of pages) {
    await page.goto(path);
    const unsafe = await page.locator('a[target="_blank"]').evaluateAll((as) =>
      as.filter((a) => !(a.getAttribute("rel") ?? "").includes("noopener")).map((a) => a.getAttribute("href")),
    );
    expect(unsafe, path).toEqual([]);
  }
});

test("contact section has the email, GitHub and LinkedIn", async ({ page }) => {
  await page.goto("/");
  const contact = page.locator("#contact");
  await expect(contact.locator('a[href="mailto:mehmettkeles7@gmail.com"]')).toBeVisible();
  await expect(contact.locator('a[href="https://github.com/mehmetkeless00"]')).toBeVisible();
  await expect(contact.locator('a[href="https://linkedin.com/in/mehmetkeless00"]')).toBeVisible();
});

test("theme toggle switches and persists across navigation", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  const html = page.locator("html");
  await expect(html).toHaveAttribute("data-theme", "light");
  const toggle = page.getByRole("button", { name: "Dark mode" });
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  await toggle.click();
  await expect(html).toHaveAttribute("data-theme", "dark");
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await page.goto("/projects/fitflow");
  await expect(html).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(html).toHaveAttribute("data-theme", "dark");
});

test("system dark preference is used when nothing is stored", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("case study pager walks through every project", async ({ page }) => {
  await page.goto("/projects/private-llm-platform");
  const pager = page.getByRole("navigation", { name: "More projects" });
  await pager.getByRole("link", { name: /Next/ }).click();
  await expect(page).toHaveURL(/\/projects\/applypilot-ai$/);
  await page.getByRole("navigation", { name: "More projects" }).getByRole("link", { name: /Next/ }).click();
  await expect(page).toHaveURL(/\/projects\/fitflow$/);
  await page.getByRole("navigation", { name: "More projects" }).getByRole("link", { name: /Next/ }).click();
  await expect(page).toHaveURL(/\/projects\/private-llm-platform$/);
});

test("skip link is hidden until focused and moves focus to main", async ({ page }) => {
  await page.goto("/");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).not.toBeInViewport();
  await page.keyboard.press("Tab");
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
});

test.describe("mobile navigation", () => {
  test.skip(({ viewport }) => (viewport?.width ?? 0) >= 768, "menu button is only shown below 768px");

  test("opens, closes with Escape and navigates", async ({ page }) => {
    await page.goto("/");
    const button = page.getByRole("button", { name: "Open menu" });
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await button.click();
    const close = page.getByRole("button", { name: "Close menu" });
    await expect(close).toHaveAttribute("aria-expanded", "true");
    const menu = page.getByRole("navigation", { name: "Mobile" });
    await expect(menu).toBeVisible();
    await expect(menu.getByRole("link").first()).toBeFocused();

    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();

    await page.getByRole("button", { name: "Open menu" }).click();
    await menu.getByRole("link", { name: "Experience" }).click();
    await expect(menu).toBeHidden();
    await expect(page).toHaveURL(/#experience$/);
    await expect(page.locator("#experience")).toBeInViewport();
  });
});

test.describe("desktop navigation", () => {
  test.skip(({ viewport }) => (viewport?.width ?? 0) < 768, "inline nav is shown from 768px");

  test("header links jump to sections", async ({ page }) => {
    await page.goto("/");
    const header = page.locator("header").first();
    for (const [label, id] of [["Projects", "projects"], ["Experience", "experience"], ["About", "about"]] as const) {
      await header.getByRole("link", { name: label, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      await expect(page.locator(`#${id}`)).toBeInViewport();
    }
  });
});
