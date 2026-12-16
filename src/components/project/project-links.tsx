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
          className={grid ? "col-span-2" : undefined}
        >
          View Case Study<span className="sr-only">: {project.name}</span>
          <ArrowRight className="size-3.5" />
        </ButtonLink>
      ) : null}
      {project.links.demo ? (
        <ButtonLink href={project.links.demo} variant="secondary" external>
          Live Demo<span className="sr-only">: {project.name}</span>
          <ArrowUpRight className="size-3.5" />
        </ButtonLink>
      ) : null}
      <ButtonLink href={project.links.source} variant="secondary" external>
        <GitHubIcon className="size-3.5" />
        Source<span className="sr-only"> code on GitHub: {project.name}</span>
      </ButtonLink>
    </div>
  );
}
