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
    await expect(menu.getByRole("link")).toHaveText(["Projects", "Experience", "Education", "About", /^Resume/, "Contact"]);
    await menu.getByRole("link", { name: "Education" }).click();
    await expect(menu).toBeHidden();
    await expect(page).toHaveURL(/#education$/);
    await expect(page.locator("#education-heading")).toBeInViewport();

    await page.getByRole("button", { name: "Open menu" }).click();
    await menu.getByRole("link", { name: "Contact" }).click();
    await expect(page).toHaveURL(/#contact$/);
    await expect(page.locator("#contact-heading")).toBeInViewport();
  });
});

test.describe("desktop navigation", () => {
  test.skip(({ viewport }) => (viewport?.width ?? 0) < 768, "inline nav is shown from 768px");

  const sections = [
    ["Projects", "projects"],
    ["Experience", "experience"],
    ["Education", "education"],
    ["About", "about"],
    ["Contact", "contact"],
  ] as const;

  test("header links jump to sections, below the sticky header", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Main" });
    await expect(nav.getByRole("link")).toHaveText(["Projects", "Experience", "Education", "About", /^Resume/, "Contact"]);
    for (const [label, id] of sections) {
      await nav.getByRole("link", { name: label, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      // The heading must not be hidden under the 56px sticky header.
      const heading = page.locator(`#${id}-heading`);
      await expect(heading).toBeInViewport();
      const top = await heading.evaluate((el) => el.getBoundingClientRect().top);
      expect(top, `${id} heading top`).toBeGreaterThanOrEqual(56);
    }
  });

  test("marks the section in view as the current location", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Main" });
    await expect(nav.locator("[aria-current]")).toHaveCount(0);
    await page.locator("#education").scrollIntoViewIfNeeded();
    await page.evaluate(() => document.getElementById("education")!.scrollIntoView());
    await expect(nav.getByRole("link", { name: "Education" })).toHaveAttribute("aria-current", "location");
    await expect(nav.locator("[aria-current]")).toHaveCount(1);
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await expect(nav.getByRole("link", { name: "Contact" })).toHaveAttribute("aria-current", "location");
  });

  test("navigates from a case study to homepage sections", async ({ page }) => {
    await page.goto("/projects/fitflow");
    const nav = page.getByRole("navigation", { name: "Main" });
    await expect(nav.locator("[aria-current]")).toHaveCount(0);
    await nav.getByRole("link", { name: "Education", exact: true }).click();
    await expect(page).toHaveURL(/\/#education$/);
    await expect(page.locator("#education-heading")).toBeInViewport();
  });

  test("active and focus states look different", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => document.getElementById("experience")!.scrollIntoView());
    const nav = page.getByRole("navigation", { name: "Main" });
    const active = nav.getByRole("link", { name: "Experience" });
    await expect(active).toHaveAttribute("aria-current", "location");
    // Active: accent bar, no outline. Poll: the bar fades in over 150 ms.
    await expect
      .poll(() => active.evaluate((el) => getComputedStyle(el, "::after").opacity))
      .toBe("1");
    // Focus: outline ring on a link that is not active.
    const other = nav.getByRole("link", { name: "About" });
    await other.focus();
    await page.keyboard.press("Shift+Tab");
    await page.keyboard.press("Tab");
    const outline = await other.evaluate((el) => getComputedStyle(el).outlineStyle);
    expect(outline).toBe("solid");
  });
});

test("homepage sections appear in the intended order", async ({ page }) => {
  await page.goto("/");
  const ids = await page
    .locator("main > section[id], main section[id]")
    .evaluateAll((els) => els.map((el) => el.id).filter((id) => id !== "thesis"));
  expect(ids).toEqual(["projects", "more-work", "experience", "education", "skills", "about", "contact"]);
  const numbers = await page.locator("main .label.tabular.text-accent").allTextContents();
  expect(numbers.filter((n) => n.startsWith("§"))).toEqual(["§ 01", "§ 02", "§ 03", "§ 04", "§ 05", "§ 06", "§ 07"]);
});

test("education lists both entries and links to the thesis", async ({ page }) => {
  await page.goto("/");
  const education = page.locator("#education");
  await expect(education.getByRole("heading", { level: 3 })).toHaveText([
    "Bachelor of Science in Computer Engineering",
    "Erasmus+ Exchange Program",
  ]);
  await education.getByRole("link", { name: "Read about the thesis" }).click();
  await expect(page).toHaveURL(/#thesis$/);
  await expect(page.locator("#thesis-heading")).toBeInViewport();
});

test("copied text has no doubled screen-reader words", async ({ page }) => {
  for (const path of ["/", "/projects/private-llm-platform"]) {
    await page.goto(path);
    const text = await page.locator("main").innerText();
    expect(text, path).not.toMatch(/→\s*to\b/);
    expect(text, path).not.toMatch(/[–—]\s*to\b/);
  }
  // The range separator is still announced as "to".
  await page.goto("/");
  await expect(page.locator("#projects").getByRole("img", { name: "to" }).first()).toBeAttached();
});

test("removed and corrected content stays out", async ({ page }) => {
  for (const path of ["/", "/projects/private-llm-platform", "/projects/fitflow"]) {
    await page.goto(path);
    const text = (await page.locator("body").innerText()).toLowerCase();
    expect(text, path).not.toContain("blackjack");
    expect(text, path).not.toContain("no data leaves");
    expect(text, path).not.toContain("same profile, same plan");
  }
});

test("only the Private LLM case study has a security review, numbered in sequence", async ({ page }) => {
  const outline = async () =>
    page.locator("main article section[id][aria-labelledby]").evaluateAll((els) =>
      els.map((el) => [el.id, el.querySelector(".label.tabular")?.textContent ?? ""]),
    );

  await page.goto("/projects/private-llm-platform");
  const llm = await outline();
  expect(llm.map(([id]) => id)).toEqual([
    "overview", "problem", "built", "how-it-works", "decisions", "results", "security", "limitations", "stack",
  ]);
  expect(llm.map(([, n]) => n)).toEqual(["01", "02", "03", "04", "05", "06", "07", "08", "09"]);
  const probe = page.locator("#security table");
  await expect(probe.getByRole("columnheader")).toHaveText(["Target", "Before", "After"]);
  await expect(probe.getByRole("row", { name: /Ollama directly/ })).toContainText("Blocked");
  await expect(probe.getByRole("row", { name: /The internet/ })).not.toContainText("Blocked");

  await page.goto("/projects/applypilot-ai");
  const other = await outline();
  expect(other.map(([id]) => id)).not.toContain("security");
  expect(other.map(([, n]) => n)).toEqual(["01", "02", "03", "04", "05", "06", "07", "08"]);
});
