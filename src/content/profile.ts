import type { EducationItem, ExperienceItem, SkillGroup } from "./types";

// Experience, education, skills, about text and additional work.
// Only facts supplied by Mehmet or verified in public repositories
// (see CONTENT_AUDIT.md for which is which).

export const experience: ExperienceItem[] = [
  {
    organization: "RE/MAX Wise",
    location: "Lisbon, Portugal",
    role: "Software Engineering Intern (Erasmus+)",
    start: "Jul 2025",
    end: "Sep 2025",
    startISO: "2025-07",
    endISO: "2025-09",
    highlights: [
      "Contributed to the development of a real estate platform built with Next.js and Node.js.",
      "Worked with Supabase and PostgreSQL on backend functionality and data management.",
      "Contributed to AI-assisted workflows using the OpenAI API.",
    ],
  },
  {
    organization: "Erametric IT Services",
    location: "Istanbul, Türkiye",
    role: "Backend Software Engineering Intern",
    start: "Jun 2023",
    end: "Oct 2023",
    startISO: "2023-06",
    endISO: "2023-10",
    highlights: [
      "Developed RESTful APIs and backend services in C# with ASP.NET MVC.",
      "Implemented service and repository layers following SOLID principles.",
      "Optimized SQL queries and stored procedures in Microsoft SQL Server.",
    ],
  },
  {
    organization: "Üsküdar University",
    location: "Istanbul, Türkiye",
    role: "Working Student (Web)",
    start: "Nov 2021",
    end: "Apr 2022",
    startISO: "2021-11",
    endISO: "2022-04",
    highlights: [
      "Contributed to web development tasks using C#, HTML and CSS while studying Computer Engineering.",
    ],
  },
];

export const education: EducationItem[] = [
  {
    institution: "Üsküdar University",
    location: "Istanbul, Türkiye",
    title: "Bachelor of Science in Computer Engineering",
    start: "2021",
    end: "2025",
    startISO: "2021",
    endISO: "2025",
    points: [
      { text: "Program taught entirely in English." },
      {
        text: "Bachelor's thesis on Kubernetes-based infrastructure automation and monitoring with Argo CD.",
        link: { label: "Read about the thesis", href: "/#thesis" },
      },
    ],
  },
  {
    institution: "Lodz University of Technology",
    location: "Łódź, Poland",
    title: "Erasmus+ Exchange Program",
    start: "Spring 2024",
    startISO: "2024",
    points: [
      { text: "International academic exchange in Computer Engineering." },
      { text: "Coursework included Operating Systems, Software Engineering and Computer Networks." },
    ],
  },
];

/** First-person introduction. */
export const about = [
  "I'm a Computer Engineer from Türkiye with a background in backend development, applied AI and infrastructure automation.",
  "I prefer claims that can be checked: each case study here explains how its results were measured and lists its limitations next to them. The LLM platform was built on an 8 GB laptop with free Kaggle GPUs, and two of the applications work in both English and Turkish.",
  "My recent work focuses on building LLM applications, evaluating retrieval and fine-tuning approaches, and deploying services with Kubernetes. I'm particularly interested in how AI models can be integrated into reliable software systems.",
];

export const skills: SkillGroup[] = [
  {
    name: "AI & Machine Learning",
    items: [
      "LLM applications",
      "RAG · hybrid retrieval",
      "QLoRA fine-tuning",
      "Model evaluation",
      "Ollama · vLLM",
      "Qdrant",
      "Gemini · OpenAI APIs",
    ],
  },
  {
    name: "Backend & Databases",
    items: [
      "Python · FastAPI",
      "TypeScript · Node.js",
      "C# · .NET",
      "REST API design",
      "PostgreSQL · Supabase",
      "Microsoft SQL Server",
    ],
  },
  {
    name: "Infrastructure & DevOps",
    items: [
      "Kubernetes · Helm",
      "Argo CD (GitOps)",
      "Docker",
      "GitHub Actions",
      "Prometheus · Grafana",
      "Git",
    ],
  },
  {
    name: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "HTML · CSS"],
  },
];

export const thesis = {
  label: "Bachelor's thesis",
  date: "June 2025",
  dateISO: "2025-06",
  title: "Kubernetes-Based Infrastructure Automation and Monitoring with ArgoCD",
  team: "Team of three",
  paragraphs: [
    "A GitOps setup for Kubernetes: the desired state of the cluster lives in Git, and Argo CD keeps the running cluster in sync with it, so every change is a reviewable commit instead of a manual command.",
    "Prometheus and Grafana provide metrics and dashboards; Fluent Bit, Elasticsearch and Kibana provide centralized logging.",
  ],
  technologies: ["Kubernetes", "Argo CD", "Prometheus", "Grafana", "Fluent Bit", "Elasticsearch", "Kibana"],
};

export const otherWork = [
  {
    name: "RE/MAX Real Estate Platform",
    context: "Internship · RE/MAX Wise, Lisbon",
    description:
      "Contributed to a real estate platform during my Erasmus+ software engineering internship, working with Next.js, Node.js, Supabase and the OpenAI API.",
  },
] as const;
