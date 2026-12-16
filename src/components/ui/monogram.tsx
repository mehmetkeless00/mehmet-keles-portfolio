/** The "MK." monogram: Geist letters with an electric-blue full stop. */
export function Monogram({ className }: { className?: string }) {
  return (
    <span className={className} aria-hidden="true">
      <span className="font-semibold tracking-[-0.04em]">MK</span>
      <span className="text-accent">.</span>
    </span>
  );
}
