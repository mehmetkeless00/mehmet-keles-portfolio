import Link from "next/link";
import { projects } from "@/content/projects";
import type { Project } from "@/content/types";
import { SectionHeading } from "@/components/ui/section-heading";
import { DiagramArt } from "@/components/diagrams/diagram-figure";
import { ProjectCover } from "@/components/project/project-cover";
import { HighlightList, StatusList, TechList } from "@/components/project/bits";
import { ProjectLinks } from "@/components/project/project-links";

/** The homepage visual: a simplified diagram if one is set, else the cover. */
function HomeVisual({ project, first }: { project: Project; first: boolean }) {
  const href = `/projects/${project.slug}`;
  const caption =
    project.homeVisual?.caption ?? (project.cover.kind === "image" ? project.cover.image.caption : undefined);
  return (
    <figure>
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        className="block transition-opacity duration-150 hover:opacity-[0.94]"
      >
        {project.homeVisual ? (
          <div className="crop">
            <div className="paper rounded-[3px] border border-line px-3 py-4 sm:px-5 sm:py-5">
              <DiagramArt id={project.homeVisual.id} instance={`home-${project.slug}`} />
            </div>
          </div>
        ) : (
          <ProjectCover
            project={project}
            instance={`home-${project.slug}`}
            priority={first}
            sizes="(min-width: 1200px) 640px, (min-width: 1024px) 55vw, 100vw"
          />
        )}
      </Link>
      {caption ? <figcaption className="mt-3 text-[0.75rem] leading-relaxed text-muted">{caption}</figcaption> : null}
    </figure>
  );
}

function Meta({ project, className }: { project: Project; className?: string }) {
  return (
    <div className={className}>
      <TechList items={project.technologies} />
      <StatusList status={project.status} className="mt-3" />
    </div>
  );
}

function FeaturedProject({ project, first }: { project: Project; first: boolean }) {
  const headingId = `project-${project.slug}`;
  return (
    <article aria-labelledby={headingId} className={first ? "pt-6" : "border-t border-line pt-10 sm:pt-12"}>
      <header className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex items-start gap-4 sm:gap-6">
          <span className="tabular pt-1 font-mono text-sm text-accent sm:text-base" aria-hidden="true">
            {project.index}
          </span>
          <div>
            <h3
              id={headingId}
              className="text-[1.75rem] font-semibold leading-[1.1] tracking-[-0.035em] text-fg sm:text-[2.375rem]"
            >
              <Link href={`/projects/${project.slug}`} className="transition-colors duration-150 hover:text-accent">
                {project.name}
              </Link>
            </h3>
            <p className="label mt-2.5">{project.category}</p>
          </div>
        </div>
        <div className="hidden lg:block lg:pt-1.5">
          <ProjectLinks project={project} />
        </div>
      </header>

      <div className="mt-6 grid gap-8 lg:mt-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <p className="text-[1.0625rem] leading-relaxed text-fg-2">{project.description}</p>
          <HighlightList items={project.highlights} layout="stack" className="mt-6" />
          <Meta project={project} className="mt-6 hidden lg:block" />
        </div>
        <div className="lg:col-span-7">
          <HomeVisual project={project} first={first} />
        </div>
      </div>

      <Meta project={project} className="mt-7 lg:hidden" />
      <div className="mt-7 lg:hidden">
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

export function FeaturedProjects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="frame rails">
      <div className="pb-14 pt-4 sm:pb-20 sm:pt-6">
        <SectionHeading
          id="projects-heading"
          number="01"
          label="Selected work"
          title="Featured projects"
          aside={`${projects.length} case studies`}
          compact
          className="mb-0"
        />
        <div className="flex flex-col gap-14 sm:gap-20">
          {projects.map((project, i) => (
            <FeaturedProject key={project.slug} project={project} first={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
