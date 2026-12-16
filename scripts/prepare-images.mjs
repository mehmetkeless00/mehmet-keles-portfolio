#!/usr/bin/env node
// Crops, resizes and converts the reviewed project screenshots into
// optimized WebP files under public/images/projects/<slug>/.
//
// Usage: node scripts/prepare-images.mjs <path-to-reference-repos>
//
// Every source image listed here was reviewed by hand for private data
// (emails, CV content, company names, keys). Screenshots that were not
// safe are intentionally absent from this list (see CONTENT_AUDIT.md).

import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { join, dirname } from "node:path";

const refs = process.argv[2];
if (!refs) {
  console.error("Usage: node scripts/prepare-images.mjs <reference-repos-dir>");
  process.exit(1);
}

const out = join(process.cwd(), "public/images/projects");

/** @type {{src: string, dest: string, crop?: {left:number, top:number, width:number, height:number}, width: number}[]} */
const jobs = [
  // ApplyPilot AI — only screenshots without real CV text or employer names.
  {
    src: "applypilot-ai/docs/screenshots/analysis.png",
    dest: "applypilot-ai/analysis.webp",
    // Header + fit score card; the strengths/gaps lists below are cut.
    crop: { left: 0, top: 0, width: 2080, height: 1030 },
    width: 1600,
  },
  {
    src: "applypilot-ai/docs/screenshots/ats-keywords.png",
    dest: "applypilot-ai/ats-keywords.webp",
    width: 1400,
  },
  // FitFlow — sample profile data only.
  {
    // 16:9 cover: title, tabs and the nutrition cards.
    src: "fitai-ai-fitness-planner/apps/web/docs/screenshots/result-dark.png",
    dest: "fitflow/cover.webp",
    crop: { left: 0, top: 0, width: 2880, height: 1620 },
    width: 1600,
  },
  {
    src: "fitai-ai-fitness-planner/apps/web/docs/screenshots/result-workout.png",
    dest: "fitflow/result-workout.webp",
    width: 1600,
  },
  {
    src: "fitai-ai-fitness-planner/apps/web/docs/screenshots/home-light.png",
    dest: "fitflow/home-light.webp",
    width: 1600,
  },
  {
    src: "fitai-ai-fitness-planner/apps/web/docs/screenshots/home-mobile.png",
    dest: "fitflow/home-mobile.webp",
    width: 600,
  },
  // Private LLM Platform — terminal output and dashboards, no keys visible.
  {
    src: "private-llm-platform/docs/demo/02-argocd-tree.png",
    dest: "private-llm-platform/argocd-tree.webp",
    width: 1418,
  },
  {
    src: "private-llm-platform/docs/demo/03-rag.png",
    dest: "private-llm-platform/rag-answer.webp",
    width: 1264,
  },
  {
    src: "private-llm-platform/docs/demo/04-finetune.png",
    dest: "private-llm-platform/finetune-listing.webp",
    width: 1308,
  },
  {
    src: "private-llm-platform/docs/demo/05-gateway.png",
    dest: "private-llm-platform/gateway-checks.webp",
    width: 956,
  },
  {
    src: "private-llm-platform/docs/demo/06-grafana.png",
    dest: "private-llm-platform/grafana-load.webp",
    width: 1800,
  },
];

for (const job of jobs) {
  const destPath = join(out, job.dest);
  await mkdir(dirname(destPath), { recursive: true });
  let pipeline = sharp(join(refs, job.src));
  if (job.crop) pipeline = pipeline.extract(job.crop);
  const info = await pipeline
    .resize({ width: job.width, withoutEnlargement: true })
    .webp({ quality: 82, effort: 6 })
    .toFile(destPath);
  console.log(`${job.dest}\t${info.width}x${info.height}\t${Math.round(info.size / 1024)} KB`);
}
