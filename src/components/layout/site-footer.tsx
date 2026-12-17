import { person } from "@/content/site";
import { ArrowUp } from "@/components/ui/icons";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="frame rails">
        <div className="flex flex-col gap-4 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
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
