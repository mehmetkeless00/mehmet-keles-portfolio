import { projects } from "@/content/projects";
import type { Project } from "@/content/types";
import { person, site, siteUrl } from "@/content/site";

// schema.org JSON-LD. Only facts that are on the page itself.

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: person.name,
    jobTitle: person.title,
    url: siteUrl,
    email: `mailto:${person.email}`,
    sameAs: [person.github, person.linkedin],
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Üsküdar University" },
      { "@type": "CollegeOrUniversity", name: "Lodz University of Technology" },
    ],
    knowsAbout: ["Backend development", "Large language models", "Retrieval-augmented generation", "Kubernetes", "GitOps"],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: site.name,
    url: siteUrl,
    description: site.description,
    inLanguage: "en",
    author: { "@id": `${siteUrl}/#person` },
    hasPart: projects.map((p) => ({ "@type": "WebPage", name: p.seo.title, url: `${siteUrl}/projects/${p.slug}` })),
  };
}

export function sourceCodeJsonLd(project: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.name,
    description: project.description,
    url: `${siteUrl}/projects/${project.slug}`,
    codeRepository: project.links.source,
    programmingLanguage: project.languages,
    author: { "@type": "Person", name: person.name, url: siteUrl },
    ...(project.links.demo ? { targetProduct: { "@type": "SoftwareApplication", name: project.name, url: project.links.demo, applicationCategory: "WebApplication" } } : {}),
  };
}

/** Serializes JSON-LD safely for a <script> tag. */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
