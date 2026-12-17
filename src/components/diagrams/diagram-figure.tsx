import type { DiagramId } from "@/content/types";
import { cn } from "@/lib/cn";
import {
  LlmOverviewTall,
  LlmOverviewWide,
  LlmPlatformTall,
  LlmPlatformWide,
  llmOverviewSummary,
  llmPlatformSummary,
} from "./llm-platform";
import {
  ApplyPilotPipeline,
  FitFlowEngine,
  RagPipeline,
  ThesisGitOps,
  applyPilotSummary,
  fitFlowSummary,
  ragSummary,
  thesisSummary,
} from "./pipelines";

const summaries: Record<DiagramId, string[]> = {
  "llm-platform": llmPlatformSummary,
  "llm-overview": llmOverviewSummary,
  "rag-pipeline": ragSummary,
  "applypilot-pipeline": applyPilotSummary,
  "fitflow-engine": fitFlowSummary,
  "thesis-gitops": thesisSummary,
};

/** Renders only the SVG for a diagram (no frame or caption). */
export function DiagramArt({ id, instance }: { id: DiagramId; instance: string }) {
  switch (id) {
    case "llm-platform":
      return (
        <>
          <LlmPlatformWide instance={instance} className="hidden h-auto w-full lg:block" />
          <LlmPlatformTall instance={instance} className="mx-auto block h-auto w-full max-w-[440px] lg:hidden" />
        </>
      );
    case "llm-overview":
      return (
        <>
          <LlmOverviewWide instance={instance} className="mx-auto hidden h-auto w-full max-w-[640px] sm:block" />
          <LlmOverviewTall instance={instance} className="mx-auto block h-auto w-full max-w-[400px] sm:hidden" />
        </>
      );
    case "rag-pipeline":
      return <RagPipeline instance={instance} className="mx-auto block h-auto w-full max-w-[460px]" />;
    case "applypilot-pipeline":
      return <ApplyPilotPipeline instance={instance} className="mx-auto block h-auto w-full max-w-[460px]" />;
    case "fitflow-engine":
      return <FitFlowEngine instance={instance} className="mx-auto block h-auto w-full max-w-[460px]" />;
    case "thesis-gitops":
      return <ThesisGitOps instance={instance} className="mx-auto block h-auto w-full max-w-[420px]" />;
  }
}

/** A framed diagram with caption and an accessible text version. */
export function DiagramFigure({
  id,
  instance,
  caption,
  className,
}: {
  id: DiagramId;
  instance: string;
  caption?: string;
  className?: string;
}) {
  return (
    <figure className={cn(className)}>
      <div className="crop">
        <div className="paper rounded-[3px] border border-line p-4 sm:p-6 lg:p-8">
          <DiagramArt id={id} instance={instance} />
        </div>
      </div>
      <figcaption className="mt-4 flex flex-col gap-2 text-[0.8125rem] leading-relaxed text-muted sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        {caption ? <span>{caption}</span> : <span />}
        <details className="group shrink-0 sm:text-right">
          <summary className="cursor-pointer list-none font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-fg-2 hover:text-fg [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">Diagram as text +</span>
            <span className="hidden group-open:inline">Hide text −</span>
          </summary>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-left text-[0.8125rem] text-fg-2 sm:max-w-md">
            {summaries[id].map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </details>
      </figcaption>
    </figure>
  );
}
