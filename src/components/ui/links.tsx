import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { ArrowUpRight } from "./icons";

type ButtonVariant = "primary" | "secondary" | "ghost";

const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors duration-150 h-10 px-4 whitespace-nowrap";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-fg text-bg hover:bg-accent hover:text-accent-fg",
  secondary: "border border-line-strong bg-bg-raised text-fg hover:border-fg",
  ghost: "text-fg-2 hover:text-fg px-2",
};

export function ButtonLink({
  href,
  variant = "secondary",
  external,
  className,
  children,
  ...rest
}: {
  href: string;
  variant?: ButtonVariant;
  external?: boolean;
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<"a">, "href" | "className" | "children">) {
  const classes = cn(buttonBase, variants[variant], className);
  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  if (href.startsWith("mailto:") || href.endsWith(".pdf")) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}

/** Inline text link to an external site, with a small arrow. */
export function ExternalLink({
  href,
  children,
  className,
  showIcon = true,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  showIcon?: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("group inline-flex items-center gap-1", className)}
    >
      {children}
      {showIcon ? (
        <ArrowUpRight className="size-3.5 shrink-0 transition-transform duration-150 group-hover:-translate-y-px group-hover:translate-x-px" />
      ) : null}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
