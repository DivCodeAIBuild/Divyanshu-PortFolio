import { focusAreas } from "@/lib/data";

export function FocusStrip() {
  return (
    <div className="relative border-y border-line bg-bg-alt/50">
      <div className="section-shell flex flex-col items-center justify-between gap-4 py-5 md:flex-row md:gap-8">
        <span className="mono-label shrink-0">Areas of focus</span>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 md:justify-end">
          {focusAreas.map((area, index) => (
            <span key={area} className="flex items-center gap-6">
              <span className="font-display text-[13px] font-medium text-muted transition-colors hover:text-ink">
                {area}
              </span>
              {index < focusAreas.length - 1 ? (
                <span className="hidden h-1 w-1 rounded-full bg-accent/60 sm:block" aria-hidden="true" />
              ) : null}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
