// Single source of truth for the CV. scripts/build-resume.mjs renders it to
// the PDF (via Chromium) and to the editable LaTeX file, so the two cannot
// drift apart.
//
// Every statement here comes from the portfolio content (src/content) or
// from facts Mehmet supplied; see CONTENT_AUDIT.md for the evidence. Do not
// add metrics that the portfolio does not already verify.
//
// Inline markup: **bold**. Nothing else is interpreted.

const site = "https://mehmet-keles-portfolio.vercel.app";

export const cv = {
  name: "Mehmet Keleş",
  title: "Computer Engineer | Backend & AI Engineering",
  pdfTitle: "Mehmet Keleş – CV",
  // Two lines, in this order. `href` makes an item a link.
  contact: [
    [
      { text: "mehmettkeles7@gmail.com", href: "mailto:mehmettkeles7@gmail.com" },
      { text: "mehmet-keles-portfolio.vercel.app", href: site },
      { text: "Türkiye" },
    ],
    [
      { text: "github.com/mehmetkeless00", href: "https://github.com/mehmetkeless00" },
      { text: "linkedin.com/in/mehmetkeless00", href: "https://linkedin.com/in/mehmetkeless00" },
    ],
  ],

  summary:
    "Computer Engineering graduate (English-taught B.Sc.) building backend services, LLM applications and the infrastructure that runs them: Python and TypeScript APIs, RAG, QLoRA fine-tuning with measured evaluations, and Kubernetes with Argo CD. Software engineering internships in Istanbul and Lisbon; Erasmus+ exchange in Poland.",

  skills: [
    { label: "Languages", items: ["Python", "TypeScript", "JavaScript", "C#", "SQL"] },
    {
      label: "Backend",
      items: ["FastAPI", "Node.js", ".NET (ASP.NET MVC)", "REST APIs", "PostgreSQL", "Supabase", "Microsoft SQL Server"],
    },
    {
      label: "AI & LLMs",
      items: ["RAG (hybrid retrieval)", "QLoRA fine-tuning", "LLM evaluation", "Qdrant", "Ollama", "vLLM", "Gemini and OpenAI APIs"],
    },
    {
      label: "Infrastructure",
      items: ["Kubernetes", "Helm", "Argo CD", "Docker", "GitHub Actions", "Prometheus", "Grafana", "Git"],
    },
    { label: "Frontend", items: ["React", "Next.js", "Tailwind CSS"] },
  ],

  // Reverse chronological.
  experience: [
    {
      role: "Software Engineering Intern (Erasmus+)",
      organization: "RE/MAX Wise",
      location: "Lisbon, Portugal",
      dates: "Jul 2025 – Sep 2025",
      bullets: [
        "Contributed to the development of a real estate platform built with Next.js and Node.js.",
        "Worked with Supabase and PostgreSQL on backend functionality and data management.",
        "Contributed to AI-assisted workflows using the OpenAI API.",
      ],
    },
    {
      role: "Backend Software Engineering Intern",
      organization: "Erametric IT Services",
      location: "Istanbul, Türkiye",
      dates: "Jun 2023 – Oct 2023",
      bullets: [
        "Developed RESTful APIs and backend services in C# with ASP.NET MVC.",
        "Implemented service and repository layers following SOLID principles.",
        "Optimized SQL queries and stored procedures in Microsoft SQL Server.",
      ],
    },
    {
      role: "Working Student (Web)",
      organization: "Üsküdar University",
      location: "Istanbul, Türkiye",
      dates: "Nov 2021 – Apr 2022",
      bullets: ["Contributed to web development tasks using C#, HTML and CSS while studying Computer Engineering."],
    },
  ],

  projects: [
    {
      name: "Private LLM Platform",
      kind: "Self-hosted LLM platform",
      links: [
        { text: "Case study", href: `${site}/projects/private-llm-platform` },
        { text: "GitHub", href: "https://github.com/mehmetkeless00/private-llm-platform" },
      ],
      bullets: [
        "Built Python/FastAPI services for model serving with Ollama and for document Q&A with hybrid retrieval (BM25 + dense search in Qdrant) and cited answers; benchmarked vLLM (FP16, AWQ, GPTQ) on a T4.",
        "Improved correct RAG answers from **87.5% to 93.8%** (48 manually reviewed answerable questions) by adding hybrid retrieval and a jurisdiction filter, with the same model and prompt.",
        "In a separate extraction experiment, QLoRA fine-tuning of Llama 3.2 3B on a free Kaggle T4 reduced hallucinated values from **about 45% to 1.4%** (200 held-out listings).",
        "Deployed the services to a local Kubernetes cluster with Docker, Helm and Argo CD (GitOps), CI to GHCR, a LiteLLM gateway with per-team keys, rate limits and budgets, and Prometheus/Grafana monitoring.",
      ],
    },
    {
      name: "ApplyPilot AI",
      kind: "Full-stack LLM application",
      links: [
        { text: "Case study", href: `${site}/projects/applypilot-ai` },
        { text: "Live demo", href: "https://applypilot-ai-tawny.vercel.app" },
        { text: "GitHub", href: "https://github.com/mehmetkeless00/applypilot-ai" },
      ],
      bullets: [
        "Built a bilingual (English/Turkish) app with Next.js, TypeScript and Supabase (PostgreSQL, row-level security) that matches resumes against job descriptions: fit score, skill gaps, ATS keywords and tailored suggestions.",
        "Constrained Gemini to one structured JSON response validated with Zod, plus a rule-based guard that drops suggestions adding unsupported dates, metrics or names.",
        "Covered routes, the analysis engine, the guard and billing with **493 automated tests** in CI; built an evaluation harness with **550 LLM-labeled CV–job pairs** (Gemini evaluated on a separate 100-pair sample).",
      ],
    },
    {
      name: "FitFlow",
      kind: "Rule-based workout and nutrition planner",
      links: [
        { text: "Case study", href: `${site}/projects/fitflow` },
        { text: "Live demo", href: "https://fitai-ai-fitness-planner.vercel.app" },
        { text: "GitHub", href: "https://github.com/mehmetkeless00/fitai-ai-fitness-planner" },
      ],
      bullets: [
        "Built a rule-based planner that turns a short profile into a 7-day workout and nutrition plan from published formulas (Mifflin-St Jeor BMR, goal-based macros), with no language model; one engine for web and mobile (in development).",
      ],
    },
  ],

  education: [
    {
      title: "B.Sc. in Computer Engineering",
      organization: "Üsküdar University",
      location: "Istanbul, Türkiye",
      dates: "2021 – 2025",
      bullets: [
        "Program taught entirely in English.",
        "Bachelor's thesis (team of three, June 2025): **Kubernetes-Based Infrastructure Automation and Monitoring with ArgoCD**, covering GitOps with Argo CD, Prometheus and Grafana, and EFK logging.",
      ],
    },
    {
      title: "Erasmus+ Exchange Program",
      organization: "Lodz University of Technology",
      location: "Łódź, Poland",
      dates: "Spring 2024",
      bullets: ["Coursework included Operating Systems, Software Engineering and Computer Networks."],
    },
  ],
};
