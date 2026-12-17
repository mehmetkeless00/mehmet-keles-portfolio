import { expect, test } from "@playwright/test";

const cv = "/Mehmet-Keles-CV.pdf";

test("the CV is served as a PDF", async ({ request }) => {
  const res = await request.get(cv);
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("application/pdf");
  const body = await res.body();
  expect(body.subarray(0, 5).toString("latin1")).toBe("%PDF-");
  expect(body.length).toBeGreaterThan(20_000);
  expect(body.length).toBeLessThan(1_000_000);
});

test("the hero button downloads the CV under a professional file name", async ({ page }) => {
  await page.goto("/");
  const button = page.getByRole("link", { name: "Download CV (PDF)" });
  await expect(button).toBeVisible();
  const [download] = await Promise.all([page.waitForEvent("download"), button.click()]);
  expect(download.suggestedFilename()).toBe("Mehmet-Keles-CV.pdf");
});

test("the Resume navigation item opens the PDF in a new tab", async ({ page, viewport }) => {
  await page.goto("/projects/applypilot-ai");
  let nav = page.getByRole("navigation", { name: "Main" });
  if ((viewport?.width ?? 0) < 768) {
    await page.getByRole("button", { name: "Open menu" }).click();
    nav = page.getByRole("navigation", { name: "Mobile" });
  }
  const link = nav.getByRole("link", { name: /^Resume/ });
  await expect(link).toBeVisible();
  await expect(link).toHaveAttribute("href", cv);
  await expect(link).toHaveAttribute("target", "_blank");
  await expect(link).toHaveAccessibleName(/Resume.*(PDF|opens in a new tab)/);
});

for (const path of ["/", "/projects/fitflow"]) {
  test(`the contact section on ${path} offers the CV`, async ({ page }) => {
    await page.goto(path);
    const link = page.locator("#contact").getByRole("link", { name: /Resume/ });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("href", cv);
    await expect(link).toHaveAttribute("download", "Mehmet-Keles-CV.pdf");
  });
}
