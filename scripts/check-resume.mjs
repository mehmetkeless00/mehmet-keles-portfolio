#!/usr/bin/env node
// Validates the CV PDF the website serves and writes resume/ats-preview.txt,
// the text an applicant tracking system would extract. The PDF is supplied by
// the owner (compiled from their own LaTeX source); this script does not
// generate it. macOS only: it reads the PDF with Apple's PDFKit through
// scripts/pdfkit-inspect.js.
//
// Usage: npm run check:resume [-- --render qa/cv.png]

import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const pdf = join(root, "resume", "Mehmet-Keles-CV.pdf");
const publicPdf = join(root, "public", "Mehmet-Keles-CV.pdf");
const productionUrl = "https://mehmet-keles-portfolio.vercel.app";
const renderAt = process.argv.indexOf("--render");
const pngOut = renderAt > -1 ? resolve(process.argv[renderAt + 1]) : null;

// The website must serve exactly the reviewed file.
const identical = readFileSync(pdf).equals(readFileSync(publicPdf));
if (process.platform !== "darwin") {
  console.log("SKIP  PDF inspection needs macOS (Apple PDFKit); only the public copy was compared.");
  if (!identical) {
    console.log("FAIL  public/Mehmet-Keles-CV.pdf differs from resume/Mehmet-Keles-CV.pdf.");
    process.exit(1);
  }
  process.exit(0);
}

const raw = execFileSync(
  "osascript",
  ["-l", "JavaScript", join(root, "scripts", "pdfkit-inspect.js"), pdf, ...(pngOut ? [pngOut] : [])],
  { encoding: "utf8", maxBuffer: 10 * 1024 * 1024 },
);
const info = JSON.parse(raw);
const text = info.pages.map((p) => p.text).join("\n\f\n");
const flat = text.replace(/\s+/g, " ");
// Accent-insensitive comparison, for place names the CV may spell in ASCII (Lodz).
const fold = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").replace(/ł/g, "l").replace(/Ł/g, "L").toLowerCase();

const failures = [];
const check = (ok, message) => {
  console.log(`${ok ? "PASS" : "FAIL"}  ${message}`);
  if (!ok) failures.push(message);
};

// Page count and size.
check(info.pageCount === 1, `exactly one page (found ${info.pageCount})`);
const { width, height } = info.pages[0];
check(Math.abs(width - 595.28) < 1 && Math.abs(height - 841.89) < 1, `A4 page (${width.toFixed(1)} × ${height.toFixed(1)} pt)`);

// Characters survive extraction.
for (const word of ["Mehmet Keleş", "Türkiye", "Üsküdar University"]) {
  check(flat.includes(word), `text contains "${word}"`);
}
// Icon fonts (FontAwesome and similar) extract as private-use characters.
const privateUse = [...flat].filter((ch) => /\p{Co}/u.test(ch));
check(privateUse.length === 0, `no icon-font characters in the extracted text${privateUse.length ? ` (found ${privateUse.length})` : ""}`);

// Standard section headings, in reading order.
const sections = ["Summary", "Projects", "Experience", "Education", "Skills"];
const positions = sections.map((s) => flat.search(new RegExp(`\\b${s}\\b`)));
check(positions.every((p) => p >= 0), `every section heading is extracted (${sections.join(", ")})`);
check(positions.every((p, i) => i === 0 || p > positions[i - 1]), "sections are extracted in reading order");

// Facts the CV repeats must match the website content (src/content).
const profile = await import("../src/content/profile.ts");
const { person } = await import("../src/content/site.ts");
const { projects } = await import("../src/content/projects.ts");

const mismatches = [];
const expPositions = [];
for (const e of profile.experience) {
  const at = flat.indexOf(e.organization);
  expPositions.push(at);
  if (at < 0) {
    mismatches.push(`experience ${e.organization} missing`);
    continue;
  }
  const entry = flat.slice(at, at + 300);
  const baseRole = e.role.replace(/\s*\(.*\)$/, "");
  if (!entry.includes(baseRole)) mismatches.push(`${e.organization} role "${baseRole}"`);
  if (!fold(entry).includes(fold(e.location))) mismatches.push(`${e.organization} location "${e.location}"`);
  if (!entry.includes(`${e.start} – ${e.end}`)) mismatches.push(`${e.organization} dates "${e.start} – ${e.end}"`);
}
check(expPositions.every((d, i) => d >= 0 && (i === 0 || d > expPositions[i - 1])), "experience is listed newest first");
const educationStart = flat.search(/\bEducation\b/);
for (const e of profile.education) {
  const at = flat.indexOf(e.institution, educationStart);
  if (at < 0) {
    mismatches.push(`education ${e.institution} missing`);
    continue;
  }
  const entry = flat.slice(at, at + 300);
  if (!fold(entry).includes(fold(e.location))) mismatches.push(`${e.institution} location "${e.location}"`);
  for (const year of `${e.start} ${e.end ?? ""}`.match(/\d{4}/g) ?? []) {
    if (!entry.includes(year)) mismatches.push(`${e.institution} year ${year}`);
  }
}
if (!flat.includes(profile.thesis.title)) mismatches.push("thesis title");
check(mismatches.length === 0, `CV matches the website's experience, education and thesis${mismatches.length ? `: ${mismatches.join("; ")}` : ""}`);

// Links: contact links, the portfolio and every listed repository are clickable.
const annotated = new Set(info.pages.flatMap((p) => p.links).map((u) => u.replace(/\/$/, "")));
const listedRepos = projects
  .map((p) => p.links.source)
  .filter((href) => href && flat.includes(href.replace(/^https:\/\//, "")));
const required = [`mailto:${person.email}`, person.github, person.linkedin, productionUrl, ...listedRepos];
const unlinked = required.filter((h) => !annotated.has(h.replace(/\/$/, "")));
check(unlinked.length === 0, `contact, portfolio and listed repository links are clickable${unlinked.length ? `; missing: ${unlinked.join(", ")}` : ""}`);
const insecure = [...annotated].filter((u) => !/^(https:|mailto:)/.test(u));
check(insecure.length === 0, `every link uses https or mailto${insecure.length ? `: ${insecure.join(", ")}` : ""}`);

// Privacy: no phone numbers, street addresses or excluded personal details.
check(!/\+\d[\d\s().-]{7,}\d/.test(flat) && !/\b\d{3}[\s.-]\d{3}[\s.-]\d{2}[\s.-]?\d{2}\b/.test(flat), "no phone number");
check(!/\b(street|str\.|cadde|sokak|mahalle|apt\.?|rua|ulica|postcode|zip)\b/i.test(flat), "no street address");
const personal = flat.match(/\b(born|birth|date of birth|nationality|marital|ielts|visa|master's|msc|m\.sc)\b/gi) ?? [];
check(personal.length === 0, `no personal details the owner excluded from the website${personal.length ? `: ${[...new Set(personal)].join(", ")}` : ""}`);

// Wording rules shared with the website.
const banned = ["passionate", "highly motivated", "cutting-edge", "cutting edge", "rockstar", "ninja", "enthusiast",
  "highly scalable", "production-grade", "enterprise-ready", "state-of-the-art", "world-class", "seamless", "guarantee"];
const hits = banned.filter((b) => flat.toLowerCase().includes(b));
check(hits.length === 0, `no banned phrases${hits.length ? `: ${hits.join(", ")}` : ""}`);
if (flat.includes("FitFlow")) {
  const after = flat.slice(flat.indexOf("FitFlow"));
  const end = after.search(/\b(Experience|Education|Skills)\b/);
  check(!/\bAI\b|\bLLM\b|GPT|Gemini|OpenAI/.test(after.slice(0, end < 0 ? undefined : end)), "FitFlow is not described with AI or LLM wording");
}
if (/\b550\b/.test(flat)) check(/100-pair/.test(flat), "550 pairs stated together with the separate 100-pair Gemini sample");

// Metadata: nothing personal beyond what the page itself shows.
const unexpected = Object.entries(info.meta).filter(([k, v]) => /author|keywords|subject/i.test(k) && String(v).trim());
check(unexpected.length === 0, `no author, subject or keyword metadata${unexpected.length ? `: ${unexpected.map(([k]) => k).join(", ")}` : ""}`);
console.log(`INFO  metadata: ${JSON.stringify(info.meta)}`);
console.log(`INFO  links: ${[...annotated].join(" ")}`);

// The website serves the same file.
check(identical, "public/Mehmet-Keles-CV.pdf is identical to resume/Mehmet-Keles-CV.pdf");

writeFileSync(
  join(root, "resume", "ats-preview.txt"),
  `# Text extracted from Mehmet-Keles-CV.pdf with Apple PDFKit by scripts/check-resume.mjs.\n# This approximates what an applicant tracking system reads. Regenerate with npm run check:resume.\n\n${text.trim()}\n`,
);
console.log(`INFO  wrote resume/ats-preview.txt (${flat.split(" ").length} words)${pngOut ? `, rendered ${pngOut}` : ""}`);

if (failures.length) {
  console.log(`\n${failures.length} check(s) failed.`);
  process.exit(1);
}
console.log("\nCV checks passed.");
