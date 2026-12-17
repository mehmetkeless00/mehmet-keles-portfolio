#!/usr/bin/env node
// Captures full-page screenshots of every page at five widths in both
// themes, for visual review. Output goes to qa/screenshots (git-ignored),
// or to the folder in SHOTS_DIR.
//
// Usage: node scripts/screenshots.mjs [baseUrl] [filter]

import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";

const base = process.argv[2] ?? "http://localhost:3100";
const filter = process.argv[3];
const pages = [
  ["home", "/"],
  ["llm", "/projects/private-llm-platform"],
  ["applypilot", "/projects/applypilot-ai"],
  ["fitflow", "/projects/fitflow"],
  ["404", "/does-not-exist"],
];
const widths = [
  ["mobile", 375, 812],
  ["mobile390", 390, 844],
  ["tablet", 768, 1024],
  ["laptop", 1024, 768],
  ["desktop", 1440, 900],
];
const outDir = process.env.SHOTS_DIR ?? "qa/screenshots";
const themes = ["light", "dark"];

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
for (const [theme] of themes.map((t) => [t])) {
  for (const [wname, width, height] of widths) {
    const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, reducedMotion: "reduce" });
    await context.addInitScript((t) => localStorage.setItem("theme", t), theme);
    const page = await context.newPage();
    for (const [name, path] of pages) {
      const id = `${name}-${wname}-${theme}`;
      if (filter && !id.includes(filter)) continue;
      await page.goto(base + path, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      // Scroll through the page so lazy images load before the capture.
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 600) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 60));
        }
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(250);
      await page.screenshot({ path: `${outDir}/${id}-viewport.png` });
      await page.screenshot({ path: `${outDir}/${id}-full.png`, fullPage: true });
      console.log(id);
    }
    await context.close();
  }
}
await browser.close();
