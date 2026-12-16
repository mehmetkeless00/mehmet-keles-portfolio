import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Numbered section heading: a mono label line with a hairline, then the
 * heading itself. Used for every homepage section.
 */
export function SectionHeading({
  id,
  number,
  label,
  title,
  aside,
  compact,
  className,
}: {
  id: string;
  number: string;
  label: string;
  title: ReactNode;
  aside?: ReactNode;
  /** Renders the title inside the label row (saves vertical space). */
  compact?: boolean;
  className?: string;
}) {
  if (compact) {
    return (
      <div className={cn("mb-8 flex items-center gap-3", className)}>
        <span className="label tabular text-accent">§ {number}</span>
        <h2 id={id} className="label text-fg">
          {title}
        </h2>
        <span className="h-px flex-1 bg-line" aria-hidden="true" />
        {aside ? <span className="label hidden sm:inline">{aside}</span> : null}
      </div>
    );
  }
  return (
    <div className={cn("mb-10 sm:mb-14", className)}>
      <div className="flex items-center gap-3">
        <span className="label tabular text-accent">§ {number}</span>
        <span className="label">{label}</span>
        <span className="h-px flex-1 bg-line" aria-hidden="true" />
        {aside ? <span className="label hidden sm:inline">{aside}</span> : null}
      </div>
      <h2
        id={id}
        className="mt-5 max-w-3xl text-[1.75rem] font-semibold leading-[1.15] tracking-[-0.03em] text-fg sm:text-[2.25rem]"
      >
        {title}
      </h2>
    </div>
  );
}
