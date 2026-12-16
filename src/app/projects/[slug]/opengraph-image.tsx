import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import { renderOgImage, ogSize } from "@/lib/og";

export const alt = "Project case study by Mehmet Keleş";
export const size = ogSize;
export const contentType = "image/png";

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return renderOgImage({
    eyebrow: `Case study ${project.index} · ${project.category}`,
    title: project.name,
    subtitle: project.description.length > 150 ? `${project.description.slice(0, project.description.lastIndexOf(" ", 147))}…` : project.description,
    metrics: project.highlights.slice(0, 3).map((h) => ({ value: h.value, label: h.label.length > 34 ? `${h.label.slice(0, h.label.lastIndexOf(" ", 32))}…` : h.label })),
  });
}
