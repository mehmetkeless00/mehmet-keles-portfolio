#!/usr/bin/env node
// Verifies WCAG contrast for the text/background pairs used in the design.
// Reads the color tokens from src/app/globals.css so the check stays in
// sync with the real values. Exits with 1 if any pair fails.

import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");

function block(selector) {
  const start = css.indexOf(selector + " {");
  const body = css.slice(start, css.indexOf("}", start));
  const tokens = {};
  for (const m of body.matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{6})/g)) tokens[m[1]] = m[2];
  return tokens;
}

const themes = { light: block(":root"), dark: block(':root[data-theme="dark"]') };

function lum(hex) {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const l = c.map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2];
}
function ratio(a, b) {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

// [foreground, background, minimum ratio]
const pairs = [
  ["fg", "bg", 4.5],
  ["fg-2", "bg", 4.5],
  ["muted", "bg", 4.5],
  ["muted", "bg-raised", 4.5],
  ["muted", "surface", 4.5],
  ["fg-2", "surface", 4.5],
  ["accent", "bg", 4.5],
  ["accent", "bg-raised", 4.5],
  ["accent", "accent-soft", 4.5],
  ["accent", "surface", 4.5],
  ["accent-fg", "accent", 4.5],
  ["live", "bg", 4.5],
  ["progress", "bg", 4.5],
  ["fg", "accent-soft", 4.5],
  ["line-strong", "bg", 1.3],
];

let failed = false;
for (const [name, t] of Object.entries(themes)) {
  for (const [f, b, min] of pairs) {
    const r = ratio(t[f], t[b]);
    const ok = r >= min;
    if (!ok) failed = true;
    console.log(`${ok ? "PASS" : "FAIL"}  ${name.padEnd(5)} ${f.padEnd(11)} on ${b.padEnd(11)} ${r.toFixed(2)} (min ${min})`);
  }
}
process.exit(failed ? 1 : 0);
