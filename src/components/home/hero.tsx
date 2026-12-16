import { person, resume } from "@/content/site";
import { ButtonLink } from "@/components/ui/links";
import { ArrowDown, DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/ui/icons";

const facts = [
  { term: "Focus", detail: "Backend · Applied AI · Infrastructure" },
  { term: "Degree", detail: "B.Sc. Computer Engineering, 2025" },
  { term: "Abroad", detail: "Erasmus+ in Łódź (study) and Lisbon (internship)" },
  { term: "Stack", detail: "Python · TypeScript · C# · Kubernetes" },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="frame rails">
      <div className="grid gap-12 pb-12 pt-12 sm:pb-14 sm:pt-16 lg:grid-cols-12 lg:gap-10 lg:pb-14 lg:pt-16">
        <div className="lg:col-span-8">
          <p className="label flex items-center gap-2.5">
            <span className="inline-block size-1.5 rounded-[1px] bg-accent" aria-hidden="true" />
            {person.title}
          </p>
          <h1
            id="hero-heading"
            className="mt-6 text-[2.875rem] font-semibold leading-[0.98] tracking-[-0.045em] text-fg sm:text-[4.25rem] lg:text-[5rem]"
          >
            {person.name}
            <span className="text-accent" aria-hidden="true">
              .
            </span>
          </h1>
          <p className="mt-7 max-w-[34ch] text-[1.3125rem] leading-[1.35] tracking-[-0.015em] text-fg-2 sm:text-[1.625rem]">
            {person.headline}
          </p>
          <p className="mt-5 max-w-[52ch] text-[0.9375rem] leading-relaxed text-muted sm:text-base">
            {person.intro}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <ButtonLink href="/#projects" variant="primary">
              View Projects
              <ArrowDown className="size-3.5" />
            </ButtonLink>
            {resume.enabled ? (
              <ButtonLink href={resume.href} variant="secondary" download>
                <DownloadIcon className="size-3.5" />
                {resume.label}
              </ButtonLink>
            ) : null}
            <ul className="flex items-center gap-1 sm:ml-2" aria-label="Profiles and email">
              <li>
                <a
                  href={person.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex size-10 items-center justify-center rounded-md text-fg-2 transition-colors hover:bg-surface hover:text-fg"
                  aria-label="GitHub profile (opens in a new tab)"
                >
                  <GitHubIcon className="size-[18px]" />
                </a>
              </li>
              <li>
                <a
                  href={person.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex size-10 items-center justify-center rounded-md text-fg-2 transition-colors hover:bg-surface hover:text-fg"
                  aria-label="LinkedIn profile (opens in a new tab)"
                >
                  <LinkedInIcon className="size-[18px]" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${person.email}`}
                  className="inline-flex size-10 items-center justify-center rounded-md text-fg-2 transition-colors hover:bg-surface hover:text-fg"
                  aria-label={`Email ${person.email}`}
                >
                  <MailIcon className="size-[18px]" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <aside className="lg:col-span-4 lg:self-end" aria-label="At a glance">
          <dl className="border-t border-fg/80">
            {facts.map((fact) => (
              <div
                key={fact.term}
                className="grid grid-cols-[5.5rem_1fr] gap-3 border-b border-line py-3 text-[0.8125rem] leading-snug"
              >
                <dt className="label pt-px">{fact.term}</dt>
                <dd className="text-fg-2">{fact.detail}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}
