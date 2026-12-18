import type { SecurityReview as SecurityReviewData } from "@/content/types";
import { cn } from "@/lib/cn";
import { ProjectImage } from "./result-blocks";

export function SecurityReview({ review }: { review: SecurityReviewData }) {
  const { probe } = review;
  return (
    <div className="space-y-12">
      <div className="prose-body text-[1.0625rem] leading-[1.7] text-fg-2">
        {review.intro.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      <figure className="border-t border-fg/80 pt-5">
        <figcaption>
          <p className="text-base font-semibold tracking-[-0.01em] text-fg">{probe.title}</p>
          <p className="mt-1.5 text-[0.875rem] leading-relaxed text-muted">{probe.description}</p>
        </figcaption>
        <table className="mt-5 w-full border-collapse text-left text-[0.875rem]">
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className="label py-2.5 pr-3 font-normal">
                Target
              </th>
              <th scope="col" className="label w-[4.5rem] py-2.5 pr-3 text-right font-normal sm:w-24">
                Before
              </th>
              <th scope="col" className="label w-[4.5rem] py-2.5 text-right font-normal sm:w-24">
                After
              </th>
            </tr>
          </thead>
          <tbody>
            {probe.rows.map((row) => {
              const blocked = row.after.toLowerCase() === "blocked";
              return (
                <tr key={row.target} className="border-b border-line align-top">
                  <th scope="row" className="py-3 pr-3 font-normal leading-snug text-fg-2">
                    {row.target}
                  </th>
                  <td className="tabular py-3 pr-3 text-right font-mono text-[0.8125rem] text-fg-2">{row.before}</td>
                  <td
                    className={cn(
                      "tabular py-3 text-right font-mono text-[0.8125rem]",
                      blocked ? "font-medium text-accent" : "text-fg-2",
                    )}
                  >
                    {row.after}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="mt-4 text-[0.8125rem] leading-relaxed text-muted">{probe.footnote}</p>
      </figure>

      <div>
        <h3 className="text-base font-semibold tracking-[-0.01em] text-fg">What changed</h3>
        <dl className="mt-4 border-t border-line">
          {review.measures.map((m) => (
            <div key={m.title} className="grid gap-1.5 border-b border-line py-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-4">
              <dt className="text-[0.9375rem] font-medium text-fg">{m.title}</dt>
              <dd className="text-[0.9375rem] leading-relaxed text-fg-2">{m.body}</dd>
            </div>
          ))}
        </dl>
      </div>

      {review.image ? <ProjectImage image={review.image} /> : null}
    </div>
  );
}
