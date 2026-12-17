import { Caption, Edge, EdgeLabel, Group, Node, Store, Svg, type DiagramProps } from "./primitives";

const TITLE = "Private LLM Platform architecture";
const DESC =
  "In the self-hosted deployment, teams call a LiteLLM gateway and a RAG service running in a k3d Kubernetes cluster. The gateway stores keys and spend in Postgres and sends model calls to Ollama on the host GPU, or to vLLM with a LoRA adapter on a GPU node. The RAG service stores vectors in Qdrant and calls models through the gateway. ollama-api calls Ollama directly. Argo CD syncs every app from Git; Prometheus and Grafana monitor the services.";

/** Wide layout for large screens. */
export function LlmPlatformWide({ instance, className }: DiagramProps) {
  const id = `${instance}-llm-wide`;
  return (
    <Svg id={id} viewBox="0 0 960 440" title={TITLE} description={DESC} className={className}>
      <Group x={10} y={10} w={940} h={420} label="SELF-HOSTED DEPLOYMENT ARCHITECTURE" />
      <Node x={28} y={170} w={132} h={64} title="Teams & apps" sub="virtual key" />

      <Group x={186} y={40} w={520} h={372} label="KUBERNETES · k3d" solid />
      <Node x={206} y={74} w={206} h={64} title="LiteLLM gateway" sub="keys · limits · budgets" variant="accent" />
      <Store x={444} y={74} w={112} h={64} title="Postgres" sub="keys, spend" />
      <Node x={580} y={74} w={116} h={64} title="Argo CD" sub="syncs from Git" />
      <Node x={206} y={196} w={206} h={64} title="rag-service" sub="hybrid search · citations" />
      <Store x={444} y={196} w={112} h={64} title="Qdrant" sub="vectors" />
      <Node x={580} y={196} w={116} h={64} title="Prometheus" sub="+ Grafana, alerts" />
      <Node x={206} y={312} w={206} h={64} title="ollama-api" sub="chat · streaming" />
      <Caption x={206} y={400}>NAMESPACES · llm · gateway · monitoring · argocd</Caption>

      <Caption x={734} y={62}>MODELS · OPEN WEIGHTS</Caption>
      <Node x={734} y={74} w={196} h={72} title="vLLM · GPU node" sub={["GPU-node option:", "base model + LoRA"]} variant="dashed" />
      <Node x={734} y={196} w={196} h={72} title="Ollama · host GPU" sub={["llama3.2:3b", "nomic-embed-text"]} />

      <Edge id={id} d="M160 192 H178 V106 H204" />
      <Edge id={id} d="M160 212 H178 V228 H204" />
      <Edge id={id} d="M309 196 V140" />
      <EdgeLabel x={318} y={172}>LLM + embeddings</EdgeLabel>
      <Edge id={id} d="M412 106 H442" />
      <Edge id={id} d="M412 228 H442" />
      <Edge id={id} d="M309 74 V56 H716 V232 H732" variant="accent" />
      <EdgeLabel x={530} y={60} anchor="middle">model calls</EdgeLabel>
      <Edge id={id} d="M716 110 H732" variant="dashed" />
      <Edge id={id} d="M412 344 H832 V270" />
    </Svg>
  );
}

/** Tall layout for small screens. */
export function LlmPlatformTall({ instance, className }: DiagramProps) {
  const id = `${instance}-llm-tall`;
  return (
    <Svg id={id} viewBox="0 0 400 574" title={TITLE} description={DESC} className={className}>
      <Group x={6} y={6} w={388} h={562} label="SELF-HOSTED DEPLOYMENT" />
      <Node x={110} y={30} w={180} h={50} title="Teams & apps" sub="virtual key" />

      <Group x={18} y={100} w={364} h={340} label="KUBERNETES · k3d" solid />
      <Node x={36} y={130} w={172} h={58} title="LiteLLM gateway" sub="keys · limits · budgets" variant="accent" />
      <Store x={228} y={130} w={138} h={58} title="Postgres" sub="keys, spend" />
      <Node x={36} y={222} w={172} h={58} title="rag-service" sub="hybrid search · citations" />
      <Store x={228} y={222} w={138} h={58} title="Qdrant" sub="vectors" />
      <Node x={36} y={314} w={172} h={58} title="ollama-api" sub="chat · streaming" />
      <Node x={228} y={314} w={138} h={50} title="Argo CD" sub="syncs from Git" />
      <Node x={228} y={374} w={138} h={52} title="Prometheus" sub="+ Grafana, alerts" />

      <Caption x={30} y={468}>MODELS · OPEN WEIGHTS</Caption>
      <Node x={36} y={480} w={172} h={68} title="Ollama · host GPU" sub={["llama3.2:3b", "nomic-embed-text"]} />
      <Node x={228} y={480} w={138} h={68} title="vLLM · GPU node" sub={["base model +", "LoRA adapter"]} variant="dashed" />

      <Edge id={id} d="M160 80 V128" />
      <Edge id={id} d="M110 55 H27 V251 H34" />
      <Edge id={id} d="M122 222 V190" />
      <EdgeLabel x={130} y={210}>LLM + embed</EdgeLabel>
      <Edge id={id} d="M208 159 H226" />
      <Edge id={id} d="M208 251 H226" />
      <Edge id={id} d="M122 372 V478" />
      <Edge id={id} d="M208 176 H218 V245 A6 6 0 0 1 218 257 V514 H210" variant="accent" />
      <Edge id={id} d="M218 514 H226" variant="dashed" />
    </Svg>
  );
}

const OVERVIEW_TITLE = "Private LLM Platform, simplified";
const OVERVIEW_DESC =
  "Self-hosted deployment: teams and apps call a LiteLLM gateway with virtual keys, or a RAG service that searches Qdrant and calls models through the gateway. Both run on Kubernetes (k3d), synced by Argo CD and monitored with Prometheus and Grafana. The gateway sends model calls to Ollama serving Llama 3.2 3B, or optionally to vLLM with a LoRA adapter on a GPU node. Separately, free Kaggle T4 GPUs were used only for experiments: the vLLM benchmark and QLoRA training.";

/** Simplified overview for the homepage: wide layout. */
export function LlmOverviewWide({ instance, className }: DiagramProps) {
  const id = `${instance}-llmo-wide`;
  return (
    <Svg id={id} viewBox="0 0 560 306" title={OVERVIEW_TITLE} description={OVERVIEW_DESC} className={className}>
      <Group x={6} y={6} w={548} h={232} label="SELF-HOSTED DEPLOYMENT ARCHITECTURE" />
      <Node x={20} y={98} w={108} h={56} title="Teams & apps" sub="virtual keys" />

      <Group x={150} y={36} w={234} h={188} label="KUBERNETES · k3d" solid />
      <Node x={166} y={62} w={202} h={52} title="LiteLLM gateway" sub="keys · limits · budgets" variant="accent" />
      <Node x={166} y={144} w={202} h={52} title="RAG service" sub="hybrid search · Qdrant" />
      <Caption x={166} y={214}>ARGO CD · PROMETHEUS · GRAFANA</Caption>

      <Caption x={404} y={56}>OPEN-WEIGHT MODELS</Caption>
      <Node x={404} y={66} w={136} h={52} title="Ollama" sub="Llama 3.2 3B" />
      <Node x={404} y={144} w={136} h={52} title="vLLM + LoRA" sub="GPU-node option" variant="dashed" />

      <Edge id={id} d="M128 118 H140 V88 H164" />
      <Edge id={id} d="M128 134 H140 V170 H164" />
      <Edge id={id} d="M267 144 V116" />
      <EdgeLabel x={275} y={134}>LLM calls</EdgeLabel>
      <Edge id={id} d="M368 88 H402" variant="accent" />
      <Edge id={id} d="M368 100 H388 V170 H402" variant="dashed" />

      <Node x={6} y={252} w={548} h={48} title="Kaggle T4 · free GPU, outside the deployment" sub="experiments only: vLLM benchmark · QLoRA training" variant="dashed" />
    </Svg>
  );
}

/** Simplified overview for the homepage: tall layout for small screens. */
export function LlmOverviewTall({ instance, className }: DiagramProps) {
  const id = `${instance}-llmo-tall`;
  return (
    <Svg id={id} viewBox="0 0 320 468" title={OVERVIEW_TITLE} description={OVERVIEW_DESC} className={className}>
      <Group x={4} y={4} w={312} h={384} label="SELF-HOSTED DEPLOYMENT" />
      <Node x={90} y={30} w={140} h={46} title="Teams & apps" sub="virtual keys" />

      <Group x={16} y={96} w={288} h={186} label="KUBERNETES · k3d" solid />
      <Node x={32} y={122} w={256} h={48} title="LiteLLM gateway" sub="keys · limits · budgets" variant="accent" />
      <Node x={32} y={198} w={256} h={48} title="RAG service" sub="hybrid search · Qdrant" />
      <Caption x={32} y={270}>ARGO CD · PROMETHEUS · GRAFANA</Caption>

      <Node x={16} y={314} w={138} h={58} title="Ollama" sub={["Llama 3.2 3B", "open weights"]} />
      <Node x={166} y={314} w={138} h={58} title="vLLM + LoRA" sub={["GPU-node", "option"]} variant="dashed" />

      <Edge id={id} d="M160 76 V120" />
      <Edge id={id} d="M230 53 H296 V222 H290" />
      <Edge id={id} d="M100 198 V172" />
      <EdgeLabel x={108} y={190}>LLM calls</EdgeLabel>
      <Edge id={id} d="M32 146 H24 V312" variant="accent" />
      <Edge id={id} d="M24 296 H235 V312" variant="dashed" />

      <Node x={4} y={402} w={312} h={60} title="Kaggle T4 · free GPU" sub={["outside the deployment, experiments only:", "vLLM benchmark · QLoRA training"]} variant="dashed" />
    </Svg>
  );
}

export const llmOverviewSummary = [
  "Self-hosted deployment on Kubernetes (k3d): a LiteLLM gateway with per-team virtual keys, limits and budgets, and a RAG service with hybrid search over Qdrant.",
  "The gateway sends model calls to Ollama serving Llama 3.2 3B; vLLM with a LoRA adapter on a GPU node is the prepared alternative.",
  "Argo CD syncs the apps from Git; Prometheus and Grafana monitor them.",
  "Free Kaggle T4 GPUs, outside the deployment, were used only for experiments: the vLLM benchmark and QLoRA training.",
];

export const llmPlatformSummary = [
  "Teams and apps call the LiteLLM gateway (per-team key, rate limits, budget) or the RAG service.",
  "The gateway records keys and spend in Postgres and forwards model calls to Ollama on the host GPU. vLLM with the LoRA adapter on a GPU node is the prepared alternative; it was benchmarked on Kaggle T4s, not run in the local cluster.",
  "rag-service stores vectors in Qdrant and calls the LLM and the embedding model through the gateway.",
  "ollama-api calls Ollama directly.",
  "Argo CD syncs all apps from Git; Prometheus, Grafana and Alertmanager monitor the services.",
];
