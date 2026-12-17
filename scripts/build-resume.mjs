#!/usr/bin/env node
// Builds the CV from resume/cv.content.mjs:
//   resume/Mehmet-Keles-CV.pdf   A4 PDF rendered by Playwright's Chromium
//                                (embedded Geist font, tagged, selectable
//                                text, clickable links)
//   public/Mehmet-Keles-CV.pdf   the same file, served by the website
//   resume/Mehmet-Keles-CV.tex   editable LaTeX version of the same content
//                                (XeLaTeX or LuaLaTeX, fonts in resume/fonts)
//
// Usage: npm run resume            (then npm run check:resume)

import { copyFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "@playwright/test";
import { cv } from "../resume/cv.content.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const resumeDir = join(root, "resume");
const buildDir = join(resumeDir, ".build");
const pdfPath = join(resumeDir, "Mehmet-Keles-CV.pdf");
const publicPdf = join(root, "public", "Mehmet-Keles-CV.pdf");
const texPath = join(resumeDir, "Mehmet-Keles-CV.tex");

// Page geometry shared by both renderings.
const page = { top: "10.5mm", bottom: "9mm", left: "15mm", right: "15mm" };
const colors = { ink: "16171A", muted: "4A4B50", faint: "8C8D92", accent: "2347E8", rule: "CFD0D4" };

/* ------------------------------------------------------------------ HTML */

const escHtml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const inlineHtml = (s) => escHtml(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
const link = (l, cls = "") =>
  l.href ? `<a href="${escHtml(l.href)}"${cls ? ` class="${cls}"` : ""}>${escHtml(l.text)}</a>` : `<span>${escHtml(l.text)}</span>`;
const bulletsHtml = (items) => `<ul>${items.map((b) => `<li>${inlineHtml(b)}</li>`).join("")}</ul>`;

function entryHtml(e) {
  return `<div class="entry">
  <p class="head"><strong>${escHtml(e.role ?? e.title)}</strong><span class="sep"> | </span>${escHtml(e.organization)}<span class="sep">, </span><span class="loc">${escHtml(e.location)}</span><span class="sep"> | </span><span class="date">${escHtml(e.dates)}</span></p>
  ${bulletsHtml(e.bullets)}
</div>`;
}

function projectHtml(p) {
  return `<div class="entry">
  <p class="head"><span class="when links">${p.links
    .map((l) => link(l))
    .join('<span class="dot"> · </span>')}</span><strong>${escHtml(p.name)}</strong><span class="sep"> | </span><span class="loc">${escHtml(p.kind)}</span></p>
  ${bulletsHtml(p.bullets)}
</div>`;
}

function html() {
  const font = (file, weight, style = "normal") =>
    `@font-face{font-family:"Geist CV";src:url("${pathToFileURL(join(resumeDir, "fonts", file)).href}") format("truetype");font-weight:${weight};font-style:${style}}`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${escHtml(cv.pdfTitle)}</title>
<style>
${font("Geist-Regular.ttf", 400)}
${font("Geist-Medium.ttf", 500)}
${font("Geist-SemiBold.ttf", 600)}
${font("Geist-Italic.ttf", 400, "italic")}
@page { size: A4; margin: ${page.top} ${page.right} ${page.bottom} ${page.left}; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html { font-family: "Geist CV", sans-serif; font-size: 9.4pt; line-height: 1.3; color: #${colors.ink};
  -webkit-print-color-adjust: exact; print-color-adjust: exact; font-kerning: normal; }
a { color: inherit; text-decoration: none; }
strong { font-weight: 600; }
header h1 { font-size: 20pt; line-height: 1.1; font-weight: 600; letter-spacing: -0.02em; }
header .title { margin-top: 2.5pt; font-size: 10.6pt; font-weight: 500; color: #${colors.muted}; }
header .contact { font-size: 8.7pt; color: #${colors.muted}; }
header .title + .contact { margin-top: 4pt; }
header .contact + .contact { margin-top: 0.5pt; }
header .contact .bar { color: #${colors.faint}; }
section { margin-top: 8pt; }
h2 { font-size: 10.2pt; font-weight: 600; color: #${colors.accent};
  padding-bottom: 1.5pt; border-bottom: 0.6pt solid #${colors.rule}; margin-bottom: 4pt; }
.summary { color: #${colors.ink}; }
.skills p + p { margin-top: 1pt; }
.skills .label { font-weight: 600; }
.entry + .entry { margin-top: 5.5pt; }
.head .when { float: right; margin-left: 10pt; font-size: 8.9pt; color: #${colors.muted}; font-variant-numeric: tabular-nums; }
.head .sep { color: #${colors.faint}; }
.head .loc, .head .date { color: #${colors.muted}; }
.head .date { font-variant-numeric: tabular-nums; }
.links a { color: #${colors.accent}; }
.links .dot { color: #${colors.faint}; }
ul { margin-top: 1.2pt; padding-left: 11pt; }
li { margin-top: 0.9pt; padding-left: 1pt; }
li::marker { color: #${colors.faint}; }
</style>
</head>
<body>
<header>
  <h1>${escHtml(cv.name)}</h1>
  <p class="title">${escHtml(cv.title)}</p>
  ${cv.contact.map((line) => `<p class="contact">${line.map((c) => link(c)).join('<span class="bar"> | </span>')}</p>`).join("\n  ")}
</header>
<section><h2>Summary</h2><p class="summary">${inlineHtml(cv.summary)}</p></section>
<section class="skills"><h2>Technical Skills</h2>${cv.skills
    .map((s) => `<p><strong class="label">${escHtml(s.label)}:</strong> ${escHtml(s.items.join(", "))}</p>`)
    .join("")}</section>
<section><h2>Professional Experience</h2>${cv.experience.map(entryHtml).join("")}</section>
<section><h2>Selected Projects</h2>${cv.projects.map(projectHtml).join("")}</section>
<section><h2>Education</h2>${cv.education.map(entryHtml).join("")}</section>
</body>
</html>
`;
}

/* ----------------------------------------------------------------- LaTeX */

const escTex = (s) =>
  s
    .replace(/\\/g, "\\textbackslash{}")
    .replace(/([&%$#_{}])/g, "\\$1")
    .replace(/~/g, "\\textasciitilde{}")
    .replace(/\^/g, "\\textasciicircum{}");
const inlineTex = (s) => escTex(s).replace(/\*\*(.+?)\*\*/g, "\\textbf{$1}");
const linkTex = (l, color) => {
  const text = color ? `\\textcolor{${color}}{${escTex(l.text)}}` : escTex(l.text);
  return l.href ? `\\href{${l.href}}{${text}}` : text;
};
const itemsTex = (bullets) =>
  ["\\begin{itemize}", ...bullets.map((b) => `  \\item ${inlineTex(b)}`), "\\end{itemize}"].join("\n");

function entryTex(e) {
  return [
    `\\cvhead{\\textbf{${escTex(e.role ?? e.title)}}\\sep{ | }${escTex(e.organization)}\\sep{, }\\textcolor{muted}{${escTex(e.location)}}\\sep{ | }\\textcolor{muted}{${escTex(e.dates)}}}`,
    itemsTex(e.bullets),
  ].join("\n");
}

function projectTex(p) {
  const links = p.links.map((l) => linkTex(l, "accent")).join("\\sep{ · }");
  return [`\\cventry{\\textbf{${escTex(p.name)}}\\sep{ | }\\textcolor{muted}{${escTex(p.kind)}}}{${links}}`, itemsTex(p.bullets)].join(
    "\n",
  );
}

function tex() {
  return `% ${cv.name} — CV
% Generated by scripts/build-resume.mjs from resume/cv.content.mjs.
% Edit either this file directly, or the content file and re-run
% \`npm run resume\` (which overwrites this file).
%
% Compile from the resume/ folder with XeLaTeX or LuaLaTeX:
%   xelatex Mehmet-Keles-CV.tex
% The Geist fonts (SIL Open Font License) are in resume/fonts/.

\\documentclass[10pt]{article}
\\usepackage[a4paper,top=${page.top},bottom=${page.bottom},left=${page.left},right=${page.right}]{geometry}
\\usepackage{fontspec}
\\setmainfont{Geist}[
  Path = fonts/,
  Extension = .ttf,
  UprightFont = *-Regular,
  BoldFont = *-SemiBold,
  ItalicFont = *-Italic,
]
\\usepackage{xcolor}
\\definecolor{ink}{HTML}{${colors.ink}}
\\definecolor{muted}{HTML}{${colors.muted}}
\\definecolor{faint}{HTML}{${colors.faint}}
\\definecolor{accent}{HTML}{${colors.accent}}
\\definecolor{rulecolor}{HTML}{${colors.rule}}
\\usepackage{enumitem}
\\setlist[itemize]{leftmargin=11pt, labelsep=5pt, itemsep=1.1pt, parsep=0pt, topsep=1.6pt, label={\\textcolor{faint}{\\textbullet}}}
\\usepackage[hidelinks, pdftitle={${cv.pdfTitle}}, pdfauthor={${cv.name}}, pdfsubject={Curriculum vitae}, pdfcreator={}, pdfproducer={}]{hyperref}

\\pagestyle{empty}
\\setlength{\\parindent}{0pt}
\\setlength{\\parskip}{0pt}
\\raggedright

\\newcommand{\\sep}[1]{\\textcolor{faint}{#1}}
\\newcommand{\\cvsection}[1]{%
  \\par\\vspace{8pt}%
  {\\fontsize{10.2pt}{12.2pt}\\selectfont\\bfseries\\textcolor{accent}{#1}}\\par
  \\vspace{2pt}{\\color{rulecolor}\\hrule height 0.6pt}\\vspace{4pt}}
\\newcommand{\\cventry}[2]{%
  \\par\\vspace{4pt}%
  \\begin{minipage}[t]{\\linewidth}#1\\hfill{\\fontsize{9pt}{12pt}\\selectfont\\textcolor{muted}{#2}}\\end{minipage}\\par}
\\newcommand{\\cvhead}[1]{\\par\\vspace{4pt}#1\\par}
\\newcommand{\\skill}[2]{\\par\\textbf{#1:} #2\\par}

\\begin{document}
\\color{ink}
\\fontsize{9.4pt}{12.2pt}\\selectfont

{\\fontsize{20pt}{23pt}\\selectfont\\bfseries ${escTex(cv.name)}}\\par
\\vspace{2pt}
{\\fontsize{10.6pt}{13pt}\\selectfont\\textcolor{muted}{${escTex(cv.title)}}}\\par
\\vspace{4pt}
{\\fontsize{8.7pt}{11.2pt}\\selectfont\\textcolor{muted}{${cv.contact.map((line) => line.map((c) => linkTex(c)).join("\\sep{ | }")).join("\\\\\n")}}}\\par

\\cvsection{Summary}
${inlineTex(cv.summary)}

\\cvsection{Technical Skills}
${cv.skills.map((s) => `\\skill{${escTex(s.label)}}{${escTex(s.items.join(", "))}}`).join("\n")}

\\cvsection{Professional Experience}
${cv.experience.map(entryTex).join("\n\n")}

\\cvsection{Selected Projects}
${cv.projects.map(projectTex).join("\n\n")}

\\cvsection{Education}
${cv.education.map(entryTex).join("\n\n")}

\\end{document}
`;
}

/* ------------------------------------------------------------------ main */

mkdirSync(buildDir, { recursive: true });
const htmlPath = join(buildDir, "cv.html");
writeFileSync(htmlPath, html());
writeFileSync(texPath, tex());

const browser = await chromium.launch();
try {
  const tab = await browser.newPage();
  await tab.goto(pathToFileURL(htmlPath).href, { waitUntil: "load" });
  await tab.evaluate(() => document.fonts.ready);
  const fontsOk = await tab.evaluate(() => [...document.fonts].every((f) => f.status === "loaded" || f.status === "unloaded"));
  if (!fontsOk) throw new Error("A CV font failed to load.");
  await tab.pdf({ path: pdfPath, format: "A4", printBackground: true, preferCSSPageSize: true, tagged: true });
} finally {
  await browser.close();
}
copyFileSync(pdfPath, publicPdf);

console.log(`Wrote ${pdfPath}\n      ${publicPdf}\n      ${texPath}`);
