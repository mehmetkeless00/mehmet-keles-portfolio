import { Caption, Edge, EdgeLabel, Group, Node, Store, Svg, type DiagramProps } from "./primitives";

const TITLE = "Private LLM Platform architecture";
const DESC =
  "Inside the company network, teams call a LiteLLM gateway and a RAG service running in a k3d Kubernetes cluster. The gateway stores keys and spend in Postgres and sends model calls to Ollama on the host GPU, or to vLLM with a LoRA adapter on a GPU node. The RAG service stores vectors in Qdrant and calls models through the gateway. ollama-api calls Ollama directly. Argo CD syncs every app from Git; Prometheus and Grafana monitor the services.";

/** Wide layout for large screens. */
export function LlmPlatformWide({ instance, className }: DiagramProps) {
  const id = `${instance}-llm-wide`;
  return (
    <Svg id={id} viewBox="0 0 960 440" title={TITLE} description={DESC} className={className}>
      <Group x={10} y={10} w={940} h={420} label="COMPANY NETWORK · NO DATA LEAVES" />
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
      <Node x={734} y={74} w={196} h={72} title="vLLM · GPU node" sub={["base model +", "real-estate LoRA"]} variant="dashed" />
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
      <Group x={6} y={6} w={388} h={562} label="COMPANY NETWORK" />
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

export const llmPlatformSummary = [
  "Teams and apps call the LiteLLM gateway (per-team key, rate limits, budget) or the RAG service.",
  "The gateway records keys and spend in Postgres and forwards model calls to Ollama on the host GPU, or to vLLM with the LoRA adapter on a GPU node.",
  "rag-service stores vectors in Qdrant and calls the LLM and the embedding model through the gateway.",
  "ollama-api calls Ollama directly.",
  "Argo CD syncs all apps from Git; Prometheus, Grafana and Alertmanager monitor the services.",
];
