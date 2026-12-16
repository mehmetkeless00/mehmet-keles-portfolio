import type { Project } from "@/content/types";
import { ButtonLink } from "@/components/ui/links";
import { ArrowRight, ArrowUpRight, GitHubIcon } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

/** Case study, live demo and source links for a project. */
export function ProjectLinks({
  project,
  showCaseStudy = true,
  className,
}: {
  project: Project;
  showCaseStudy?: boolean;
  className?: string;
}) {
  // On narrow screens three buttons do not fit one row: the case study
  // button takes the full width and the other two share the next row.
  const grid = showCaseStudy && Boolean(project.links.demo);
  return (
    <div className={cn(grid ? "grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center" : "flex flex-wrap items-center gap-2", className)}>
      {showCaseStudy ? (
        <ButtonLink
          href={`/projects/${project.slug}`}
          variant="primary"
          aria-label={`View ${project.name} case study`}
          className={grid ? "col-span-2" : undefined}
        >
          View Case Study
          <ArrowRight className="size-3.5" />
        </ButtonLink>
      ) : null}
      {project.links.demo ? (
        <ButtonLink href={project.links.demo} variant="secondary" external aria-label={`${project.name} live demo (opens in a new tab)`}>
          Live Demo
          <ArrowUpRight className="size-3.5" />
        </ButtonLink>
      ) : null}
      <ButtonLink href={project.links.source} variant="secondary" external aria-label={`${project.name} source code on GitHub (opens in a new tab)`}>
        <GitHubIcon className="size-3.5" />
        Source
      </ButtonLink>
    </div>
  );
}
