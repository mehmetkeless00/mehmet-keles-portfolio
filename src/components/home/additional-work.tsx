import { otherWork, thesis } from "@/content/profile";
import { SectionHeading } from "@/components/ui/section-heading";
import { DiagramFigure } from "@/components/diagrams/diagram-figure";
import { TechList } from "@/components/project/bits";
import { ExternalLink } from "@/components/ui/links";

export function AdditionalWork() {
  return (
    <section id="more-work" aria-labelledby="more-work-heading" className="frame rails">
      <div className="border-t border-line py-16 sm:py-20">
        <SectionHeading id="more-work-heading" number="02" label="Also built" title="Additional engineering work" />

        <article aria-labelledby="thesis-heading" className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="label">
              {thesis.label} · <time dateTime="2025-06">{thesis.date}</time>
            </p>
            <h3
              id="thesis-heading"
              className="mt-4 max-w-[28ch] text-[1.5rem] font-semibold leading-[1.2] tracking-[-0.025em] text-fg sm:text-[1.875rem]"
            >
              {thesis.title}
            </h3>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-[0.8125rem] text-fg-2">
              <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-accent" />
              {thesis.team}
            </p>
            <div className="prose-body mt-6 max-w-[62ch] text-[0.9375rem] leading-relaxed text-fg-2 sm:text-base">
              {thesis.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <TechList items={thesis.technologies} className="mt-6" />
          </div>
          <div className="lg:col-span-5">
            <DiagramFigure id="thesis-gitops" instance="home" caption="GitOps deployment with metrics and centralized logs." />
          </div>
        </article>

        <ul className="mt-16 border-t border-line">
          {otherWork.map((item) => (
            <li
              key={item.name}
              className="grid gap-2 border-b border-line py-6 sm:grid-cols-12 sm:gap-6"
            >
              <div className="sm:col-span-4">
                <h3 className="text-base font-semibold tracking-[-0.01em] text-fg">{item.name}</h3>
                <p className="label mt-1">{item.context}</p>
              </div>
              <p className="text-[0.9375rem] leading-relaxed text-fg-2 sm:col-span-6">{item.description}</p>
              <div className="sm:col-span-2 sm:text-right">
                {item.href ? (
                  <ExternalLink href={item.href} className="text-sm text-fg-2 hover:text-fg">
                    Source
                  </ExternalLink>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
