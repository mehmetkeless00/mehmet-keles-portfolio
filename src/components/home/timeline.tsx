import type { ReactNode } from "react";
import { RangeSeparator } from "@/components/project/bits";

/**
 * Shared row layout for Experience and Education: dates on the left,
 * the entry's name in the middle, short points on the right.
 */
export function TimelineRow({
  start,
  startISO,
  end,
  endISO,
  heading,
  sub,
  location,
  children,
}: {
  start: string;
  startISO: string;
  end?: string;
  endISO?: string;
  heading: ReactNode;
  sub: ReactNode;
  location: string;
  children: ReactNode;
}) {
  return (
    <li className="grid gap-3 border-b border-line py-6 md:grid-cols-12 md:gap-8 md:py-7">
      <p className="tabular font-mono text-[0.8125rem] text-muted md:col-span-3 md:pt-1">
        <time dateTime={startISO}>{start}</time>
        {end ? (
          <>
            <RangeSeparator symbol="–" className="mx-1.5" />
            <time dateTime={endISO}>{end}</time>
          </>
        ) : null}
      </p>
      <div className="md:col-span-4">
        <h3 className="text-[1.0625rem] font-semibold leading-snug tracking-[-0.015em] text-fg">{heading}</h3>
        <p className="mt-1 text-[0.9375rem] leading-snug text-fg-2">{sub}</p>
        <p className="label mt-1.5">{location}</p>
      </div>
      <div className="md:col-span-5">{children}</div>
    </li>
  );
}

/** Short points with an accent hairline marker. */
export function PointList({ children }: { children: ReactNode }) {
  return <ul className="space-y-2">{children}</ul>;
}

export function Point({ children }: { children: ReactNode }) {
  return (
    <li className="grid grid-cols-[0.875rem_1fr] gap-2 text-[0.9375rem] leading-relaxed text-fg-2">
      <span aria-hidden="true" className="mt-[0.72em] block h-px w-2 bg-accent" />
      <span>{children}</span>
    </li>
  );
}
