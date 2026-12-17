#!/usr/bin/env node
// Validates the generated CV and writes resume/ats-preview.txt, the text an
// applicant tracking system would extract. macOS only: it reads the PDF with
// Apple's PDFKit through scripts/pdfkit-inspect.js.
//
// Usage: npm run check:resume [-- --render qa/cv.png]

import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { cv } from "../resume/cv.content.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const pdf = join(root, "resume", "Mehmet-Keles-CV.pdf");
const publicPdf = join(root, "public", "Mehmet-Keles-CV.pdf");
const renderAt = process.argv.indexOf("--render");
const pngOut = renderAt > -1 ? resolve(process.argv[renderAt + 1]) : null;

// The website must serve exactly the generated file.
const identical = readFileSync(pdf).equals(readFileSync(publicPdf));
if (process.platform !== "darwin") {
  console.log("SKIP  PDF inspection needs macOS (Apple PDFKit); only the public copy was compared.");
  if (!identical) {
    console.log("FAIL  public/Mehmet-Keles-CV.pdf differs from resume/Mehmet-Keles-CV.pdf; run npm run resume.");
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
for (const word of ["Mehmet Keleş", "Türkiye", "Üsküdar University", "Łódź, Poland"]) {
  check(flat.includes(word), `text contains "${word}"`);
}

// Sections in the intended order.
const sections = ["Summary", "Technical Skills", "Professional Experience", "Selected Projects", "Education"];
const positions = sections.map((s) => flat.toUpperCase().indexOf(s.toUpperCase()));
check(positions.every((p) => p >= 0), "every section heading is extracted");
check(positions.every((p, i) => i === 0 || p > positions[i - 1]), "sections are extracted in reading order");

// Every bullet is extracted in full and in order (catches clipped text).
const norm = (s) => s.replace(/\*\*/g, "").replace(/\s+/g, " ").trim();
const expected = [
  cv.summary,
  ...cv.experience.flatMap((e) => e.bullets),
  ...cv.projects.flatMap((p) => p.bullets),
  ...cv.education.flatMap((e) => e.bullets),
].map(norm);
let cursor = 0;
let inOrder = true;
const missing = [];
for (const sentence of expected) {
  const at = flat.indexOf(sentence, cursor);
  if (at < 0) {
    if (flat.includes(sentence)) inOrder = false;
    else missing.push(sentence.slice(0, 70));
  } else cursor = at + sentence.length;
}
check(missing.length === 0, `every summary and bullet sentence is extracted intact${missing.length ? `; missing: ${missing.join(" | ")}` : ""}`);
check(inOrder, "bullets are extracted in document order");

// Reverse-chronological experience.
const dates = cv.experience.map((e) => flat.indexOf(e.dates));
check(dates.every((d, i) => d >= 0 && (i === 0 || d > dates[i - 1])), "experience dates appear newest first");

// Links: every href in the content is a clickable annotation.
const hrefs = [
  ...cv.contact.flat().filter((c) => c.href).map((c) => c.href),
  ...cv.projects.flatMap((p) => p.links.map((l) => l.href)),
];
const annotated = new Set(info.pages.flatMap((p) => p.links).map((u) => u.replace(/\/$/, "")));
const unlinked = hrefs.filter((h) => !annotated.has(h.replace(/\/$/, "")));
check(unlinked.length === 0, `all ${hrefs.length} links are clickable${unlinked.length ? `; missing: ${unlinked.join(", ")}` : ""}`);

// Privacy: no phone numbers, street addresses, birth dates or photos.
check(!/\+\d[\d\s().-]{7,}\d/.test(flat) && !/\b\d{3}[\s.-]\d{3}[\s.-]\d{2}[\s.-]?\d{2}\b/.test(flat), "no phone number");
check(!/\b(street|str\.|cadde|sokak|mahalle|apt\.?|rua|ulica|postcode|zip)\b/i.test(flat), "no street address");
check(!/\b(born|birth|date of birth|nationality|marital|ielts|visa|master's|msc|m\.sc)\b/i.test(flat), "no personal details the brief excludes");

// Wording rules shared with the website.
const banned = ["passionate", "highly motivated", "cutting-edge", "cutting edge", "rockstar", "ninja", "enthusiast",
  "highly scalable", "production-grade", "enterprise-ready", "state-of-the-art", "world-class", "seamless", "guarantee"];
const hits = banned.filter((b) => flat.toLowerCase().includes(b));
check(hits.length === 0, `no banned phrases${hits.length ? `: ${hits.join(", ")}` : ""}`);
const fitflow = flat.slice(flat.indexOf("FitFlow"), flat.toUpperCase().lastIndexOf("EDUCATION"));
check(!/\bAI\b|\bLLM\b|GPT|Gemini|OpenAI/.test(fitflow), "FitFlow is not described with AI or LLM wording");
const evalSentence = cv.projects.flatMap((p) => p.bullets).find((b) => b.includes("550"));
check(Boolean(evalSentence && /100-pair sample/.test(evalSentence)), "550 pairs stated together with the separate 100-pair Gemini sample");

// Consistency with the website content (the TypeScript source of truth).
const profile = await import("../src/content/profile.ts");
const { person } = await import("../src/content/site.ts");
const { projects } = await import("../src/content/projects.ts");
const mismatches = [];
for (const e of profile.experience) {
  const c = cv.experience.find((x) => x.organization === e.organization);
  if (!c) mismatches.push(`experience ${e.organization} missing`);
  else {
    if (c.role !== e.role) mismatches.push(`${e.organization} role "${c.role}" ≠ "${e.role}"`);
    if (c.location !== e.location) mismatches.push(`${e.organization} location`);
    if (c.dates !== `${e.start} – ${e.end}`) mismatches.push(`${e.organization} dates "${c.dates}"`);
  }
}
for (const e of profile.education) {
  const c = cv.education.find((x) => x.organization === e.institution);
  const dates = e.end ? `${e.start} – ${e.end}` : e.start;
  if (!c) mismatches.push(`education ${e.institution} missing`);
  else if (c.location !== e.location || c.dates !== dates) mismatches.push(`${e.institution} location or dates`);
}
if (!cv.education.some((e) => e.bullets.some((b) => b.includes(profile.thesis.title)))) mismatches.push("thesis title");
const contactHrefs = cv.contact.flat().map((c) => c.href);
for (const href of [`mailto:${person.email}`, person.github, person.linkedin]) {
  if (!contactHrefs.includes(href)) mismatches.push(`contact ${href}`);
}
for (const p of projects) {
  const c = cv.projects.find((x) => x.name === p.name);
  if (!c) mismatches.push(`project ${p.name} missing`);
  else if (p.links.source && !c.links.some((l) => l.href === p.links.source)) mismatches.push(`${p.name} GitHub link`);
}
check(mismatches.length === 0, `CV matches the website's experience, education, contact and projects${mismatches.length ? `: ${mismatches.join("; ")}` : ""}`);

// Metadata: only the title is set on purpose.
const title = info.meta.Title ?? info.meta.PDFDocumentTitleAttribute ?? info.meta.kCGPDFContextTitle;
check(title === cv.pdfTitle, `PDF title is "${cv.pdfTitle}" (found ${JSON.stringify(title)})`);
const unexpected = Object.keys(info.meta).filter((k) => /author|keywords|subject/i.test(k));
check(unexpected.length === 0, `no author, subject or keyword metadata${unexpected.length ? `: ${unexpected.join(", ")}` : ""}`);
console.log(`INFO  metadata: ${JSON.stringify(info.meta)}`);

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
