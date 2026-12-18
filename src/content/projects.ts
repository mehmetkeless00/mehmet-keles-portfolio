import type { Project } from "./types";

// Featured projects, in display order. Every number here is traced to a
// file in the project's public repository in CONTENT_AUDIT.md.

const img = (slug: string, file: string) => `/images/projects/${slug}/${file}`;

export const projects: Project[] = [
  {
    slug: "private-llm-platform",
    index: "01",
    name: "Private LLM Platform",
    category: "LLM infrastructure · RAG · Fine-tuning",
    description:
      "A self-hosted LLM platform combining model serving, hybrid retrieval, fine-tuning and Kubernetes-based deployment. Built and evaluated using an 8 GB MacBook and free GPU resources on Kaggle.",
    technologies: ["Python", "FastAPI", "Qdrant", "QLoRA", "Kubernetes"],
    highlights: [
      { value: "87.5% → 93.8%", label: "correct RAG answers after improving retrieval (48 questions, checked by hand)" },
      { value: "45% → 1.4%", label: "hallucinated values in a separate QLoRA extraction experiment (200 listings)" },
      { value: "$0", label: "GPU rental cost: free Kaggle T4s for benchmarks and training" },
    ],
    status: [{ label: "Source on GitHub", tone: "neutral" }],
    links: { source: "https://github.com/mehmetkeless00/private-llm-platform" },
    cover: {
      kind: "diagram",
      id: "llm-platform",
      label:
        "Self-hosted deployment architecture of the Private LLM Platform: teams call a LiteLLM gateway and a RAG service inside a Kubernetes cluster; open-weight models are served by Ollama, with vLLM as a GPU-node option.",
    },
    homeVisual: {
      kind: "diagram",
      id: "llm-overview",
      caption: "Simplified overview. The case study has the detailed architecture.",
    },
    seo: {
      title: "Private LLM Platform — case study",
      description:
        "Self-hosted LLM platform built on an 8 GB laptop with free Kaggle T4 GPUs: hybrid RAG with citations (87.5% → 93.8% correct), a separate QLoRA extraction experiment (45% → 1.4% hallucinated values), Kubernetes, Argo CD and a LiteLLM gateway.",
    },
    languages: ["Python", "Shell"],
    caseStudy: {
      overview: [
        "A personal project: a self-hosted LLM platform designed for organizations that cannot send their documents to external APIs. It covers serving open-weight models, answering questions over documents with citations, fine-tuning a small model on sector data (real estate), and deploying the services on Kubernetes with GitOps, monitoring and a gateway that gives each team its own key, rate limit and budget.",
        "It was built in five phases, each with a measured result kept as a raw file in the repository. The local cluster ran on an 8 GB MacBook. GPU benchmarks and training ran on free Kaggle T4s, an experimentation environment outside the deployment, so the GPU rental cost was $0.",
      ],
      facts: [
        { label: "Type", value: "Personal project" },
        { label: "Hardware", value: "8 GB MacBook · free Kaggle T4" },
        { label: "GPU rental cost", value: "$0" },
        { label: "Models", value: "Llama 3.2 3B · nomic-embed-text" },
      ],
      problem: [
        "Companies with sensitive documents often cannot use hosted LLM APIs. They need the same building blocks — chat, search over their own documents, task-specific models — on their own hardware, with access control and cost tracking.",
        "Small open models make that affordable, but they bring two concrete problems: a RAG answer is only as good as the chunk retrieval finds, and a 3B model asked for structured data tends to fill in fields the text never states.",
      ],
      built: [
        "ollama-api: a FastAPI service over Ollama with streaming, an OpenAI-compatible endpoint, API keys, Prometheus metrics and a load test.",
        "A vLLM benchmark on a T4 comparing FP16, AWQ and GPTQ for throughput, latency and GSM8K accuracy.",
        "rag-service: document upload, hybrid retrieval and cited answers over 27 public tenancy and real-estate documents from four jurisdictions, with a 54-question evaluation set.",
        "A QLoRA fine-tune of Llama 3.2 3B that turns rental listings into JSON, compared with zero-shot and few-shot baselines on 200 held-out listings.",
        "The platform: container images, a Helm chart, an Argo CD app-of-apps, CI to GHCR, kube-prometheus-stack with alerts, network policies and a LiteLLM gateway.",
      ],
      howItWorks: {
        intro:
          "Every component in the deployment is self-hosted. Teams call either the gateway directly or the RAG service, which itself calls models through the gateway.",
        steps: [
          {
            title: "Gateway",
            body: "Each team uses a virtual key. LiteLLM enforces requests and tokens per minute, the models the team may call and a budget, and records spend per key in Postgres.",
          },
          {
            title: "Retrieval",
            body: "rag-service maps place names in the question to a jurisdiction, runs dense search in Qdrant and BM25 in memory, merges both lists with reciprocal rank fusion and keeps the top four chunks.",
          },
          {
            title: "Answer and check",
            body: "The model answers from numbered sources and cites them. Every number in the answer is compared with the cited text; numbers it cannot find are returned as unverified_numbers.",
          },
          {
            title: "Serving",
            body: "On the laptop, Ollama runs Llama 3.2 3B on the Mac's GPU and pods reach it through a selector-less Service. On a GPU cluster the same Service name would front vLLM with the fine-tuned LoRA adapter; that route is prepared in the gateway but was only run on Kaggle.",
          },
          {
            title: "Operations",
            body: "Argo CD syncs every application from Git. Prometheus scrapes the gateway and both services; Grafana dashboards and a time-to-first-token alert show behavior under load.",
          },
        ],
      },
      diagram: {
        id: "llm-platform",
        caption:
          "Self-hosted deployment architecture. Solid lines are request paths. The dashed vLLM node is the GPU-node option, benchmarked on Kaggle T4s rather than run in the local cluster.",
      },
      secondaryDiagram: {
        id: "rag-pipeline",
        caption: "The RAG request path inside rag-service.",
      },
      decisions: [
        {
          title: "Fix retrieval before reaching for a bigger model",
          choice: "Hybrid BM25 + dense retrieval with a rule-based jurisdiction filter.",
          reasoning:
            "The baseline's main failure was the wrong jurisdiction: in 7 of 48 questions the top result came from another country or state, for example a New South Wales question answered from a Victoria guide. The filter plus BM25 removed that failure, and every gold page reached the top five results (hit@5 0.90 → 1.00).",
          tradeoff:
            "The BM25 index lives in memory and is rebuilt on start. Every evaluation question names its jurisdiction, which is the best case for the filter; a question without a place gets no filter.",
        },
        {
          title: "QLoRA on a free T4 instead of full fine-tuning",
          choice: "4-bit NF4 base weights with LoRA adapters (r=16) on all linear layers.",
          reasoning:
            "Weights, gradients and optimizer state take about 2.7 GB with QLoRA versus about 51 GB for full fine-tuning of a 3B model, so training fits a free T4. Only 0.76% of the weights (24.3 M parameters) are trained, and the adapter can be served by vLLM or merged for Ollama.",
          tradeoff:
            "The T4 has no bf16 support, so training ran in fp16, which needed documented fixes in TRL.",
        },
        {
          title: "One gateway for every model call",
          choice: "Route all LLM and embedding calls, including the RAG service's, through LiteLLM.",
          reasoning:
            "Keys, limits, budgets and spend live in one place, and backends are swapped by configuration: replacing Ollama with vLLM is one route in the gateway, not a change in every service.",
          tradeoff:
            "An extra hop that must stay available; the repository notes that production would run two or more replicas.",
        },
      ],
      results: [
        {
          type: "stats",
          title: "Resource budget",
          items: [
            { value: "8 GB", label: "MacBook running the local stack: Ollama, k3d cluster, monitoring" },
            { value: "$0", label: "GPU rental cost: free Kaggle T4s for benchmarks and training" },
            { value: "94 min", label: "QLoRA training on one T4, 4.4 GB peak GPU memory" },
            { value: "142 s", label: "from a Git commit to the change running in the cluster" },
          ],
        },
        {
          type: "comparison",
          title: "RAG — correct answers",
          description:
            "48 answerable questions over 27 documents, four retrieved chunks per question (k=4), every answer checked by hand.",
          rows: [
            { label: "Dense retrieval (baseline)", value: 87.5, display: "87.5%  ·  42/48" },
            { label: "Hybrid + region filter", value: 93.8, display: "93.8%  ·  45/48", emphasis: true },
          ],
          footnote:
            "Same model (Llama 3.2 3B) and prompt in both runs. With k=8, 95.8% were correct at 46% higher latency. A 3B LLM judge underestimated accuracy by 20–30 points, so manual review is the reference.",
        },
        {
          type: "comparison",
          title: "Fine-tuning — hallucinated values",
          description:
            "Listing text → JSON with seven fields, 200 held-out listings. A hallucinated value is a value returned for a field the listing does not state.",
          lowerIsBetter: true,
          rows: [
            { label: "Zero-shot", value: 44.9, display: "45%" },
            { label: "5 retrieved examples", value: 23.7, display: "24%" },
            { label: "QLoRA fine-tuned", value: 1.4, display: "1.4%", emphasis: true },
          ],
          footnote:
            "All three served by the same vLLM instance on a T4. Micro F1 0.67 → 0.79 → 0.975. Labels are rule-derived from the dataset (silver labels), so some measured errors are label noise. This is a separate experiment from the RAG evaluation.",
        },
        {
          type: "image",
          image: {
            src: img("private-llm-platform", "finetune-listing.webp"),
            width: 1308,
            height: 624,
            alt: "Terminal output comparing one test listing field by field: the zero-shot model invents bedrooms, size, pets and city; five examples still invent city and pets; the QLoRA model returns only the stated price.",
            caption:
              "One real test listing: only the price is stated. The fine-tuned model returns the price and null for everything else.",
          },
        },
        {
          type: "image",
          image: {
            src: img("private-llm-platform", "rag-answer.webp"),
            width: 1264,
            height: 432,
            alt: "Terminal output of a RAG answer about rent increase notice in New South Wales, citing page 7 of the NSW tenancy agreement and flagging the number 2010 as not found in the cited text.",
            caption:
              "A cited answer through the gateway. The number check flags “2010” because the cited chunk does not contain it.",
          },
        },
        {
          type: "text",
          title: "Serving and platform",
          body: [
            "Four parallel Ollama slots cut time-to-first-token p50 at four concurrent users from 15.7 s to 0.22 s and doubled throughput (2.1×). On a T4, vLLM with AWQ decoded 3.8× faster than FP16 at one user and reached 535 tokens/s at 64 users, within 0.5 points of FP16 on GSM8K.",
            "An end-to-end script checks the running cluster: the gateway's 401, 403, 429 and 422 responses, and a RAG answer that goes through the gateway and appears in its spend log (8 of 8 steps passing).",
          ],
        },
        {
          type: "image",
          image: {
            src: img("private-llm-platform", "grafana-load.webp"),
            width: 1800,
            height: 935,
            alt: "Grafana dashboard during a four-user load test showing requests per second, latency p50 and p95, time to first token and decode tokens per second.",
            caption:
              "Grafana during a four-user load test: decode speed stays near 20 tokens/s while queued requests push time-to-first-token up.",
          },
        },
      ],
      security: {
        intro: [
          "A security review probed the running cluster from the inside. From a throwaway pod in the default namespace, with no API key, the model server, the RAG service, the vector database and the gateway's metrics all answered. Keys, rate limits and budgets only applied to clients that chose to go through the gateway.",
          "The fixes make the gateway the only path to the model and add rule-based scanners to CI next to code review.",
        ],
        probe: {
          title: "Probe from a pod with no key",
          description: "The same requests before and after the network policies, from a pod in the default namespace.",
          rows: [
            { target: "Ollama directly, around the gateway", before: "200", after: "Blocked" },
            { target: "rag-service /documents (upload, delete, ask)", before: "200", after: "Blocked" },
            { target: "Qdrant (no authentication of its own)", before: "200", after: "Blocked" },
            { target: "LiteLLM /metrics (spend, key aliases, team names)", before: "200", after: "Blocked" },
            { target: "The internet", before: "200", after: "200" },
          ],
          footnote:
            "Checked after the change: the same probe, Prometheus targets still up, and the end-to-end script passing 8 of 8 steps with the policies on.",
        },
        measures: [
          {
            title: "Network policies",
            body: "Default deny in both namespaces. Only rag-service may call Qdrant, rag-service and opted-in team namespaces may call the gateway, only the gateway and ollama-api (which checks its own API keys) may call the model host, and Postgres accepts connections only from its own namespace. The model runs outside the cluster, so pods are kept away from it by egress rules rather than an ingress rule.",
          },
          {
            title: "Pod hardening",
            body: "The platform's own containers and Postgres run as non-root with a read-only root filesystem, all Linux capabilities dropped and the RuntimeDefault seccomp profile. The config scan found a root init container in the Qdrant chart and a writable root filesystem in Postgres; both were fixed.",
          },
          {
            title: "Secret scanning",
            body: "gitleaks scans the whole Git history on every push and once a week, with findings redacted from the public CI log. On 6 December 2026 it covered 90 commits and found no leaks.",
          },
          {
            title: "Image and config scanning",
            body: "Trivy scans both images and the manifests Argo CD deploys. The build fails on HIGH or CRITICAL findings that have a fix. Seven fixable HIGH findings (OpenSSL, zstd) were closed by installing Debian security updates in the Dockerfiles.",
          },
          {
            title: "Dependencies",
            body: "pip-audit checks both Python lock files in CI, and Dependabot opens weekly update pull requests for GitHub Actions, base images and Python packages.",
          },
        ],
        image: {
          src: img("private-llm-platform", "security-probe.webp"),
          width: 1138,
          height: 226,
          alt: "Terminal output of the probe from a pod with no key: Ollama directly, rag-service /documents, Qdrant and LiteLLM /metrics are blocked; the internet returns HTTP 200.",
          caption: "The probe after the change, from the repository's demo script.",
        },
      },
      limitations: [
        "Evaluation sets are small: 48 answerable RAG questions and 200 test listings. The results describe these datasets, not other document collections or production traffic.",
        "All RAG evaluation questions name their jurisdiction, the best case for the region filter.",
        "One unanswerable question still gets an invented answer in every run. The number check flags it, but the service does not refuse it.",
        "The remaining RAG errors are generation errors from the 3B model; the repository names a larger model as the next step.",
        "The platform runs on a single-node local cluster. Secrets are created outside Git and there is no log stack yet.",
        "47 HIGH findings without an available fix remain in the images, mostly system tools (mount, login) that a non-root, read-only container cannot use. Network policies reach a new pod a few seconds after it starts, and a new namespace must be added to the model-host egress rule by hand.",
      ],
      stack: [
        { group: "Models & ML", items: ["Llama 3.2 3B", "nomic-embed-text", "Ollama", "vLLM", "TRL", "PEFT"] },
        { group: "Services & data", items: ["Python 3.12", "FastAPI", "Qdrant", "LiteLLM", "PostgreSQL"] },
        {
          group: "Infrastructure",
          items: ["Docker", "k3d", "Helm", "Argo CD", "GitHub Actions", "Prometheus", "Grafana"],
        },
      ],
    },
  },
  {
    slug: "applypilot-ai",
    index: "02",
    name: "ApplyPilot AI",
    category: "Full-stack LLM application",
    description:
      "A bilingual application that compares resumes against job descriptions, identifies skill gaps and generates tailored improvement suggestions. Rule-based validation helps prevent unsupported claims in generated content.",
    technologies: ["Next.js", "TypeScript", "Supabase", "Gemini API", "Zod"],
    highlights: [
      { value: "493", label: "automated tests, run in CI on every push" },
      { value: "550", label: "LLM-labeled CV–job pairs for evaluation; Gemini scored on a 100-pair sample" },
      { value: "EN · TR", label: "English and Turkish analysis and interface" },
    ],
    status: [{ label: "Live demo", tone: "live" }],
    links: {
      demo: "https://applypilot-ai-tawny.vercel.app",
      source: "https://github.com/mehmetkeless00/applypilot-ai",
    },
    cover: {
      kind: "image",
      image: {
        src: img("applypilot-ai", "landing-en.webp"),
        width: 1600,
        height: 760,
        alt: "ApplyPilot AI landing page in English, with a sample score card showing a fit score, strengths, gaps to close and ATS keyword counts.",
        caption: "Public landing page of the live demo. The score card is the page's built-in example, not a stored analysis.",
      },
    },
    seo: {
      title: "ApplyPilot AI — case study",
      description:
        "Bilingual resume–job matching with schema-validated Gemini output, a rule-based fabrication guard, 493 automated tests and an evaluation harness of 550 LLM-labeled CV–job pairs.",
    },
    languages: ["TypeScript"],
    caseStudy: {
      overview: [
        "A web app for job seekers. Paste a job posting and a resume (text or PDF) and get a 0–100 fit score, missing skills, strengths with evidence, ATS keyword coverage, resume rewrite suggestions, a tailored summary and a cover letter, in English or Turkish.",
        "The interesting part is not the LLM call but what surrounds it: schema-validated output, a rule-based guard against unsupported claims, versioned resumes, usage limits, and an evaluation harness that measures how the score agrees with reference labels.",
      ],
      facts: [
        { label: "Type", value: "Personal project" },
        { label: "Tests", value: "493 automated (Vitest)" },
        { label: "Languages", value: "English · Turkish" },
        { label: "Model", value: "Gemini 3.5 Flash-Lite" },
      ],
      problem: [
        "Tailoring a resume to each posting is slow, and generic LLM tools make it risky: they readily “improve” a resume by changing dates, adding metrics or naming technologies the candidate never used.",
        "A fit score is also only useful if it is consistent and measured against something other than the model's own confidence.",
      ],
      built: [
        "An analysis engine that makes one Gemini call with JSON output constrained by a schema derived from the same Zod schema that validates the response.",
        "A rule-based fabrication guard that drops rewrite suggestions introducing a year, metric or proper noun that the original text and resume do not contain, in both languages.",
        "A versioned resume library: applying a suggestion re-checks it on the server and creates a new immutable version; a re-score compares the new version with the previous run.",
        "Plan quotas and rate limits counted in an append-only usage ledger, Stripe billing with idempotent webhooks, SSRF-safe job URL import and row-level security on every table.",
        "Job search through Adzuna and Remotive, with a deterministic “estimated match” score that needs no AI call.",
        "An evaluation harness with 30 synthetic CV personas, 550 CV–job pairs and CV-level bootstrap confidence intervals.",
      ],
      howItWorks: {
        intro: "An analysis request passes five stages before anything is stored.",
        steps: [
          {
            title: "Session and limits",
            body: "proxy.ts refreshes the Supabase session. The API route checks the monthly plan quota and an hourly rate limit, both counted in the usage ledger.",
          },
          {
            title: "Input",
            body: "PDF resumes are checked by magic bytes and their text is extracted on the server. Job postings are pasted or imported from a URL through validated public hosts only.",
          },
          {
            title: "One structured call",
            body: "Gemini returns every field — score, gaps, keywords, suggestions, summary, cover letter — as one JSON response. It is parsed with Zod and the score is clamped to 0–100 in code.",
          },
          {
            title: "Fabrication guard",
            body: "Rules remove suggestions that invent or move dates, metrics, companies or technologies, and strip “assumed date” style qualifiers from the narrative fields.",
          },
          {
            title: "Storage",
            body: "The analysis is saved under row-level security and linked to the exact resume version it scored.",
          },
        ],
      },
      diagram: {
        id: "applypilot-pipeline",
        caption: "The analysis pipeline, from request to stored result.",
      },
      decisions: [
        {
          title: "One schema for the request and the validation",
          choice: "Derive the JSON schema sent to Gemini from the Zod schema that validates the response.",
          reasoning:
            "The constraint the model sees and the validation the app runs cannot drift apart, and every analysis field arrives in a single response instead of several calls.",
          tradeoff:
            "Some rules still live in code after parsing: the score is clamped to 0–100 because the schema alone does not guarantee it.",
        },
        {
          title: "Do not trust the model with facts",
          choice: "A rule-based check after generation instead of relying on the prompt alone.",
          reasoning:
            "The prompt already forbids changing resume facts, yet models occasionally “correct” dates anyway. A rule-based check is predictable, runs on every suggestion and has its own tests.",
          tradeoff:
            "It is conservative by design: a suggestion that adds any unsupported year, metric or proper noun is dropped, even when a person might accept it. It only catches those patterns, so it reduces unsupported claims rather than ruling them out.",
        },
        {
          title: "Count usage in an append-only ledger",
          choice: "Quotas and rate limits count usage events, not stored analyses.",
          reasoning:
            "Deleting an analysis cannot refund quota: the ledger table has no update or delete policies under row-level security.",
          tradeoff: "A separate table to keep consistent; a migration backfills it from existing analyses.",
        },
      ],
      results: [
        {
          type: "stats",
          items: [
            { value: "493", label: "automated tests: routes, engine, guard, billing, i18n" },
            { value: "550", label: "CV–job pairs in the full evaluation set, scored by the heuristic" },
            { value: "100", label: "pairs in the separate sample used to evaluate Gemini (free-tier quota)" },
            { value: "30", label: "synthetic CV personas, written by an LLM from a spec" },
          ],
        },
        {
          type: "text",
          title: "Software tests are not model evaluation",
          body: [
            "The 493 tests check that the software behaves as specified: API routes with a mocked database, the analysis engine with a mocked model, the fabrication guard, billing and translations. They say nothing about whether the fit score is right.",
            "The evaluation harness answers that second question. Model responses are cached by input, so runs are reproducible and free to repeat.",
          ],
        },
        {
          type: "text",
          title: "Two datasets, two scopes",
          body: [
            "The full set has 550 pairs: 450 with 500-character listing snippets and 100 with full listings. The keyword heuristic was scored on every valid pair (429 and 99). Gemini was scored only on a separate 100-pair sample because of free-tier quota, so the comparison below uses that sample for both systems and is not a result on the full set.",
          ],
        },
        {
          type: "callout",
          title: "About the evaluation labels",
          body: "The 0–3 reference labels were generated by an LLM (Claude Opus 5.5) following a written labeling guide, and the same model wrote the synthetic CVs. The labels were not reviewed by people, so every number below is agreement with an LLM judge, not with recruiters or hiring outcomes.",
        },
        {
          type: "comparison",
          title: "Ranking agreement with the reference labels",
          description:
            "Spearman ρ on the same 100 CV–job pairs. 95% CV-level bootstrap intervals: heuristic [0.48, 0.80], Gemini [0.70, 0.85].",
          rows: [
            { label: "Keyword / seniority heuristic", value: 66, display: "ρ 0.66" },
            { label: "Gemini analysis", value: 78, display: "ρ 0.78", emphasis: true },
          ],
          scale: "Scale ρ 0–1",
          footnote:
            "On the yes/no decision (score ≥ 50 vs. label ≥ 2) the two are level: F1 0.78 for the heuristic and 0.77 for Gemini. Both over-match on hard negatives, roles that look similar but are wrong.",
        },
        {
          type: "image",
          image: {
            src: img("applypilot-ai", "analysis.webp"),
            width: 1600,
            height: 792,
            alt: "ApplyPilot AI analysis page showing a fit score of 68 out of 100 with a written fit assessment, in a Turkish-language report.",
            caption:
              "A real analysis from the demo account, in a Turkish-language report (the app supports English and Turkish): fit score and written assessment.",
          },
        },
        {
          type: "image",
          image: {
            src: img("applypilot-ai", "ats-keywords.webp"),
            width: 1400,
            height: 1087,
            alt: "ATS keyword coverage panel listing matched keywords such as Python, RESTful APIs, Docker and Kubernetes and two missing keywords, with company names replaced by placeholders.",
            caption:
              "ATS keyword coverage in a Turkish-language report. Personal details in screenshots are replaced with placeholders such as [Company].",
          },
        },
      ],
      limitations: [
        "Reference labels are LLM-generated and were not reviewed by people, and the same model also wrote the synthetic CVs, so labels and CVs may share its assumptions.",
        "Gemini was evaluated on a 100-pair sample because of free-tier quota; the heuristic was scored on every valid pair.",
        "Most listings in the main set are 500-character snippets; full listings are evaluated separately in a smaller subset.",
        "Both systems over-match on hard negatives (neighboring roles).",
        "The live demo runs on a free AI tier whose inputs the provider may use, so it should not be used with a real resume.",
      ],
      stack: [
        { group: "Application", items: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4"] },
        { group: "Data & services", items: ["Supabase (Auth, Postgres + RLS, Storage)", "Stripe", "Adzuna", "Remotive"] },
        { group: "AI", items: ["Gemini 3.5 Flash-Lite", "Zod-derived JSON schema"] },
        { group: "Quality", items: ["Vitest", "ESLint", "GitHub Actions", "Python (metrics)"] },
      ],
    },
  },
  {
    slug: "fitflow",
    index: "03",
    name: "FitFlow",
    category: "Rule-based planning engine · Web app",
    description:
      "Generates personalized seven-day workout and nutrition plans with a rule-based planning engine. Plans are stored locally first with optional cloud sync, and the planning logic is a shared package for the web app and a mobile app in development.",
    technologies: ["Next.js", "React", "Turborepo", "Supabase", "Vitest"],
    highlights: [
      { value: "7-day", label: "workout and nutrition plan from a short profile, in English or Turkish" },
      { value: "Rule-based", label: "calorie, macro and training targets from published formulas; no language model" },
      { value: "Local-first", label: "works without an account; optional cloud sync" },
    ],
    status: [
      { label: "Web: live demo", tone: "live" },
      { label: "Mobile: in development", tone: "progress" },
    ],
    links: {
      demo: "https://fitai-ai-fitness-planner.vercel.app",
      source: "https://github.com/mehmetkeless00/fitai-ai-fitness-planner",
    },
    cover: {
      kind: "image",
      image: {
        src: img("fitflow", "cover.webp"),
        width: 1600,
        height: 900,
        alt: "FitFlow plan overview in dark mode showing daily calories, protein, carbs and fat with a macronutrient breakdown for a sample profile.",
      },
    },
    seo: {
      title: "FitFlow — case study",
      description:
        "A rule-based fitness and nutrition planner: Mifflin-St Jeor BMR, activity factors and goal-based macros in a shared engine, local-first storage, English and Turkish, and an Expo mobile app in development.",
    },
    languages: ["JavaScript"],
    caseStudy: {
      overview: [
        "A bilingual (English/Turkish) web app that turns a short profile — age, height, weight, goal, experience, training frequency and diet — into a 7-day workout and nutrition plan, with PDF export, progress check-ins and optional cloud sync.",
        "The plan engine is rule-based. Calorie, macro and training targets come from published formulas and explicit rules in the code, not from a language model. Only the order of meals and the choice of one coaching tip are randomized, for variety.",
      ],
      facts: [
        { label: "Type", value: "Personal project" },
        { label: "Engine", value: "Rule-based" },
        { label: "Web", value: "Live demo" },
        { label: "Mobile", value: "Expo app, in development" },
      ],
      problem: [
        "A fitness plan is a set of numbers people act on: calorie targets, macros, sets, reps and rest times. If those targets change every time a plan is generated, or nobody can say where they came from, the plan is hard to trust.",
        "It also had to work for people who never create an account, and in two languages.",
      ],
      built: [
        "A shared plan engine package (@fitflow/core) in a Turborepo monorepo, used by the web app and the mobile app in development.",
        "A 3-step form with per-step validation and a tabbed result view: overview, workout, meals and coach insights.",
        "A check-in loop: once weigh-ins span at least ten days, the weekly weight change is compared with the goal's target rate and, outside tolerance, a bounded ±100–250 kcal correction is suggested.",
        "Local-first storage: a versioned localStorage store with migration and corruption recovery; optional Supabase sign-in mirrors changes to the cloud under row-level security.",
        "Localized PDF export with an embedded font for Turkish characters, loaded only when the user exports.",
      ],
      howItWorks: {
        intro: "generateSmartPlan is a pipeline of small, pure functions over the profile:",
        steps: [
          {
            title: "Basal metabolic rate",
            body: "Mifflin-St Jeor from sex, age, height and weight.",
          },
          {
            title: "Daily energy",
            body: "BMR × an activity factor set by weekly training sessions: 1.2 for up to two, 1.375 for three, 1.55 for four or five, 1.725 for six and 1.9 for seven.",
          },
          {
            title: "Goal adjustment",
            body: "+400 kcal for muscle building, −400 for fat loss, +200 for performance, −100 for flexibility, maintenance otherwise.",
          },
          {
            title: "Macros and plan",
            body: "Protein, carbohydrate and fat as fixed percentages of calories per goal; a workout split by experience and frequency; meals by dietary preference with allergy filtering.",
          },
          {
            title: "Coach rules",
            body: "Recovery score, risk flags, hydration target, habit tips and a grocery list are derived from the same inputs by explicit rules.",
          },
        ],
      },
      diagram: {
        id: "fitflow-engine",
        caption: "The rule-based plan engine and the check-in feedback loop.",
      },
      decisions: [
        {
          title: "Rules instead of a language model",
          choice: "A transparent, formula-based engine.",
          reasoning:
            "Calorie, macro and training targets can be recomputed from the formulas in the engine, and the same profile always gets the same targets, which makes the engine straightforward to unit-test.",
          tradeoff:
            "Content is limited to what is written into the engine: four options per meal slot per diet, so a 7-day week reuses some meals. Meals are shuffled for variety, so two plans for the same profile can list them in a different order.",
        },
        {
          title: "Local-first storage behind one seam",
          choice:
            "All plan reads and writes go through one versioned store; cloud sync listens to its mutations instead of replacing it.",
          reasoning:
            "The app runs fully without an account or environment variables, and signed-in users get sync without a second storage path.",
          tradeoff:
            "Sync is last-write-wins with no conflict resolution — fine for one person on several devices, not for concurrent edits.",
        },
        {
          title: "Store English keys, translate at display time",
          choice: "Enum-like values such as days, difficulty and focus are stored as English keys.",
          reasoning: "Switching the language relabels an existing plan without regenerating it.",
          tradeoff:
            "Generated text such as meal names and advice stays in the language that was active when the plan was created.",
        },
      ],
      results: [
        {
          type: "text",
          title: "Testing",
          body: [
            "Vitest suites cover the engine (BMR, TDEE and macro math, frequency schedules, meal variety, risk flags, allergy filtering, localization fallbacks), the versioned plan store including legacy migration and corruption recovery, the cloud sync adapter with a stubbed Supabase client, and EN/TR dictionary parity: every key must exist in both languages or the suite fails. CI runs the tests and the build on every push.",
          ],
        },
        {
          type: "callout",
          title: "No accuracy metric, by design",
          body: "FitFlow has no model to evaluate. Its correctness is the correctness of the formulas and rules, which is what the unit tests check. The app presents plans as educational, not medical advice.",
        },
        {
          type: "image",
          image: {
            src: img("fitflow", "result-workout.webp"),
            width: 1600,
            height: 1000,
            alt: "FitFlow workout tab showing Monday's chest and triceps session with a warm-up list and barbell bench press at 5 by 4, 120 seconds rest, RPE 7–8.",
            caption: "Workout tab: sets, reps, rest and RPE targets come from the split rules for the chosen experience level.",
          },
        },
        {
          type: "image",
          image: {
            src: img("fitflow", "home-light.webp"),
            width: 1600,
            height: 1000,
            alt: "FitFlow landing page in light mode with a sample plan preview showing daily calories and macro percentages.",
            caption: "Landing page in light mode.",
          },
        },
      ],
      limitations: [
        "The mobile app (Expo / React Native) is in development and not released.",
        "Without an account, plans live in the browser's localStorage; clearing browser data deletes them.",
        "Cloud sync is last-write-wins with no conflict resolution.",
        "Meal databases are finite: four options per meal slot per diet.",
        "Plans are educational and not medical advice.",
      ],
      stack: [
        { group: "Web", items: ["Next.js 14", "React 18", "Tailwind CSS", "jsPDF"] },
        { group: "Engine & tests", items: ["JavaScript", "@fitflow/core", "Vitest"] },
        { group: "Data", items: ["Versioned localStorage", "Supabase (optional, RLS)"] },
        { group: "Tooling & mobile", items: ["Turborepo", "GitHub Actions", "Expo (in development)"] },
      ],
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Previous and next project, wrapping around so every page links to two others. */
export function getAdjacentProjects(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  const n = projects.length;
  return {
    previous: projects[(i - 1 + n) % n],
    next: projects[(i + 1) % n],
  };
}
