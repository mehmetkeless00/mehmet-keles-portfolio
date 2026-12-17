import { about, skills } from "@/content/profile";
import { SectionHeading } from "@/components/ui/section-heading";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="frame rails">
      <div className="py-12 sm:py-16">
        <SectionHeading id="skills-heading" number="05" label="Toolbox" title="Technical skills" />
        <div className="grid gap-px overflow-hidden border-y border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((group) => (
            <div
              key={group.name}
              className="bg-bg py-5 sm:px-6 sm:py-6 sm:[&:nth-child(odd)]:pl-0 lg:[&:nth-child(odd)]:pl-6 lg:first:!pl-0"
            >
              <h3 className="label text-fg-2">{group.name}</h3>
              <ul className="mt-3.5 space-y-1.5 text-[0.9375rem] text-fg">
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

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="frame rails">
      <div className="py-12 sm:py-16">
        <SectionHeading id="about-heading" number="06" label="Background" title="About me" />
        <div className="max-w-[64ch]">
          <p className="text-[1.25rem] leading-[1.45] tracking-[-0.015em] text-fg sm:text-[1.5rem]">{about[0]}</p>
          <div className="prose-body mt-5 text-[1rem] leading-[1.7] text-fg-2 sm:text-[1.0625rem]">
            {about.slice(1).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
