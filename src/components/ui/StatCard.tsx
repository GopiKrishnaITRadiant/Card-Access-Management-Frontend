import type { Stat, StatTone } from "../../types/statTypes";

const tones: Record<StatTone, string> = {
  brand: "bg-brand-soft text-brand",
  warning: "bg-warning-soft text-warning",
  success: "bg-success-soft text-success",
};

export default function StatCard({ label, value, note, icon, tone }: Stat) {
  return (
    <article className="rounded-card border border-line bg-surface pl-3 pr-2 pt-0 pb-2 shadow-card transition-shadow hover:shadow-md">
      <div className="flex items-center justify-between gap-3 text-center">
        <p className="text-sm font-medium text-ink-muted">{label}</p>
        <span
          className={`grid h-10 w-10 place-items-center rounded-ctl ${tones[tone]}`}
        >
          <i className={`pi ${icon}`} aria-hidden="true" />
        </span>
      </div>
      <p className="mt-1 text-2xl font-bold tracking-tight text-ink">{value}</p>
      <p className="mt-1 text-xs leading-relaxed text-ink-faint">{note}</p>
    </article>
  );
}
