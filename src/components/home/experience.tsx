import { experience } from "@/content/profile";
import { SectionHeading } from "@/components/ui/section-heading";
import { TechList } from "@/components/project/bits";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="frame rails">
      <div className="border-t border-line py-16 sm:py-20">
        <SectionHeading id="experience-heading" number="03" label="Work" title="Experience" />
        <ol className="border-t border-fg/80">
          {experience.map((item) => (
            <li
              key={item.organization}
              className="grid gap-3 border-b border-line py-7 md:grid-cols-12 md:gap-8"
            >
              <p className="tabular font-mono text-[0.8125rem] text-muted md:col-span-3 md:pt-1">
                <time dateTime={item.startISO}>{item.start}</time>
                <span aria-hidden="true"> — </span>
                <span className="sr-only"> to </span>
                <time dateTime={item.endISO}>{item.end}</time>
              </p>
              <div className="md:col-span-4">
                <h3 className="text-[1.0625rem] font-semibold tracking-[-0.015em] text-fg">{item.organization}</h3>
                <p className="mt-1 text-[0.9375rem] text-fg-2">{item.role}</p>
                <p className="label mt-1.5">{item.location}</p>
              </div>
              <div className="md:col-span-5">
                <p className="text-[0.9375rem] leading-relaxed text-fg-2">{item.summary}</p>
                <TechList items={item.technologies} className="mt-3" />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
