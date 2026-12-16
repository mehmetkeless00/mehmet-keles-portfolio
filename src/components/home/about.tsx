import { about, education, skills } from "@/content/profile";
import { SectionHeading } from "@/components/ui/section-heading";

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="frame rails">
      <div className="border-t border-line py-16 sm:py-20">
        <SectionHeading id="about-heading" number="04" label="Background" title="About" />
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="prose-body max-w-[60ch] text-[1.125rem] leading-[1.65] tracking-[-0.005em] text-fg-2 sm:text-[1.25rem]">
              {about.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5">
            <h3 className="label">Education</h3>
            <ul className="mt-4 border-t border-fg/80">
              {education.map((e) => (
                <li key={e.title} className="border-b border-line py-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="text-base font-semibold tracking-[-0.01em] text-fg">{e.title}</p>
                    <p className="tabular shrink-0 font-mono text-[0.75rem] text-muted">{e.period}</p>
                  </div>
                  <p className="mt-1 text-[0.9375rem] text-fg-2">{e.institution}</p>
                  <p className="mt-1 text-[0.8125rem] text-muted">{e.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="frame rails">
      <div className="border-t border-line py-16 sm:py-20">
        <SectionHeading id="skills-heading" number="05" label="Toolbox" title="Technical skills" />
        <div className="grid gap-px overflow-hidden border-y border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((group) => (
            <div key={group.name} className="bg-bg py-6 sm:px-6 sm:[&:nth-child(odd)]:pl-0 lg:[&:nth-child(odd)]:pl-6 lg:first:!pl-0">
              <h3 className="label text-fg-2">{group.name}</h3>
              <ul className="mt-4 space-y-2 text-[0.9375rem] text-fg">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
