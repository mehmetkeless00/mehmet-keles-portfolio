import type { EducationItem, ExperienceItem, SkillGroup } from "./types";

// Experience, education, skills, about text and additional work.
// Only facts supplied by Mehmet or verified in public repositories.

export const experience: ExperienceItem[] = [
  {
    organization: "RE/MAX Wise",
    location: "Lisbon, Portugal",
    role: "Software Engineering Intern (Erasmus+)",
    start: "Jul 2025",
    end: "Sep 2025",
    startISO: "2025-07",
    endISO: "2025-09",
    summary:
      "Worked on web and AI workflows for a real estate platform with Next.js, Node.js, Supabase, PostgreSQL and the OpenAI API.",
    technologies: ["Next.js", "Node.js", "Supabase", "PostgreSQL", "OpenAI API"],
  },
  {
    organization: "Erametric IT Services",
    location: "Istanbul, Türkiye",
    role: "Backend Software Engineering Intern",
    start: "Jun 2023",
    end: "Oct 2023",
    startISO: "2023-06",
    endISO: "2023-10",
    summary: "Worked on REST APIs in C# and .NET backed by Microsoft SQL Server.",
    technologies: ["C#", ".NET", "REST APIs", "MSSQL"],
  },
  {
    organization: "Üsküdar University",
    location: "Istanbul, Türkiye",
    role: "Working Student (Web)",
    start: "Nov 2021",
    end: "Apr 2022",
    startISO: "2021-11",
    endISO: "2022-04",
    summary: "Web work with C#, HTML and CSS while studying.",
    technologies: ["C#", "HTML", "CSS"],
  },
];

export const education: EducationItem[] = [
  {
    title: "B.Sc. in Computer Engineering",
    institution: "Üsküdar University",
    period: "2021 – 2025",
    detail: "Program taught in English.",
  },
  {
    title: "Erasmus+ Exchange",
    institution: "Lodz University of Technology, Poland",
    period: "Spring 2024",
    detail: "Exchange semester.",
  },
];

/** First-person introduction, 60–90 words. */
export const about = [
  "I'm a Computer Engineering graduate who likes software that can be measured. Most of my work sits where backend engineering meets applied AI: APIs and data pipelines, retrieval and fine-tuning experiments, and the Kubernetes, GitOps and monitoring setup that keeps them running.",
  "I studied in Istanbul and Łódź and interned in Istanbul and Lisbon. What I care about most is building systems that behave predictably — and being clear about where they stop working.",
];

export const skills: SkillGroup[] = [
  {
    name: "AI & Machine Learning",
    items: [
      "LLM applications (Gemini, OpenAI API)",
      "RAG: hybrid BM25 + dense retrieval",
      "QLoRA fine-tuning (TRL, PEFT)",
      "Ollama, vLLM",
      "Qdrant",
      "LLM evaluation",
    ],
  },
  {
    name: "Backend & Databases",
    items: [
      "Python, FastAPI",
      "TypeScript, Node.js",
      "C#, .NET",
      "REST APIs",
      "PostgreSQL, Supabase",
      "Microsoft SQL Server",
    ],
  },
  {
    name: "Infrastructure & DevOps",
    items: [
      "Kubernetes, Helm",
      "Argo CD (GitOps)",
      "Docker",
      "GitHub Actions",
      "Prometheus, Grafana",
      "Fluent Bit, Elasticsearch, Kibana",
    ],
  },
  {
    name: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML, CSS"],
  },
];

export const thesis = {
  label: "Bachelor's thesis",
  date: "June 2025",
  title: "Kubernetes-Based Infrastructure Automation and Monitoring with ArgoCD",
  team: "Team project completed by three students",
  paragraphs: [
    "The project applied GitOps to infrastructure automation: the desired state of the cluster is described in a Git repository, and Argo CD continuously compares the running cluster with it and applies the difference. Changes become commits that can be reviewed and rolled back, instead of manual commands.",
    "Monitoring and centralized logging complete the setup. Prometheus collects metrics and Grafana turns them into dashboards; Fluent Bit forwards container logs to Elasticsearch, where they are searched in Kibana.",
  ],
  technologies: ["Kubernetes", "ArgoCD", "Prometheus", "Grafana", "Fluent Bit", "Elasticsearch", "Kibana"],
};

export const otherWork = [
  {
    name: "RE/MAX Real Estate Platform",
    context: "Internship · RE/MAX Wise",
    description:
      "Contributed to a real estate platform during my software engineering internship at RE/MAX Wise.",
    href: undefined,
  },
  {
    name: "Blackjack",
    context: "Early practice project",
    description: "An early JavaScript practice project: a browser Blackjack game in plain HTML, CSS and JavaScript.",
    href: "https://github.com/mehmetkeless00/-Blackjack-Game-",
  },
] as const;
