import { Caption, Edge, EdgeLabel, Group, Node, Store, Svg, type DiagramProps } from "./primitives";

/* ----------------------------- RAG pipeline ----------------------------- */

export function RagPipeline({ instance, className }: DiagramProps) {
  const id = `${instance}-rag`;
  return (
    <Svg
      id={id}
      viewBox="0 0 420 470"
      title="RAG request path in rag-service"
      description="Ingest: an uploaded file is parsed into pages, split into 200-word chunks with 40 words of overlap, embedded with nomic-embed-text and stored in Qdrant with document, page and region. Query: the question's place names select a region; dense search in Qdrant and BM25 in memory run in parallel and are merged with reciprocal rank fusion into the top four chunks; a prompt with numbered sources goes to Llama 3.2 3B through the gateway; the answer cites sources and its numbers are checked against the cited text."
      className={className}
    >
      <Caption x={14} y={22}>INGEST · POST /documents</Caption>
      <Caption x={224} y={22}>QUERY · POST /ask</Caption>

      <Node x={14} y={36} w={182} h={52} title="Upload" sub="pdf · html · txt · md" />
      <Node x={14} y={108} w={182} h={52} title="Parse into pages" sub="keeps doc + page" />
      <Node x={14} y={180} w={182} h={52} title="Chunk" sub="200 words, 40 overlap" />
      <Node x={14} y={252} w={182} h={52} title="Embed" sub="nomic-embed-text" />
      <Store x={14} y={324} w={182} h={64} title="Qdrant" sub="vectors + doc, page, region" />

      <Node x={224} y={36} w={182} h={52} title="Question" sub="region from place names" />
      <Node x={224} y={108} w={87} h={52} title="Dense" sub="Qdrant" />
      <Node x={319} y={108} w={87} h={52} title="BM25" sub="in memory" />
      <Node x={224} y={180} w={182} h={52} title="Rank fusion (RRF)" sub="keep top k = 4" />
      <Node x={224} y={252} w={182} h={52} title="Prompt" sub="numbered sources" />
      <Node x={224} y={324} w={182} h={52} title="Llama 3.2 3B" sub="via the gateway" variant="accent" />
      <Node x={224} y={396} w={182} h={64} title="Answer with [n]" sub={["numbers checked", "against cited text"]} />

      <Edge id={id} d="M105 88 V106" />
      <Edge id={id} d="M105 160 V178" />
      <Edge id={id} d="M105 232 V250" />
      <Edge id={id} d="M105 304 V322" />
      <Edge id={id} d="M196 356 H210 V134 H222" variant="dashed" />
      <Edge id={id} d="M267 88 V106" />
      <Edge id={id} d="M362 88 V106" />
      <Edge id={id} d="M267 160 V178" />
      <Edge id={id} d="M362 160 V178" />
      <Edge id={id} d="M315 232 V250" />
      <Edge id={id} d="M315 304 V322" />
      <Edge id={id} d="M315 376 V394" />
    </Svg>
  );
}

export const ragSummary = [
  "Ingest: upload → parse into pages → 200-word chunks with 40-word overlap → nomic-embed-text → Qdrant (with document, page and region).",
  "Query: place names in the question select a region → dense search (Qdrant) and BM25 (in memory) → reciprocal rank fusion → top 4 chunks.",
  "Prompt with numbered sources → Llama 3.2 3B through the gateway → answer with [n] citations; numbers not found in the cited text are flagged.",
];

/* ------------------------- ApplyPilot pipeline -------------------------- */

export function ApplyPilotPipeline({ instance, className }: DiagramProps) {
  const id = `${instance}-ap`;
  return (
    <Svg
      id={id}
      viewBox="0 0 420 588"
      title="ApplyPilot AI analysis pipeline"
      description="A browser request passes proxy.ts for session refresh, reaches the /api/analyze route, which checks quota and rate limits in an append-only usage ledger, prepares the resume and job text (PDF check and text extraction, or a job URL import through validated public hosts), makes one schema-constrained Gemini call, validates the JSON with Zod, applies the deterministic fabrication guard and stores the result in Supabase Postgres under row-level security."
      className={className}
    >
      <Node x={14} y={16} w={248} h={52} title="Browser" sub="Server Components UI" />
      <Node x={14} y={88} w={248} h={52} title="proxy.ts" sub="session refresh · auth redirects" />
      <Node x={14} y={160} w={248} h={52} title="API route" sub="/api/analyze" />
      <Store x={284} y={156} w={122} h={60} title="Usage ledger" sub="quota · rate limit" />
      <Node x={14} y={232} w={248} h={52} title="Resume + job text" sub="PDF magic bytes · text extraction" />
      <Node x={284} y={232} w={122} h={52} title="Job URL import" sub="public hosts only" />
      <Node x={14} y={304} w={248} h={52} title="Gemini 3.5 Flash-Lite" sub="one schema-constrained call" variant="accent" />
      <Node x={14} y={376} w={248} h={52} title="Zod validation" sub="score clamped to 0–100" />
      <Node x={14} y={448} w={248} h={52} title="Fabrication guard" sub="dates · metrics · names" />
      <Store x={14} y={518} w={248} h={62} title="Supabase" sub="Postgres + RLS · Storage" />
      <Caption x={284} y={472}>RULE-BASED,</Caption>
      <Caption x={284} y={488}>NO MODEL CALL</Caption>

      <Edge id={id} d="M138 68 V86" />
      <Edge id={id} d="M138 140 V158" />
      <Edge id={id} d="M138 212 V230" />
      <Edge id={id} d="M262 186 H282" />
      <Edge id={id} d="M284 258 H264" variant="dashed" />
      <Edge id={id} d="M138 284 V302" />
      <Edge id={id} d="M138 356 V374" />
      <Edge id={id} d="M138 428 V446" />
      <Edge id={id} d="M138 500 V516" />
      <Edge id={id} d="M280 474 H266" variant="dashed" arrow={false} />
    </Svg>
  );
}

export const applyPilotSummary = [
  "Browser → proxy.ts (session refresh, auth redirects) → API route /api/analyze.",
  "The route checks the monthly quota and hourly rate limit in an append-only usage ledger.",
  "Resume text is extracted from a verified PDF or pasted; job text is pasted or imported from a validated public URL.",
  "One schema-constrained Gemini 3.5 Flash-Lite call → Zod validation (score clamped to 0–100) → rule-based fabrication guard → Supabase Postgres with row-level security.",
];

/* --------------------------- FitFlow engine ----------------------------- */

export function FitFlowEngine({ instance, className }: DiagramProps) {
  const id = `${instance}-ff`;
  return (
    <Svg
      id={id}
      viewBox="0 0 420 548"
      title="FitFlow rule-based plan engine"
      description="A profile goes through Mifflin-St Jeor BMR, an activity factor between 1.2 and 1.9 to get TDEE, and a goal adjustment between minus 400 and plus 400 kcal. From the adjusted calories the engine derives macros as percentages by goal, a workout split by experience level and frequency, and meals by diet with allergy filtering. Coach rules add recovery score, risk flags and hydration. The 7-day plan is stored local-first. Check-ins with weight and workouts feed back a bounded correction of 100 to 250 kcal to the goal adjustment."
      className={className}
    >
      <Node x={14} y={16} w={276} h={62} title="Profile" sub={["age · sex · height · weight", "goal · level · days · diet"]} />
      <Node x={14} y={100} w={276} h={52} title="BMR" sub="Mifflin-St Jeor" />
      <Node x={14} y={172} w={276} h={52} title="TDEE" sub="BMR × activity factor (1.2–1.9)" />
      <Node x={14} y={244} w={276} h={52} title="Goal adjustment" sub="−400 … +400 kcal" variant="accent" />
      <Node x={14} y={320} w={84} h={56} title="Macros" sub="% by goal" />
      <Node x={106} y={320} w={92} h={56} title="Workout" sub="split by level" />
      <Node x={206} y={320} w={84} h={56} title="Meals" sub="diet, allergy" />
      <Node x={14} y={398} w={276} h={52} title="Coach rules" sub="recovery · risk flags · hydration" />
      <Node x={14} y={472} w={276} h={60} title="7-day plan" sub={["local-first store", "optional cloud sync"]} />
      <Node x={312} y={472} w={94} h={60} title="Check-ins" sub={["weight +", "workouts"]} variant="dashed" />

      <Edge id={id} d="M152 78 V98" />
      <Edge id={id} d="M152 152 V170" />
      <Edge id={id} d="M152 224 V242" />
      <Edge id={id} d="M152 296 V308 M56 308 H248" variant="plain" />
      <Edge id={id} d="M56 308 V318" />
      <Edge id={id} d="M152 308 V318" />
      <Edge id={id} d="M248 308 V318" />
      <Edge id={id} d="M56 376 V386 H248 V376 M152 386 V396" variant="plain" />
      <Edge id={id} d="M152 386 V396" />
      <Edge id={id} d="M152 450 V470" />
      <Edge id={id} d="M290 502 H310" />
      <Edge id={id} d="M359 472 V270 H292" variant="dashed" />
      <EdgeLabel x={366} y={366}>±100–250</EdgeLabel>
      <EdgeLabel x={366} y={380}>kcal</EdgeLabel>
    </Svg>
  );
}

export const fitFlowSummary = [
  "Profile → BMR (Mifflin-St Jeor) → TDEE (activity factor 1.2–1.9 by weekly sessions) → goal adjustment (−400 to +400 kcal).",
  "Adjusted calories → macros as percentages by goal, a workout split by experience and frequency, meals by diet with allergy filtering.",
  "Coach rules add recovery score, risk flags and hydration; the 7-day plan is stored local-first with optional cloud sync.",
  "Check-ins (weight, workouts) feed back a bounded ±100–250 kcal correction. No language model is involved at any step.",
];

/* ----------------------- Thesis: GitOps + observability ----------------- */

export function ThesisGitOps({ instance, className }: DiagramProps) {
  const id = `${instance}-th`;
  return (
    <Svg
      id={id}
      viewBox="0 0 420 432"
      title="Thesis: GitOps deployment with monitoring and centralized logging"
      description="Argo CD watches a Git repository holding the desired state and applies changes to the Kubernetes cluster. Metrics from the cluster go to Prometheus and are visualized in Grafana. Container logs are shipped by Fluent Bit to Elasticsearch and explored in Kibana."
      className={className}
    >
      <Node x={14} y={16} w={176} h={56} title="Git repository" sub="desired state" />
      <Node x={230} y={16} w={176} h={56} title="Argo CD" sub="compare & apply" variant="accent" />
      <Group x={14} y={106} w={392} h={64} label="" solid />
      <text x={210} y={134} textAnchor="middle" className="dg-title">
        Kubernetes cluster
      </text>
      <text x={210} y={152} textAnchor="middle" className="dg-sub">
        application workloads
      </text>

      <Caption x={14} y={212}>METRICS</Caption>
      <Node x={14} y={222} w={176} h={52} title="Prometheus" sub="collects metrics" />
      <Node x={14} y={302} w={176} h={52} title="Grafana" sub="dashboards" />

      <Caption x={230} y={212}>LOGS</Caption>
      <Node x={230} y={222} w={176} h={52} title="Fluent Bit" sub="ships container logs" />
      <Node x={230} y={302} w={176} h={52} title="Elasticsearch" sub="stores & indexes" />
      <Node x={230} y={374} w={176} h={52} title="Kibana" sub="search & explore" />

      <Edge id={id} d="M190 44 H228" />
      <EdgeLabel x={209} y={36} anchor="middle">watch</EdgeLabel>
      <Edge id={id} d="M318 72 V104" variant="accent" />
      <EdgeLabel x={326} y={92}>sync</EdgeLabel>
      <Edge id={id} d="M102 170 V220" />
      <Edge id={id} d="M318 170 V220" />
      <Edge id={id} d="M102 274 V300" />
      <Edge id={id} d="M318 274 V300" />
      <Edge id={id} d="M318 354 V372" />
    </Svg>
  );
}

export const thesisSummary = [
  "Git holds the desired state of the cluster; Argo CD watches it and applies changes to Kubernetes.",
  "Metrics: Prometheus collects them and Grafana shows dashboards.",
  "Logs: Fluent Bit ships container logs to Elasticsearch, explored in Kibana.",
];
