import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { getAdjacentProjects, getProject, projects } from "@/content/projects";
import { DiagramFigure } from "@/components/diagrams/diagram-figure";
import { StatusList } from "@/components/project/bits";
import { ProjectCover } from "@/components/project/project-cover";
import { ProjectLinks } from "@/components/project/project-links";
import { ResultBlocks } from "@/components/project/result-blocks";
import { ArrowLeft, ArrowRight } from "@/components/ui/icons";
import { jsonLdString, sourceCodeJsonLd } from "@/lib/structured-data";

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

const sections = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "The problem" },
  { id: "built", label: "What I built" },
  { id: "how-it-works", label: "How it works" },
  { id: "decisions", label: "Key decisions" },
  { id: "results", label: "Results & evaluation" },
  { id: "limitations", label: "Limitations" },
  { id: "stack", label: "Technology stack" },
] as const;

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

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(sourceCodeJsonLd(project)) }} />

      <header className="frame rails">
        <div className="pb-10 pt-10 sm:pb-14 sm:pt-14">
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

          <p className="label mt-10">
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
        <div className="grid gap-12 py-16 sm:py-20 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-16">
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

          <div className="min-w-0 max-w-[46rem] space-y-16">
            <Section id="overview" index={1} title="Overview">
              <div className="prose-body text-[1.0625rem] leading-[1.7] text-fg-2">
                {cs.overview.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Section>

            <Section id="problem" index={2} title="The problem">
              <div className="prose-body text-[1.0625rem] leading-[1.7] text-fg-2">
                {cs.problem.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Section>

            <Section id="built" index={3} title="What I built">
              <ul className="space-y-3.5">
                {cs.built.map((item) => (
                  <li key={item} className="grid grid-cols-[1rem_1fr] gap-2 text-[1rem] leading-[1.65] text-fg-2">
                    <span aria-hidden="true" className="mt-[0.7em] block h-px w-2.5 bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Section>

            <Section id="how-it-works" index={4} title="How it works">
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

            <Section id="decisions" index={5} title="Key decisions">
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

            <Section id="results" index={6} title="Results & evaluation">
              <ResultBlocks blocks={cs.results} />
            </Section>

            <Section id="limitations" index={7} title="Known limitations">
              <ul className="space-y-3">
                {cs.limitations.map((item) => (
                  <li key={item} className="grid grid-cols-[1rem_1fr] gap-2 text-[0.9375rem] leading-[1.65] text-fg-2">
                    <span aria-hidden="true" className="font-mono text-muted">–</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Section>

            <Section id="stack" index={8} title="Technology stack">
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
          {previous ? (
            <Link href={`/projects/${previous.slug}`} className="group flex flex-col gap-2 border-b border-line py-8 sm:border-b-0 sm:border-r sm:pr-8">
              <span className="label inline-flex items-center gap-2">
                <ArrowLeft className="size-3.5" /> Previous · {previous.index}
              </span>
              <span className="text-[1.25rem] font-semibold tracking-[-0.02em] text-fg transition-colors group-hover:text-accent">
                {previous.name}
              </span>
            </Link>
          ) : (
            <Link href="/#projects" className="group flex flex-col gap-2 border-b border-line py-8 sm:border-b-0 sm:border-r sm:pr-8">
              <span className="label inline-flex items-center gap-2">
                <ArrowLeft className="size-3.5" /> Back
              </span>
              <span className="text-[1.25rem] font-semibold tracking-[-0.02em] text-fg transition-colors group-hover:text-accent">
                All projects
              </span>
            </Link>
          )}
          {next ? (
            <Link href={`/projects/${next.slug}`} className="group flex flex-col items-end gap-2 py-8 text-right sm:pl-8">
              <span className="label inline-flex items-center gap-2">
                Next · {next.index} <ArrowRight className="size-3.5" />
              </span>
              <span className="text-[1.25rem] font-semibold tracking-[-0.02em] text-fg transition-colors group-hover:text-accent">
                {next.name}
              </span>
            </Link>
          ) : (
            <Link href="/#projects" className="group flex flex-col items-end gap-2 py-8 text-right sm:pl-8">
              <span className="label inline-flex items-center gap-2">
                Back <ArrowRight className="size-3.5" />
              </span>
              <span className="text-[1.25rem] font-semibold tracking-[-0.02em] text-fg transition-colors group-hover:text-accent">
                All projects
              </span>
            </Link>
          )}
        </div>
        <div className="border-t border-line py-5 text-center">
          <Link href="/#projects" className="link-underline text-[0.875rem] text-fg-2 hover:text-fg">
            Back to all projects
          </Link>
        </div>
      </nav>
    </article>
  );
}
