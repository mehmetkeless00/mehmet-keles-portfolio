import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import { ogSize, ogSummary, renderOgImage } from "@/lib/og";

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
    eyebrow: `Mehmet Keleş · Case study ${project.index}`,
    title: project.name,
    subtitle: ogSummary(project.description),
    metrics: project.highlights.slice(0, 3).map((h) => ({ value: h.value, label: h.label })),
  });
}
