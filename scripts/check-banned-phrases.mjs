#!/usr/bin/env node
// Scans all site content and components for phrases the portfolio must not
// use (clichés, inflated claims, and "AI" wording for the rule-based FitFlow
// engine). Exits with 1 on any match.

import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const banned = [
  "passionate",
  "cutting-edge",
  "cutting edge",
  "revolutionary",
  "rockstar",
  "ninja",
  "ai enthusiast",
  "highly scalable",
  "production-grade",
  "production grade",
  "enterprise-ready",
  "enterprise ready",
  "transforming ideas",
  "building the future",
  "state-of-the-art",
  "world-class",
  "seamless",
  // Overly absolute claims removed in the second revision.
  "no data leaves",
  "every number traceable",
  "same profile, same plan",
  "prevents every",
  "guarantees",
  // Removed from the portfolio on request.
  "blackjack",
];

// FitFlow must never be described as AI-driven.
const fitflowBanned = [/ai[- ]generated/i, /ai[- ]powered/i, /llm[- ]powered/i, /\bai\b/i];

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.(tsx?|mdx?)$/.test(name)) out.push(p);
  }
  return out;
}

let problems = 0;
for (const file of walk("src")) {
  const text = readFileSync(file, "utf8");
  const lower = text.toLowerCase();
  for (const phrase of banned) {
    if (lower.includes(phrase)) {
      console.log(`${file}: banned phrase "${phrase}"`);
      problems++;
    }
  }
}

// FitFlow block in projects.ts: from slug "fitflow" to the end of its object.
const projectsSrc = readFileSync("src/content/projects.ts", "utf8");
const start = projectsSrc.indexOf('slug: "fitflow"');
// URLs are removed first: the repository name itself contains "ai".
const fitflow = projectsSrc
  .slice(start, projectsSrc.indexOf("export function getProject"))
  .replace(/https?:\/\/\S+/g, "");
for (const re of fitflowBanned) {
  const m = fitflow.match(re);
  if (m) {
    console.log(`src/content/projects.ts (FitFlow): forbidden wording "${m[0]}"`);
    problems++;
  }
}

if (problems) {
  console.log(`\n${problems} problem(s) found.`);
  process.exit(1);
}
console.log("Content check passed: no banned phrases, FitFlow described as rule-based.");
