# Content audit

Where each factual claim on the site comes from. Paths are relative to the
public GitHub repositories:

- `private-llm-platform` — github.com/mehmetkeless00/private-llm-platform
- `applypilot-ai` — github.com/mehmetkeless00/applypilot-ai
- `fitai-ai-fitness-planner` (shown as **FitFlow**) — github.com/mehmetkeless00/fitai-ai-fitness-planner
- `-Blackjack-Game-` — github.com/mehmetkeless00/-Blackjack-Game-

The repositories were read at the state they were in when this site was built
(December 2026). Nothing in them was executed; numbers come from committed
READMEs, result files and source code. Personal facts (experience, education,
contact details) come from the owner's brief. This file is not served by the
website: it lives in the repository root, outside `public/`.

Content files on the site: `src/content/site.ts`, `src/content/profile.ts`,
`src/content/projects.ts`.

---

## 1. Personal information (owner's brief)

| Claim on the site | Source |
| --- | --- |
| Mehmet Keleş, Computer Engineer · Backend & AI | Brief |
| Headline and supporting sentence (Portugal and Poland) | Brief, verbatim |
| Email, GitHub and LinkedIn URLs | Brief |
| RE/MAX Wise, Lisbon, Software Engineering Intern (Erasmus+), Jul–Sep 2025; Next.js, Node.js, Supabase, PostgreSQL, OpenAI API workflows | Brief |
| Erametric IT Services, Istanbul, Backend Software Engineering Intern, Jun–Oct 2023; C#/.NET REST APIs and MSSQL | Brief |
| Üsküdar University, Working Student (Web), Nov 2021–Apr 2022; C#, HTML, CSS | Brief |
| B.Sc. Computer Engineering, Üsküdar University, 2021–2025, taught in English | Brief |
| Erasmus+ exchange, Lodz University of Technology, Spring 2024 | Brief |
| Bachelor's thesis, June 2025, team of three, Kubernetes / Argo CD / Prometheus / Grafana / Fluent Bit / Elasticsearch / Kibana | Brief (described at concept level only; no individual contribution, results or metrics are claimed) |

Responsibilities, results or outcomes beyond the brief were not added.

**Deliberately left out:** phone number, home address, availability or work
permit status, visa matters, language test scores, finances, future education
plans and unfinished degrees. No public CV exists, so the CV button is hidden
(`resume.enabled = false`).

---

## 2. Private LLM Platform

### Headline numbers (homepage and case study)

| Claim | Value | Source | Context |
| --- | --- | --- | --- |
| Correct RAG answers | 87.5% (42/48) → 93.8% (45/48) | `03-rag-service/README.md`; `03-rag-service/data/eval/manual_review.json` | Dense k=4 vs hybrid BM25+dense with region filter, k=4. Same model (Llama 3.2 3B) and prompt. Graded by **manual review**; 48 answerable questions out of 54 (6 unanswerable). |
| k=8 variant | 95.8%, 46% higher latency | `03-rag-service/README.md` | Mentioned as a footnote only. |
| hit@5 | 0.90 → 1.00 | `03-rag-service/README.md` | Retrieval: gold page in the top five. |
| LLM judge | 3B judge underestimated accuracy by 20–30 points | `03-rag-service/README.md` | Reason manual review is the reference. |
| Corpus | 27 documents, 1,290 chunks, four jurisdictions | `03-rag-service/README.md`, `03-rag-service/CORPUS.md` | Public tenancy and real-estate documents. |
| Hallucinated values | 45% → 24% → 1.4% | `04-fine-tuning/results/summary.csv` | Exact: 44.9% zero-shot, 23.7% 5-shot, 1.4% QLoRA, all on the same vLLM on a T4. 200 held-out listings, 7 fields. **Separate experiment from RAG.** |
| Micro F1 | 0.67 → 0.79 → 0.975 | `04-fine-tuning/results/summary.csv` | Exact: 0.667 / 0.792 / 0.975. |
| Training setup | Llama 3.2 3B, QLoRA r=16, 0.76% (24.3M) trainable, 94 min on a T4, 4.4 GB peak | `04-fine-tuning/README.md` | 3,000 train / 300 val / 200 test. |
| Labels | Rule-derived silver labels | `04-fine-tuning/README.md`, `04-fine-tuning/DATASET.md` | Some measured errors may be label noise; stated on the site. |
| Hardware | 8 GB MacBook; GPU work on free Kaggle T4s; GPU spend $0 | `README.md` (top, and cost table) | Emphasised on the site as resource efficiency. |
| TTFT | p50 at 4 users 15.7 s → 0.22 s, throughput 2.1× | `README.md` phase table; `01-ollama-api/README.md`; `01-ollama-api/results/load_test.csv` | Ollama parallel slots 1 → 4. |
| vLLM AWQ | 3.8× faster decode at 1 user, 535 tok/s at 64 users, within 0.5 pt of FP16 on GSM8K | `02-vllm-benchmark/README.md`; `02-vllm-benchmark/results/` | On a T4. |
| GitOps | Git commit → running in cluster 142 s | `05-platform/README.md` | `replicas: 2` pushed → 2 ready pods (60 s polling + jitter). |
| End-to-end check | 8/8, gateway 401/403/429/422, RAG through gateway | `05-platform/README.md`; `05-platform/results/e2e-*.txt` | |

### Architecture and decisions
LiteLLM gateway (virtual keys, RPM/TPM limits, budgets, spend in Postgres),
rag-service and ollama-api (FastAPI), Qdrant, Ollama on the host GPU, vLLM on a
GPU node with the LoRA adapter, k3d, Helm, Argo CD app-of-apps,
kube-prometheus-stack, GitHub Actions → GHCR. Sources: `README.md`,
`05-platform/README.md`, `05-platform/charts/`, `05-platform/argocd/`,
`05-platform/gateway/`, `03-rag-service/app/`. The trade-offs shown (in-memory
BM25 rebuilt on start; T4 lacks bf16; the gateway as an extra hop that would
need replicas) are the ones stated in those READMEs.

### Not quoted
- Test counts: `03-rag-service/README.md` says 66 tests; a static count gives
  54 declarations because of parametrisation. Neither number is shown.

---

## 3. ApplyPilot AI

| Claim | Value | Source | Context |
| --- | --- | --- | --- |
| Automated tests | 493 | `README.md` ("493 tests … run in CI on every push"), `.github/workflows/` | A static count finds ~494 `it`/`test` declarations, one of them an opt-in live test; consistent. |
| Evaluation set | 550 CV–job pairs (450 production snippets + 100 full-text), 30 synthetic CV personas | `eval/README.md`, `eval/data/` | |
| Labels | Generated by an LLM (Claude Opus 5.5), no human review | `eval/README.md` (`data/labels/` row and "Results"), `eval/LABELLING_GUIDE.md` | Stated in a callout and in limitations. The same model wrote the synthetic CVs (also stated). |
| Ranking agreement (Spearman ρ) | Heuristic 0.66 [0.48, 0.80], Gemini 0.78 [0.70, 0.85] | `eval/results/2026-12-04-baselines.md` ("Heuristic vs Gemini on the 100-pair sample") | **100-pair sample only** (free-tier quota). CV-level bootstrap 95% CIs. |
| Yes/no decision F1 | Heuristic 0.78, Gemini 0.77 | same file | Same 100 pairs. |
| Hard negatives | Both systems over-match neighbouring roles | same file (bucket "neighbour") | |
| Fabrication guard | Drops suggestions that add an unsupported year, metric or proper noun | `src/lib/ai/sanitize.ts` and its tests | |
| Heuristic | Deterministic weighted keyword / seniority score | `src/lib/jobs/match.ts` | |
| Stack | Next.js 16, React 19, TypeScript, Tailwind v4, Supabase (Auth, Postgres + RLS, Storage), Gemini 3.5 Flash-Lite, Zod, Stripe, Vitest | `package.json`, `README.md` | |
| Other features | Versioned resumes, append-only usage ledger, SSRF-safe URL import, EN/TR | `README.md`, `supabase/migrations/`, `src/` | |
| Live demo | https://applypilot-ai-tawny.vercel.app | Brief; returned HTTP 200 when checked | |

---

## 4. FitFlow (repository `fitai-ai-fitness-planner`)

The site calls the project **FitFlow** and describes it as rule-based. It is
never described as AI- or LLM-powered; `scripts/check-banned-phrases.mjs`
fails the check if it is.

| Claim | Source |
| --- | --- |
| Mifflin-St Jeor BMR | `packages/core/src/generateSmartPlan.js` (lines ~65–75) |
| Activity factors 1.2 / 1.375 / 1.55 / 1.725 / 1.9 by weekly sessions (≤2, 3, 4–5, 6, 7) | `getActivityFactor` in the same file |
| Goal adjustments +400 / −400 / +200 / −100 / maintenance | `adjustForGoal` in the same file |
| Check-in correction ±100–250 kcal, needs weigh-ins spanning ≥10 days | `recommendCalorieAdjustment`, `MIN_ADJUSTMENT`/`MAX_ADJUSTMENT` in the same file |
| Versioned local-first storage, optional Supabase sync (last write wins) | `packages/core/src/planStorage.js`, `progressStorage.js`, `storage/` |
| EN/TR with dictionary parity tests | `packages/core/src/translations.js` and tests |
| Turborepo: `apps/web` (Next.js 14, React 18, Tailwind 3, jsPDF), `packages/core`, `apps/mobile` (Expo SDK 54, in progress) | `package.json` files, `turbo.json` |
| Web demo | https://fitai-ai-fitness-planner.vercel.app (brief; HTTP 200 when checked) |
| Mobile app status: in progress | Brief and `apps/mobile` |

### Not quoted
- The number of tests (see discrepancies).

---

## 5. Thesis, RE/MAX and Blackjack

- **Thesis:** described only from the brief (topic, tools, team of three, June
  2025), at concept level. No grade, results or individual contribution claimed.
- **RE/MAX platform:** "contributed to" wording only, no logo, screenshots,
  code links or metrics, as instructed.
- **Blackjack:** one sentence; source link to the public repository (plain
  HTML/CSS/JavaScript, confirmed from the repository files).

---

## 6. Discrepancies found and how the site handles them

| # | Discrepancy | Handling |
| --- | --- | --- |
| 1 | FitFlow `README.md` says "77 unit tests"; the repository contains about 118 test declarations. | No test count is shown for FitFlow. The test scope is described in words. |
| 2 | FitFlow `README.md` refers to paths such as `utils/generateSmartPlan.js`; the code lives in `packages/core/src/`. | Site and this audit use the real paths. |
| 3 | FitFlow `README.md` points to `docs/screenshots`; the screenshots are in `apps/web/docs/screenshots`. | Images were taken from the real location. |
| 4 | ApplyPilot: the 550 pairs were scored by the heuristic, but Gemini only on a 100-pair sample. | All model comparisons on the site name the 100-pair sample. |
| 5 | ApplyPilot `eval/README.md` results table lists the heuristic's 100-pair row as "pending", while `eval/results/2026-12-04-baselines.md` contains it. | The dated results file is used as the source. |
| 6 | Private LLM hallucination baseline: Ollama zero-shot measured 46%, vLLM zero-shot 44.9%. | The site uses the vLLM figure (≈45%) because all three compared runs used the same vLLM setup. |
| 7 | ApplyPilot `README.md` uses "Production-grade", which is on the avoid-list. | Not used anywhere on the site. |
| 8 | The FitFlow repository name contains "ai". | The site uses the name FitFlow and says "rule-based, no LLM". |
| 9 | Private LLM `03-rag-service` README says 66 tests; static count 54 (parametrised). | No test count shown. |

---

## 7. Claims that could not be verified

- **LinkedIn profile:** the URL returned HTTP 200 to an automated request, but
  the body was a bot check ("Checking your browser"), so the profile content
  itself could not be confirmed.
- **Live demos:** both returned HTTP 200 on the homepage. Signing in and
  running an analysis or a plan in the demos was not tested.
- **Thesis details** beyond the brief (no thesis document was provided).
- **Personal facts** (dates, roles, degree) are taken from the brief and could
  not be checked against documents.

---

## 8. Screenshots: used and excluded

Every image was viewed before it was used. Images were cropped and converted
with `scripts/prepare-images.mjs`.

| Project | Used | Excluded and why |
| --- | --- | --- |
| ApplyPilot | `analysis.png` (top crop: score and summary; shows only `demo@example.com`), `ats-keywords.png` (employer names replaced by `[Company]`) | `dashboard.png` (real target company names), `new-analysis.png` and `cover-letter.png` (a real employer name and a personal application), `suggestions.png` (real CV text), `login.png` (no information value) |
| FitFlow | Plan overview (cover), workout tab, light-mode landing page — sample data only | `home-mobile.png` (not needed) |
| Private LLM | `03-rag.png`, `04-finetune.png`, `06-grafana.png` (terminal output and dashboard; no keys or tokens visible) | `02-argocd-tree.png`, `05-gateway.png` (checked, contain no secrets; not needed for the story) |

The ApplyPilot screenshots show a Turkish-language report; captions say so and
note that the app supports English and Turkish.

---

## 9. Wording rules

`npm run check:content` scans all content for the avoid-list (for example
"passionate developer", "cutting-edge", "highly scalable", "production-grade",
"enterprise-ready") and fails if FitFlow is described as AI-powered. The check
passes for the current content.
