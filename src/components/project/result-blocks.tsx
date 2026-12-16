import Image from "next/image";
import type { ImageAsset, ResultBlock } from "@/content/types";
import { cn } from "@/lib/cn";
import { HighlightValue } from "./bits";

export function ProjectImage({ image, sizes = "(min-width: 1024px) 760px, 100vw" }: { image: ImageAsset; sizes?: string }) {
  return (
    <figure>
      <div className="crop">
        <div className="overflow-hidden rounded-[3px] border border-line bg-surface">
          <Image src={image.src} width={image.width} height={image.height} alt={image.alt} sizes={sizes} className="h-auto w-full" />
        </div>
      </div>
      <figcaption className="mt-3.5 flex flex-col gap-1.5 text-[0.8125rem] leading-relaxed text-muted sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        {image.caption ? <span>{image.caption}</span> : <span />}
        <a
          href={image.src}
          target="_blank"
          rel="noopener"
          className="label shrink-0 py-1 text-muted transition-colors duration-150 hover:text-accent sm:py-0"
        >
          Full size<span className="sr-only"> image (opens in a new tab)</span> ↗
        </a>
      </figcaption>
    </figure>
  );
}

function Comparison({ block }: { block: Extract<ResultBlock, { type: "comparison" }> }) {
  return (
    <figure className="border-t border-fg/80 pt-5">
      <figcaption>
        <p className="text-base font-semibold tracking-[-0.01em] text-fg">{block.title}</p>
        <p className="mt-1.5 text-[0.875rem] leading-relaxed text-muted">{block.description}</p>
      </figcaption>
      <ul className="mt-6 space-y-4">
        {block.rows.map((row) => (
          <li key={row.label} className="grid grid-cols-1 gap-2 sm:grid-cols-[11rem_minmax(0,1fr)] sm:items-center sm:gap-5">
            <span className={cn("text-[0.875rem]", row.emphasis ? "font-medium text-fg" : "text-fg-2")}>{row.label}</span>
            <span className="flex items-center gap-3">
              <span className="relative h-7 flex-1 overflow-hidden rounded-[2px] bg-surface" aria-hidden="true">
                <span
                  className={cn("absolute inset-y-0 left-0 rounded-[2px]", row.emphasis ? "bg-accent" : "bg-line-strong")}
                  style={{ width: `${Math.max(row.value, 0.8)}%` }}
                />
              </span>
              <span
                className={cn(
                  "tabular w-[7.5rem] shrink-0 text-right font-mono text-[0.8125rem]",
                  row.emphasis ? "font-medium text-fg" : "text-fg-2",
                )}
              >
                {row.display}
              </span>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-5 flex items-center justify-between gap-4 text-[0.75rem] text-muted">
        <span className="label">{block.lowerIsBetter ? "Lower is better" : "Higher is better"}</span>
        <span className="label">{block.scale ?? "Scale 0–100%"}</span>
      </p>
      <p className="mt-3 text-[0.8125rem] leading-relaxed text-muted">{block.footnote}</p>
    </figure>
  );
}

export function ResultBlocks({ blocks }: { blocks: ResultBlock[] }) {
  return (
    <div className="space-y-12">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "text":
            return (
              <div key={i}>
                {block.title ? (
                  <h3 className="text-base font-semibold tracking-[-0.01em] text-fg">{block.title}</h3>
                ) : null}
                <div className={cn("prose-body text-[1rem] leading-[1.7] text-fg-2", block.title && "mt-3")}>
                  {block.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
            );
          case "stats":
            return (
              <div key={i}>
                {block.title ? <h3 className="label mb-4">{block.title}</h3> : null}
                <dl className="grid grid-cols-2 gap-px overflow-hidden border-y border-line bg-line">
                  {block.items.map((item) => (
                    <div key={item.label} className="flex flex-col-reverse gap-2 bg-bg py-5 pr-4 odd:pl-0 even:pl-5">
                      <dt className="text-[0.8125rem] leading-snug text-muted">{item.label}</dt>
                      <dd className="text-[1.75rem] font-semibold leading-none tracking-[-0.03em] text-fg">
                        <HighlightValue value={item.value} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            );
          case "comparison":
            return <Comparison key={i} block={block} />;
          case "callout":
            return (
              <aside key={i} className="border-l-2 border-accent bg-accent-soft px-5 py-4">
                <p className="text-[0.875rem] font-semibold text-fg">{block.title}</p>
                <p className="mt-1.5 text-[0.875rem] leading-relaxed text-fg-2">{block.body}</p>
              </aside>
            );
          case "image":
            return <ProjectImage key={i} image={block.image} />;
        }
      })}
    </div>
  );
}
