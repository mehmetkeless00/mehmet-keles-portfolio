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
    "I build backend systems, LLM-powered applications, and the infrastructure that runs them.",
  intro:
    "Computer Engineering graduate with software engineering experience in Türkiye and Portugal, and an Erasmus+ exchange in Poland.",
  email: "mehmettkeles7@gmail.com",
  github: "https://github.com/mehmetkeless00",
  linkedin: "https://linkedin.com/in/mehmetkeless00",
  githubHandle: "mehmetkeless00",
  linkedinHandle: "mehmetkeless00",
} as const;

/**
 * Resume / CV.
 *
 * The PDF is supplied by the owner (resume/Mehmet-Keles-CV.pdf, checked by
 * `npm run check:resume`) and served from public/Mehmet-Keles-CV.pdf.
 * With `enabled: false` every CV link (hero button, Resume nav item, contact link) is hidden.
 */
export const resume = {
  enabled: true,
  href: "/Mehmet-Keles-CV.pdf",
  /** File name the browser saves the download under. */
  filename: "Mehmet-Keles-CV.pdf",
  label: "Download CV",
} as const;

export const site = {
  name: "Mehmet Keleş",
  defaultTitle: "Mehmet Keleş — Computer Engineer · Backend & AI",
  description:
    "Portfolio of Mehmet Keleş, a Computer Engineering graduate building backend systems, LLM-powered applications and Kubernetes infrastructure. Case studies with measured results and stated limitations.",
  locale: "en_US",
} as const;

/**
 * Header navigation. `section` is the id of the homepage section the link
 * points to; it drives the active-section marker. The Resume link is added
 * before Contact when `resume.enabled` is true.
 */
export const navigation = [
  { label: "Projects", href: "/#projects", section: "projects" },
  { label: "Experience", href: "/#experience", section: "experience" },
  { label: "Education", href: "/#education", section: "education" },
  { label: "About", href: "/#about", section: "about" },
] as const;

export const contactNav = { label: "Contact", href: "/#contact", section: "contact" } as const;
