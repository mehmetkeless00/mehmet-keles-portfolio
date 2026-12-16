// Personal information, social links, resume configuration and the site URL.
// Edit this file to change anything that appears in the header, hero,
// footer and metadata.

/**
 * Production URL. Set NEXT_PUBLIC_SITE_URL in Vercel (e.g.
 * https://your-domain.com) once a domain is chosen. Without it, Vercel's
 * production URL is used, and locally http://localhost:3000.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl();

export const person = {
  name: "Mehmet Keleş",
  /** ASCII fallback used only in file names. */
  asciiName: "Mehmet Keles",
  title: "Computer Engineer · Backend & AI",
  headline:
    "I build backend systems, AI applications, and the infrastructure that powers them.",
  intro:
    "Computer Engineering graduate with international experience in Portugal and Poland.",
  email: "mehmettkeles7@gmail.com",
  github: "https://github.com/mehmetkeless00",
  linkedin: "https://linkedin.com/in/mehmetkeless00",
  githubHandle: "mehmetkeless00",
  linkedinHandle: "mehmetkeless00",
} as const;

/**
 * Resume / CV download.
 *
 * No public CV is published yet, so `enabled` is false and every CV button
 * is hidden. To publish one: put the PDF at public/Mehmet-Keles-CV.pdf and
 * set `enabled: true`.
 */
export const resume = {
  enabled: false,
  href: "/Mehmet-Keles-CV.pdf",
  label: "Download CV",
} as const;

export const site = {
  name: "Mehmet Keleş",
  defaultTitle: "Mehmet Keleş — Computer Engineer · Backend & AI",
  description:
    "Portfolio of Mehmet Keleş, a Computer Engineering graduate building backend systems, LLM applications and Kubernetes infrastructure. Case studies with measured results.",
  locale: "en_US",
} as const;

export const navigation = [
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "About", href: "/#about" },
] as const;
