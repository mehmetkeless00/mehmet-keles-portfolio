import Link from "next/link";
import { education } from "@/content/profile";
import { SectionHeading } from "@/components/ui/section-heading";
import { Point, PointList, TimelineRow } from "./timeline";

export function Education() {
  return (
    <section id="education" aria-labelledby="education-heading" className="frame rails">
      <div className="py-12 sm:py-16">
        <SectionHeading id="education-heading" number="04" label="Studies" title="Education" />
        <ol className="border-t border-fg/80">
          {education.map((item) => (
            <TimelineRow
              key={item.title}
              start={item.start}
              startISO={item.startISO}
              end={item.end}
              endISO={item.endISO}
              heading={item.title}
              sub={item.institution}
              location={item.location}
            >
              <PointList>
                {item.points.map((point) => (
                  <Point key={point.text}>
                    {point.text}
                    {point.link ? (
                      <>
                        {" "}
                        <Link href={point.link.href} className="link-underline whitespace-nowrap text-accent">
                          {point.link.label}
                        </Link>
                      </>
                    ) : null}
                  </Point>
                ))}
              </PointList>
            </TimelineRow>
          ))}
        </ol>
      </div>
    </section>
  );
}
