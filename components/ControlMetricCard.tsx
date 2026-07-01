const accents = {
  neutral: "border-edge",
  green: "border-emerald-500/40",
  orange: "border-amber-500/40",
  red: "border-red-500/40",
  black: "border-zinc-600/60",
  cyber: "border-fuchsia-500/40",
} as const;

const valueColors = {
  neutral: "text-zinc-100",
  green: "text-emerald-400",
  orange: "text-amber-400",
  red: "text-red-400",
  black: "text-zinc-400",
  cyber: "text-fuchsia-400",
} as const;

export function ControlMetricCard({
  label,
  value,
  accent = "neutral",
  sub,
}: {
  label: string;
  value: number | string;
  accent?: keyof typeof accents;
  sub?: string;
}) {
  return (
    <div
      className={`rounded-lg border bg-panel px-4 py-3 ${accents[accent]}`}
    >
      <p className="text-[11px] font-medium uppercase tracking-wide text-zinc-500">
        {label}
      </p>
      <p className={`mt-1 text-2xl font-bold tabular-nums ${valueColors[accent]}`}>
        {value}
      </p>
      {sub && <p className="mt-0.5 text-[11px] text-zinc-500">{sub}</p>}
    </div>
  );
}
