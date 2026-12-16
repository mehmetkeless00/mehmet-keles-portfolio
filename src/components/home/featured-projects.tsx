import Link from "next/link";
import { projects } from "@/content/projects";
import type { Project } from "@/content/types";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectCover } from "@/components/project/project-cover";
import { HighlightList, StatusList, TechList } from "@/components/project/bits";
import { ProjectLinks } from "@/components/project/project-links";

function FeaturedProject({ project, first }: { project: Project; first: boolean }) {
  const headingId = `project-${project.slug}`;
  return (
    <article aria-labelledby={headingId} className={first ? "pt-7" : "border-t border-line pt-8 sm:pt-10"}>
      <header className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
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
        <div className="hidden lg:block">
          <ProjectLinks project={project} />
        </div>
      </header>

      <Link
        href={`/projects/${project.slug}`}
        tabIndex={-1}
        aria-hidden="true"
        className="mt-7 block transition-opacity duration-150 hover:opacity-[0.94] sm:mt-8"
      >
        <ProjectCover project={project} instance={`home-${project.slug}`} priority={first} />
      </Link>

      <div className="mt-9 grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <p className="text-[1.0625rem] leading-relaxed text-fg-2">{project.description}</p>
          <TechList items={project.technologies} className="mt-5" />
          <StatusList status={project.status} className="mt-4" />
        </div>
        <div className="lg:col-span-7">
          <HighlightList items={project.highlights} />
        </div>
      </div>

      <div className="mt-8 lg:hidden">
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

export function FeaturedProjects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="frame rails">
      <div className="pb-16 pt-6 sm:pb-24 sm:pt-8">
        <SectionHeading
          id="projects-heading"
          number="01"
          label="Selected work"
          title="Featured projects"
          aside={`${projects.length} case studies`}
          compact
          className="mb-0"
        />
        <div className="flex flex-col gap-20 sm:gap-28">
          {projects.map((project, i) => (
            <FeaturedProject key={project.slug} project={project} first={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
