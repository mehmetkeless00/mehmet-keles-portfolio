import Link from "next/link";
import { otherWork, thesis } from "@/content/profile";
import { SectionHeading } from "@/components/ui/section-heading";
import { DiagramFigure } from "@/components/diagrams/diagram-figure";
import { TechList } from "@/components/project/bits";

export function AdditionalWork() {
  return (
    <section id="more-work" aria-labelledby="more-work-heading" className="frame rails">
      <div className="py-12 sm:py-16">
        <SectionHeading id="more-work-heading" number="02" label="Also built" title="Additional engineering work" />

        <article
          id="thesis"
          aria-labelledby="thesis-heading"
          className="grid scroll-mt-24 gap-8 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-7">
            <p className="label flex flex-wrap gap-x-2">
              <time dateTime={thesis.dateISO}>{thesis.date}</time>
              <span aria-hidden="true">·</span>
              <span>{thesis.label}</span>
              <span aria-hidden="true">·</span>
              <span className="text-fg-2">{thesis.team}</span>
            </p>
            <h3
              id="thesis-heading"
              className="mt-4 max-w-[30ch] text-[1.5rem] font-semibold leading-[1.2] tracking-[-0.025em] text-fg sm:text-[1.875rem]"
            >
              {thesis.title}
            </h3>
            <div className="prose-body mt-5 max-w-[60ch] text-[0.9375rem] leading-relaxed text-fg-2 sm:text-base">
              {thesis.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <TechList items={thesis.technologies} className="mt-5" />
          </div>
          <div className="lg:col-span-5">
            <DiagramFigure id="thesis-gitops" instance="home" caption="GitOps deployment with metrics and centralized logging." />
          </div>
        </article>

        <ul className="mt-12 border-t border-line">
          {otherWork.map((item) => (
            <li key={item.name} className="grid gap-2 border-b border-line py-5 sm:grid-cols-12 sm:gap-6">
              <div className="sm:col-span-4">
                <h3 className="text-base font-semibold tracking-[-0.01em] text-fg">{item.name}</h3>
                <p className="label mt-1">{item.context}</p>
              </div>
              <p className="text-[0.9375rem] leading-relaxed text-fg-2 sm:col-span-6">{item.description}</p>
              <div className="sm:col-span-2 sm:text-right">
                <Link href="/#experience" className="link-underline text-sm text-fg-2 hover:text-fg">
                  See experience
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
