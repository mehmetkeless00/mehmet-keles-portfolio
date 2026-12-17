import { person, resume } from "@/content/site";
import { ButtonLink } from "@/components/ui/links";
import { ArrowDown, DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/ui/icons";

// A compact summary next to the introduction. It adds specifics (places,
// degree, languages) rather than repeating the sentences on the left.
const facts = [
  { term: "Focus", detail: "Backend · Applied AI · Infrastructure" },
  { term: "Education", detail: "B.Sc. Computer Engineering", href: "/#education" },
  { term: "International", detail: "Lisbon, Portugal · Łódź, Poland" },
  { term: "Core stack", detail: "Python · TypeScript · C# · Kubernetes" },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="frame rails">
      <div className="grid gap-10 pb-10 pt-10 sm:pb-12 sm:pt-14 lg:grid-cols-12 lg:gap-10 lg:pb-12 lg:pt-14">
        <div className="lg:col-span-7">
          <p className="label flex items-center gap-2.5">
            <span className="inline-block size-1.5 rounded-[1px] bg-accent" aria-hidden="true" />
            {person.title}
          </p>
          <h1
            id="hero-heading"
            className="mt-5 text-[2.875rem] font-semibold leading-[0.98] tracking-[-0.045em] text-fg sm:text-[4.25rem] lg:text-[5rem]"
          >
            {person.name}
            <span className="text-accent" aria-hidden="true">
              .
            </span>
          </h1>
          <p className="mt-6 max-w-[36ch] text-[1.3125rem] leading-[1.35] tracking-[-0.015em] text-fg sm:text-[1.625rem]">
            {person.headline}
          </p>
          <p className="mt-4 max-w-[54ch] text-[0.9375rem] leading-relaxed text-fg-2 sm:text-base">
            {person.intro}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href="/#projects" variant="primary">
              View Projects
              <ArrowDown className="size-3.5" />
            </ButtonLink>
            {resume.enabled ? (
              <ButtonLink href={resume.href} variant="secondary" download={resume.filename}>
                <DownloadIcon className="size-3.5" />
                {resume.label}
                <span className="sr-only"> (PDF)</span>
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

        <aside className="lg:col-span-5 lg:self-end lg:pl-6 xl:pl-10" aria-label="At a glance">
          <dl className="border-t border-fg/80">
            {facts.map((fact) => (
              <div
                key={fact.term}
                className="grid grid-cols-[7rem_1fr] gap-3 border-b border-line py-3 text-[0.875rem] leading-snug"
              >
                <dt className="label pt-0.5">{fact.term}</dt>
                <dd className="text-fg">
                  {fact.href ? (
                    <a href={fact.href} className="link-underline hover:text-accent">
                      {fact.detail}
                    </a>
                  ) : (
                    fact.detail
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}
