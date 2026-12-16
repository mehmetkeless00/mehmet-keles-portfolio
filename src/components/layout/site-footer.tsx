import { person } from "@/content/site";
import { ArrowUp, ArrowUpRight, GitHubIcon, LinkedInIcon } from "@/components/ui/icons";

/** Closing contact section, shown on every page. */
export function SiteFooter() {
  return (
    <footer id="contact" className="border-t border-line" aria-labelledby="contact-heading">
      <div className="frame rails">
        <div className="grid gap-10 py-20 sm:py-24 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="label">Contact</p>
            <h2
              id="contact-heading"
              className="mt-4 text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.035em] text-fg sm:text-[3.25rem]"
            >
              Let&apos;s talk.
            </h2>
            <p className="mt-4 max-w-sm text-[0.9375rem] leading-relaxed text-muted">
              Questions about a project or my work? Email is the quickest way to reach me.
            </p>
          </div>
          <div className="lg:col-span-7 lg:pt-9">
            <a
              href={`mailto:${person.email}`}
              className="group inline-flex max-w-full items-baseline gap-2 break-all text-[1.375rem] font-medium tracking-[-0.02em] text-fg sm:text-[2rem]"
            >
              <span className="link-underline">{person.email}</span>
              <ArrowUpRight className="size-5 shrink-0 self-center text-accent transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm">
              <li>
                <a
                  href={person.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-fg-2 transition-colors hover:text-fg"
                >
                  <GitHubIcon className="size-4" />
                  <span>
                    GitHub <span className="font-mono text-xs text-muted">/{person.githubHandle}</span>
                  </span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a
                  href={person.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-fg-2 transition-colors hover:text-fg"
                >
                  <LinkedInIcon className="size-4" />
                  <span>
                    LinkedIn <span className="font-mono text-xs text-muted">/in/{person.linkedinHandle}</span>
                  </span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-4 border-t border-line py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            <span className="text-fg-2">{person.name}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            Built with Next.js. No cookies, no tracking.
          </p>
          <a href="#top" className="inline-flex items-center gap-1.5 self-start transition-colors hover:text-fg sm:self-auto">
            <ArrowUp className="size-3.5" />
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
