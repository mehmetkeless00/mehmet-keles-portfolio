import { experience } from "@/content/profile";
import { SectionHeading } from "@/components/ui/section-heading";
import { Point, PointList, TimelineRow } from "./timeline";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="frame rails">
      <div className="py-12 sm:py-16">
        <SectionHeading id="experience-heading" number="03" label="Work" title="Professional experience" />
        <ol className="border-t border-fg/80">
          {experience.map((item) => (
            <TimelineRow
              key={item.organization}
              start={item.start}
              startISO={item.startISO}
              end={item.end}
              endISO={item.endISO}
              heading={item.organization}
              sub={item.role}
              location={item.location}
            >
              <PointList>
                {item.highlights.map((h) => (
                  <Point key={h}>{h}</Point>
                ))}
              </PointList>
            </TimelineRow>
          ))}
        </ol>
      </div>
    </section>
  );
}
