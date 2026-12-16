import Image from "next/image";
import type { Project } from "@/content/types";
import { DiagramArt } from "@/components/diagrams/diagram-figure";
import { cn } from "@/lib/cn";

/** The main visual of a project: a real screenshot or an architecture diagram. */
export function ProjectCover({
  project,
  instance,
  priority,
  sizes = "(min-width: 1200px) 1120px, 100vw",
  className,
}: {
  project: Project;
  instance: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  const { cover } = project;
  if (cover.kind === "image") {
    return (
      <div className={cn("crop", className)}>
        <div className="overflow-hidden rounded-[3px] border border-line bg-surface">
          <Image
            src={cover.image.src}
            width={cover.image.width}
            height={cover.image.height}
            alt={cover.image.alt}
            sizes={sizes}
            priority={priority}
            className="h-auto w-full"
          />
        </div>
      </div>
    );
  }
  return (
    <div className={cn("crop", className)}>
      <div className="paper rounded-[3px] border border-line px-4 py-5 sm:px-8 sm:py-8">
        <DiagramArt id={cover.id} instance={instance} />
      </div>
    </div>
  );
}
