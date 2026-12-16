import type { Page } from "@playwright/test";

export const pages = [
  { name: "home", path: "/" },
  { name: "private-llm-platform", path: "/projects/private-llm-platform" },
  { name: "applypilot-ai", path: "/projects/applypilot-ai" },
  { name: "fitflow", path: "/projects/fitflow" },
] as const;

export const themes = ["light", "dark"] as const;

/** Collects console errors, page errors and React hydration warnings. */
export function watchConsole(page: Page) {
  const problems: string[] = [];
  page.on("console", (msg) => {
    const text = msg.text();
    if (msg.type() === "error" || /hydrat/i.test(text)) problems.push(`[${msg.type()}] ${text}`);
  });
  page.on("pageerror", (err) => problems.push(`[pageerror] ${err.message}`));
  return problems;
}

/** Sets the stored theme before any page script runs. */
export async function useTheme(page: Page, theme: "light" | "dark") {
  await page.addInitScript((t) => {
    try {
      localStorage.setItem("theme", t);
    } catch {}
  }, theme);
}
