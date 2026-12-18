// Shared content types. All portfolio content lives in typed files in this
// folder; components only render it.

export type ExternalLinkData = {
  label: string;
  href: string;
};

export type ImageAsset = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
};

export type DiagramId =
  | "llm-platform"
  | "rag-pipeline"
  | "applypilot-pipeline"
  | "fitflow-engine"
  | "thesis-gitops"
  | "llm-overview";

/** A short, verified result shown on the homepage. */
export type Highlight = {
  value: string;
  label: string;
};

export type Decision = {
  title: string;
  /** What was chosen. */
  choice: string;
  /** Why, as documented in the repository. */
  reasoning: string;
  /** The cost of the choice. */
  tradeoff: string;
};

export type ComparisonRow = {
  label: string;
  /** 0–100, used for the bar length. */
  value: number;
  display: string;
  emphasis?: boolean;
};

export type ResultBlock =
  | { type: "text"; title?: string; body: string[] }
  | {
      type: "comparison";
      title: string;
      description: string;
      rows: ComparisonRow[];
      /** Whether lower values are better (e.g. hallucination rate). */
      lowerIsBetter?: boolean;
      /** Label for the bar scale; defaults to "Scale 0–100%". */
      scale?: string;
      footnote: string;
    }
  | { type: "stats"; title?: string; items: { value: string; label: string }[] }
  | { type: "callout"; title: string; body: string }
  | { type: "image"; image: ImageAsset };

/** A security review: what was reachable before and after, and what changed. */
export type SecurityReview = {
  intro: string[];
  probe: {
    title: string;
    description: string;
    rows: { target: string; before: string; after: string }[];
    footnote: string;
  };
  measures: { title: string; body: string }[];
  image?: ImageAsset;
};

export type CaseStudy = {
  overview: string[];
  /** Key facts shown in the case study header. */
  facts: { label: string; value: string }[];
  problem: string[];
  built: string[];
  howItWorks: { intro: string; steps: { title: string; body: string }[] };
  diagram: { id: DiagramId; caption: string };
  /** Extra diagram (optional), e.g. a detailed sub-pipeline. */
  secondaryDiagram?: { id: DiagramId; caption: string };
  decisions: Decision[];
  results: ResultBlock[];
  /** Optional section between the results and the limitations. */
  security?: SecurityReview;
  limitations: string[];
  stack: { group: string; items: string[] }[];
};

export type Project = {
  slug: string;
  index: string;
  name: string;
  category: string;
  /** One concise description for the homepage. */
  description: string;
  /** Up to five verified technologies for the homepage. */
  technologies: string[];
  highlights: Highlight[];
  status: { label: string; tone: "live" | "progress" | "neutral" }[];
  links: { demo?: string; source: string };
  /** Visual used on the homepage and at the top of the case study. */
  cover:
    | { kind: "image"; image: ImageAsset }
    | { kind: "diagram"; id: DiagramId; label: string };
  /**
   * Smaller visual for the homepage, when it differs from the cover
   * (e.g. a simplified diagram instead of the detailed one).
   */
  homeVisual?: { kind: "diagram"; id: DiagramId; caption?: string };
  seo: { title: string; description: string };
  /** schema.org programming languages for SoftwareSourceCode. */
  languages: string[];
  caseStudy: CaseStudy;
};

export type ExperienceItem = {
  organization: string;
  location: string;
  role: string;
  start: string;
  end: string;
  /** Machine-readable dates for <time>. */
  startISO: string;
  endISO: string;
  /** Two or three short, action-oriented statements. */
  highlights: string[];
};

export type EducationItem = {
  institution: string;
  location: string;
  title: string;
  start: string;
  /** Omitted for a single term such as "Spring 2024". */
  end?: string;
  startISO: string;
  endISO?: string;
  points: { text: string; link?: { label: string; href: string } }[];
};

export type SkillGroup = {
  name: string;
  items: string[];
};
