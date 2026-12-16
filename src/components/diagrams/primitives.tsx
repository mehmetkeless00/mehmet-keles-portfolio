import type { ReactNode } from "react";

// Small SVG building blocks for the architecture diagrams. Colors come from
// CSS classes in globals.css, so every diagram follows the active theme.

export type DiagramProps = {
  /** Unique per rendered instance; used for SVG ids. */
  instance: string;
  className?: string;
};

export function Svg({
  id,
  viewBox,
  title,
  description,
  className,
  children,
}: {
  id: string;
  viewBox: string;
  title: string;
  description: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <svg
      viewBox={viewBox}
      role="img"
      aria-labelledby={`${id}-title ${id}-desc`}
      className={className ?? "h-auto w-full"}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title id={`${id}-title`}>{title}</title>
      <desc id={`${id}-desc`}>{description}</desc>
      <defs>
        {(
          [
            ["arrow", "dg-arrow"],
            ["arrow-muted", "dg-arrow-muted"],
            ["arrow-accent", "dg-arrow-accent"],
          ] as const
        ).map(([name, cls]) => (
          <marker
            key={name}
            id={`${id}-${name}`}
            viewBox="0 0 8 8"
            refX="7"
            refY="4"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M0 0.8 L7.2 4 L0 7.2 Z" className={cls} />
          </marker>
        ))}
      </defs>
      {children}
    </svg>
  );
}

type NodeVariant = "default" | "accent" | "dashed";

export function Node({
  x,
  y,
  w,
  h,
  title,
  sub,
  variant = "default",
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string | string[];
  variant?: NodeVariant;
}) {
  const subs = sub === undefined ? [] : Array.isArray(sub) ? sub : [sub];
  const cx = x + w / 2;
  const blockHeight = 14 + subs.length * 13;
  const top = y + h / 2 - blockHeight / 2;
  const cls = variant === "accent" ? "dg-node-accent" : variant === "dashed" ? "dg-node-dashed" : "dg-node";
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={6} className={cls} />
      <text x={cx} y={top + 11} textAnchor="middle" className="dg-title">
        {title}
      </text>
      {subs.map((line, i) => (
        <text key={line} x={cx} y={top + 11 + 15 + i * 13} textAnchor="middle" className="dg-sub">
          {line}
        </text>
      ))}
    </g>
  );
}

/** A database / store drawn as a cylinder. */
export function Store({
  x,
  y,
  w,
  h,
  title,
  sub,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string | string[];
}) {
  const e = 5;
  const rx = w / 2;
  const subs = sub === undefined ? [] : Array.isArray(sub) ? sub : [sub];
  const cx = x + w / 2;
  const blockHeight = 14 + subs.length * 13;
  const top = y + e + (h - e) / 2 - blockHeight / 2;
  return (
    <g>
      <path
        d={`M${x} ${y + e} A${rx} ${e} 0 0 1 ${x + w} ${y + e} V${y + h - e} A${rx} ${e} 0 0 1 ${x} ${y + h - e} Z`}
        className="dg-node"
      />
      <path d={`M${x} ${y + e} A${rx} ${e} 0 0 0 ${x + w} ${y + e}`} className="dg-node" fill="none" />
      <text x={cx} y={top + 11} textAnchor="middle" className="dg-title">
        {title}
      </text>
      {subs.map((line, i) => (
        <text key={line} x={cx} y={top + 11 + 15 + i * 13} textAnchor="middle" className="dg-sub">
          {line}
        </text>
      ))}
    </g>
  );
}

export function Group({
  x,
  y,
  w,
  h,
  label,
  solid,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  solid?: boolean;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} className={solid ? "dg-group-solid" : "dg-group"} />
      <text x={x + 12} y={y + 17} className="dg-group-label">
        {label}
      </text>
    </g>
  );
}

type EdgeVariant = "default" | "dashed" | "accent" | "plain";

/** A connector path. `arrow` adds an arrowhead at the end. */
export function Edge({
  id,
  d,
  variant = "default",
  arrow = true,
}: {
  id: string;
  d: string;
  variant?: EdgeVariant;
  arrow?: boolean;
}) {
  const cls =
    variant === "dashed" ? "dg-edge-dashed" : variant === "accent" ? "dg-edge-accent" : "dg-edge";
  const marker =
    variant === "dashed" ? "arrow-muted" : variant === "accent" ? "arrow-accent" : "arrow";
  return <path d={d} className={cls} markerEnd={arrow && variant !== "plain" ? `url(#${id}-${marker})` : undefined} />;
}

export function EdgeLabel({
  x,
  y,
  children,
  anchor = "start",
}: {
  x: number;
  y: number;
  children: string;
  anchor?: "start" | "middle" | "end";
}) {
  const width = children.length * 6.1 + 8;
  const left = anchor === "start" ? x - 4 : anchor === "middle" ? x - width / 2 : x - width + 4;
  return (
    <g>
      <rect x={left} y={y - 10} width={width} height={14} rx={2} className="dg-edge-label-bg" />
      <text x={x} y={y} textAnchor={anchor} className="dg-edge-label">
        {children}
      </text>
    </g>
  );
}

export function Caption({ x, y, children, anchor = "start" }: { x: number; y: number; children: string; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} textAnchor={anchor} className="dg-group-label">
      {children}
    </text>
  );
}
