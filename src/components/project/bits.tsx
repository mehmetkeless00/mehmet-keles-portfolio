import type { Highlight, Project } from "@/content/types";
import { cn } from "@/lib/cn";

/**
 * A separator that reads as "to" for screen readers but copies as the
 * visible symbol, so selected text is "87.5% → 93.8%", not "→ to".
 */
export function RangeSeparator({ symbol = "→", className }: { symbol?: string; className?: string }) {
  return (
    <span role="img" aria-label="to" className={className}>
      {symbol}
    </span>
  );
}

/** Renders "87.5% → 93.8%": accent arrow, and the result in accent. */
export function HighlightValue({ value, className }: { value: string; className?: string }) {
  const parts = value.split("→").map((p) => p.trim());
  return (
    <span className={cn("tabular", className)}>
      {parts.map((part, i) => (
        <span key={part} className={i > 0 && i === parts.length - 1 ? "text-accent" : undefined}>
          {i > 0 ? <RangeSeparator className="mx-[0.18em] text-accent" /> : null}
          {part}
        </span>
      ))}
    </span>
  );
}

export function HighlightList({
  items,
  layout = "row",
  className,
}: {
  items: Highlight[];
  /** "row": side by side from sm up. "stack": one per line. */
  layout?: "row" | "stack";
  className?: string;
}) {
  if (layout === "stack") {
    return (
      <dl className={cn("divide-y divide-line border-y border-line", className)}>
        {items.map((h) => (
          <div key={h.label} className="flex flex-col-reverse gap-1.5 py-3.5">
            <dt className="text-[0.8125rem] leading-snug text-muted">{h.label}</dt>
            <dd className="text-[1.5rem] font-semibold leading-none tracking-[-0.03em] text-fg sm:text-[1.625rem]">
              <HighlightValue value={h.value} />
            </dd>
          </div>
        ))}
      </dl>
    );
  }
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
