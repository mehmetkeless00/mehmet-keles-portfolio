import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { getAdjacentProjects, getProject, projects } from "@/content/projects";
import { DiagramFigure } from "@/components/diagrams/diagram-figure";
import { StatusList } from "@/components/project/bits";
import { ProjectCover } from "@/components/project/project-cover";
import { ProjectLinks } from "@/components/project/project-links";
import { Contact } from "@/components/layout/contact";
import { ResultBlocks } from "@/components/project/result-blocks";
import { SecurityReview } from "@/components/project/security-review";
import { ArrowLeft, ArrowRight } from "@/components/ui/icons";
import { jsonLdString, sourceCodeJsonLd } from "@/lib/structured-data";

/**
 * The whole page must come from static output. With Partial Prefetching an
 * unlisted slug would otherwise stream the shell with a 200 before notFound()
 * runs; with 'navigation' the first request waits for the full render, so
 * unknown slugs get a real 404.
 */
export const ensureStatic = "navigation";

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const url = `/projects/${project.slug}`;
  return {
    title: project.seo.title,
    description: project.seo.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: `${project.seo.title} · Mehmet Keleş`,
      description: project.seo.description,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.seo.title} · Mehmet Keleş`,
      description: project.seo.description,
    },
  };
}

const allSections = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "The problem" },
  { id: "built", label: "What I built" },
  { id: "how-it-works", label: "How it works" },
  { id: "decisions", label: "Key decisions" },
  { id: "results", label: "Results & evaluation" },
  { id: "security", label: "Security review" },
  { id: "limitations", label: "Limitations" },
  { id: "stack", label: "Technology stack" },
] as const;

type SectionId = (typeof allSections)[number]["id"];

function Section({ id, index, title, children }: { id: string; index: number; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-24 border-t border-line pt-8">
      <div className="flex items-baseline gap-3">
        <span className="label tabular text-accent">{String(index).padStart(2, "0")}</span>
        <h2 id={`${id}-heading`} className="text-[1.375rem] font-semibold tracking-[-0.025em] text-fg sm:text-[1.5rem]">
          {title}
        </h2>
      </div>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const cs = project.caseStudy;
  const { previous, next } = getAdjacentProjects(project.slug);
  const coverIsDiagram = project.cover.kind === "diagram";
  const workDiagram = coverIsDiagram && cs.secondaryDiagram ? cs.secondaryDiagram : cs.diagram;
  // Optional sections are left out of the outline; numbering stays consecutive.
  const sections = allSections.filter((s) => s.id !== "security" || cs.security);
  const n = (id: SectionId) => sections.findIndex((s) => s.id === id) + 1;

  return (
    <>
      <article>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(sourceCodeJsonLd(project)) }} />

        <header className="frame rails">
          <div className="pb-8 pt-8 sm:pb-12 sm:pt-12">
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-2 text-[0.8125rem] text-muted">
                <li>
                  <Link href="/#projects" className="link-underline hover:text-fg">
                    Projects
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-fg-2">
                  {project.name}
                </li>
              </ol>
            </nav>

            <p className="label mt-8">
              <span className="text-accent">Case study {project.index}</span>
              <span className="mx-2">·</span>
              {project.category}
            </p>
            <h1 className="mt-4 text-[2.5rem] font-semibold leading-[1.02] tracking-[-0.045em] text-fg sm:text-[4rem]">
              {project.name}
            </h1>
            <p className="mt-6 max-w-[62ch] text-[1.125rem] leading-[1.6] text-fg-2 sm:text-[1.25rem]">{project.description}</p>

            <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <ProjectLinks project={project} showCaseStudy={false} />
              <StatusList status={project.status} />
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden border-y border-line bg-line md:grid-cols-4">
              {cs.facts.map((fact) => (
                <div key={fact.label} className="bg-bg py-4 pr-4 md:px-5 md:first:pl-0 [&:nth-child(even)]:pl-4 md:[&:nth-child(even)]:pl-5">
                  <dt className="label">{fact.label}</dt>
                  <dd className="mt-1.5 text-[0.9375rem] leading-snug text-fg">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </header>

        <div className="frame rails">
          {project.cover.kind === "diagram" ? (
            <DiagramFigure id={project.cover.id} instance="case-cover" caption={cs.diagram.caption} />
          ) : (
            <ProjectCover project={project} instance="case-cover" priority />
          )}
        </div>

        <div className="frame rails">
          <div className="grid gap-12 py-12 sm:py-16 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-16">
            <nav aria-label="On this page" className="hidden lg:block">
              <div className="sticky top-24">
                <p className="label">On this page</p>
                <ol className="mt-4 space-y-2.5 border-l border-line">
                  {sections.map((s, i) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`} className="-ml-px flex gap-3 border-l border-transparent pl-4 text-[0.8125rem] text-muted transition-colors hover:border-fg hover:text-fg">
                        <span className="tabular font-mono text-[0.6875rem] leading-5">{String(i + 1).padStart(2, "0")}</span>
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </nav>

            <div className="min-w-0 max-w-[46rem] space-y-14">
              <Section id="overview" index={n("overview")} title="Overview">
                <div className="prose-body text-[1.0625rem] leading-[1.7] text-fg-2">
                  {cs.overview.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </Section>

              <Section id="problem" index={n("problem")} title="The problem">
                <div className="prose-body text-[1.0625rem] leading-[1.7] text-fg-2">
                  {cs.problem.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </Section>

              <Section id="built" index={n("built")} title="What I built">
                <ul className="space-y-3.5">
                  {cs.built.map((item) => (
                    <li key={item} className="grid grid-cols-[1rem_1fr] gap-2 text-[1rem] leading-[1.65] text-fg-2">
                      <span aria-hidden="true" className="mt-[0.7em] block h-px w-2.5 bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Section>

              <Section id="how-it-works" index={n("how-it-works")} title="How it works">
                <p className="text-[1.0625rem] leading-[1.7] text-fg-2">{cs.howItWorks.intro}</p>
                <ol className="mt-6 border-t border-line">
                  {cs.howItWorks.steps.map((step, i) => (
                    <li key={step.title} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[2.5rem_11rem_minmax(0,1fr)] sm:gap-4">
                      <span className="tabular font-mono text-[0.75rem] text-accent sm:pt-0.5">{String(i + 1).padStart(2, "0")}</span>
                      <span className="text-[0.9375rem] font-medium text-fg">{step.title}</span>
                      <span className="text-[0.9375rem] leading-relaxed text-fg-2">{step.body}</span>
                    </li>
                  ))}
                </ol>
                <DiagramFigure id={workDiagram.id} instance="case-work" caption={workDiagram.caption} className="mt-10" />
              </Section>

              <Section id="decisions" index={n("decisions")} title="Key decisions">
                <div className="space-y-10">
                  {cs.decisions.map((d, i) => (
                    <div key={d.title}>
                      <h3 className="flex gap-3 text-[1.0625rem] font-semibold leading-snug tracking-[-0.015em] text-fg">
                        <span className="tabular pt-0.5 font-mono text-[0.75rem] font-normal text-muted">
                          D{i + 1}
                        </span>
                        {d.title}
                      </h3>
                      <dl className="mt-4 space-y-3 border-l border-line pl-5 text-[0.9375rem] leading-relaxed">
                        <div>
                          <dt className="label">Choice</dt>
                          <dd className="mt-1 text-fg">{d.choice}</dd>
                        </div>
                        <div>
                          <dt className="label">Why</dt>
                          <dd className="mt-1 text-fg-2">{d.reasoning}</dd>
                        </div>
                        <div>
                          <dt className="label">Trade-off</dt>
                          <dd className="mt-1 text-fg-2">{d.tradeoff}</dd>
                        </div>
                      </dl>
                    </div>
                  ))}
                </div>
              </Section>

              <Section id="results" index={n("results")} title="Results & evaluation">
                <ResultBlocks blocks={cs.results} />
              </Section>

              {cs.security ? (
                <Section id="security" index={n("security")} title="Security review">
                  <SecurityReview review={cs.security} />
                </Section>
              ) : null}

              <Section id="limitations" index={n("limitations")} title="Known limitations">
                <ul className="space-y-3">
                  {cs.limitations.map((item) => (
                    <li key={item} className="grid grid-cols-[1rem_1fr] gap-2 text-[0.9375rem] leading-[1.65] text-fg-2">
                      <span aria-hidden="true" className="font-mono text-muted">–</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Section>

              <Section id="stack" index={n("stack")} title="Technology stack">
                <dl className="border-t border-line">
                  {cs.stack.map((group) => (
                    <div key={group.group} className="grid gap-1.5 border-b border-line py-3.5 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-4">
                      <dt className="label pt-0.5">{group.group}</dt>
                      <dd className="text-[0.9375rem] text-fg-2">{group.items.join(" · ")}</dd>
                    </div>
                  ))}
                </dl>
                <ProjectLinks project={project} showCaseStudy={false} className="mt-8" />
              </Section>
            </div>
          </div>
        </div>

        <nav aria-label="More projects" className="frame rails">
          <div className="grid border-t border-line sm:grid-cols-2">
            <Link href={`/projects/${previous.slug}`} className="group flex flex-col gap-2 border-b border-line py-8 sm:border-b-0 sm:border-r sm:pr-8">
              <span className="label inline-flex items-center gap-2">
                <ArrowLeft className="size-3.5" /> Previous · {previous.index}
              </span>
              <span className="text-[1.25rem] font-semibold tracking-[-0.02em] text-fg transition-colors group-hover:text-accent">
                {previous.name}
              </span>
            </Link>
            <Link href={`/projects/${next.slug}`} className="group flex flex-col items-end gap-2 py-8 text-right sm:pl-8">
              <span className="label inline-flex items-center gap-2">
                Next · {next.index} <ArrowRight className="size-3.5" />
              </span>
              <span className="text-[1.25rem] font-semibold tracking-[-0.02em] text-fg transition-colors group-hover:text-accent">
                {next.name}
              </span>
            </Link>
          </div>
          <div className="border-t border-line py-5 text-center">
            <Link href="/#projects" className="link-underline text-[0.875rem] text-fg-2 hover:text-fg">
              Back to all projects
            </Link>
          </div>
        </nav>
      </article>
      <Contact />
    </>
  );
}
