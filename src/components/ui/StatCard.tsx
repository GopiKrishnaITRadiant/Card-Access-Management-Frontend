import type { Stat, StatTone } from "../../types/statTypes";

const tones: Record<StatTone, string> = {
  brand: "bg-brand-soft text-brand",
  warning: "bg-warning-soft text-warning",
  success: "bg-success-soft text-success",
};

export default function StatCard({ label, value, note, icon, tone }: Stat) {
  return (
    <article className="rounded-card border border-line bg-surface p-5 shadow-card transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between">
        <p className="text-sm font-medium text-ink-muted">{label}</p>
        <span className={`grid h-10 w-10 place-items-center rounded-ctl ${tones[tone]}`}>
          <i className={`pi ${icon}`} aria-hidden="true" />
        </span>
      </div>
      <p className="mt-5 text-2xl font-bold tracking-tight text-ink">{value}</p>
      <p className="mt-2 text-xs leading-relaxed text-ink-faint">{note}</p>
    </article>
  );
}
