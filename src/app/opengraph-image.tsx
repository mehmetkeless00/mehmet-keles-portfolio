import { renderOgImage, ogSize } from "@/lib/og";
import { person } from "@/content/site";

export const alt = "Mehmet Keleş — Computer Engineer · Backend & AI";
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  return renderOgImage({
    eyebrow: person.title,
    title: person.name,
    subtitle: person.headline,
    metrics: [
      { value: "RAG + QLoRA", label: "private LLM platform" },
      { value: "493 tests", label: "ApplyPilot AI" },
      { value: "K8s · GitOps", label: "infrastructure" },
    ],
  });
}
