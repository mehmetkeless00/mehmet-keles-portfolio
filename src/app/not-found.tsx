import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/content/projects";
import { ButtonLink } from "@/components/ui/links";
import { ArrowRight } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist. Go back to Mehmet Keleş's portfolio.",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section aria-labelledby="nf-heading" className="frame rails">
      <div className="py-24 sm:py-32">
        <p className="label tabular text-accent">Error 404</p>
        <h1 id="nf-heading" className="mt-5 text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.04em] text-fg sm:text-[3.5rem]">
          This page doesn&apos;t exist.
        </h1>
        <p className="mt-5 max-w-[48ch] text-[1.0625rem] leading-relaxed text-fg-2">
          The link may be outdated or mistyped. The projects are all one click away:
        </p>
        <ul className="mt-8 max-w-xl border-t border-line">
          {projects.map((p) => (
            <li key={p.slug} className="border-b border-line">
              <Link href={`/projects/${p.slug}`} className="group flex items-center justify-between gap-4 py-4">
                <span className="flex items-baseline gap-4">
                  <span className="tabular font-mono text-xs text-accent">{p.index}</span>
                  <span className="text-base font-medium text-fg transition-colors group-hover:text-accent">{p.name}</span>
                </span>
                <ArrowRight className="size-4 text-muted transition-transform group-hover:translate-x-0.5" />
              </Link>
            </li>
          ))}
        </ul>
        <ButtonLink href="/" variant="primary" className="mt-10">
          Go to the homepage
        </ButtonLink>
      </div>
    </section>
  );
}
