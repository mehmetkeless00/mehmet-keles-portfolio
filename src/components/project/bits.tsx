import type { Highlight, Project } from "@/content/types";
import { cn } from "@/lib/cn";

/** Renders "87.5% → 93.8%" with an accent-coloured arrow. */
export function HighlightValue({ value, className }: { value: string; className?: string }) {
  const parts = value.split("→").map((p) => p.trim());
  return (
    <span className={cn("tabular", className)}>
      {parts.map((part, i) => (
        <span key={part}>
          {i > 0 ? (
            <>
              <span className="mx-[0.18em] text-accent" aria-hidden="true">
                →
              </span>
              <span className="sr-only"> to </span>
            </>
          ) : null}
          {part}
        </span>
      ))}
    </span>
  );
}

export function HighlightList({ items, className }: { items: Highlight[]; className?: string }) {
  return (
    <dl
      className={cn(
        "grid gap-px overflow-hidden border-y border-line bg-line",
        items.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2",
        className,
      )}
    >
      {items.map((h) => (
        <div key={h.label} className="flex flex-col-reverse gap-1.5 bg-bg py-4 sm:gap-2 sm:px-5 sm:py-5 sm:first:pl-0">
          <dt className="text-[0.8125rem] leading-snug text-muted">{h.label}</dt>
          <dd className="text-[1.625rem] font-semibold leading-none tracking-[-0.03em] text-fg sm:text-[1.75rem]">
            <HighlightValue value={h.value} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function StatusList({ status, className }: { status: Project["status"]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-x-4 gap-y-1.5", className)}>
      {status.map((s) => (
        <li key={s.label} className="label inline-flex items-center gap-2 text-fg-2">
          <span
            aria-hidden="true"
            className={cn(
              "inline-block size-1.5 rounded-full",
              s.tone === "live" && "bg-live",
              s.tone === "progress" && "bg-progress",
              s.tone === "neutral" && "bg-muted",
            )}
          />
          {s.label}
        </li>
      ))}
    </ul>
  );
}

export function TechList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-x-1.5 gap-y-1 font-mono text-[0.75rem] text-fg-2", className)}>
      {items.map((item, i) => (
        <li key={item} className="inline-flex items-center gap-1.5">
          {i > 0 ? (
            <span className="text-line-strong" aria-hidden="true">
              /
            </span>
          ) : null}
          {item}
        </li>
      ))}
    </ul>
  );
}
