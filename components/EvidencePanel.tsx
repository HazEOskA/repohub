import type { EvidenceScore, Repository } from "@/lib/types";

function scoreColor(percent: number): string {
  if (percent >= 80) return "text-emerald-400";
  if (percent >= 50) return "text-amber-400";
  return "text-red-400";
}

function barColor(percent: number): string {
  if (percent >= 80) return "bg-emerald-400";
  if (percent >= 50) return "bg-amber-400";
  return "bg-red-400";
}

export function EvidencePanel({
  repo,
  evidence,
}: {
  repo: Repository;
  evidence: EvidenceScore;
}) {
  return (
    <section className="rounded-lg border border-edge bg-panel p-4 md:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-300">
          Evidence / Proof Score
        </h2>
        <p className={`text-2xl font-bold tabular-nums ${scoreColor(evidence.percent)}`}>
          {evidence.score}/{evidence.max}
          <span className="ml-2 text-sm font-medium text-zinc-500">
            {evidence.percent}%
          </span>
        </p>
      </div>

      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-panel-2">
        <div
          className={`h-full rounded-full ${barColor(evidence.percent)}`}
          style={{ width: `${evidence.percent}%` }}
        />
      </div>

      <ul className="mt-4 grid gap-1.5 sm:grid-cols-2">
        {evidence.checks.map((check) => (
          <li
            key={check.label}
            className={`flex items-center gap-2 text-xs ${
              check.met ? "text-zinc-300" : "text-zinc-600"
            }`}
          >
            <span
              aria-hidden
              className={check.met ? "text-emerald-400" : "text-red-400/70"}
            >
              {check.met ? "✓" : "✕"}
            </span>
            {check.label}
          </li>
        ))}
      </ul>

      <div className="mt-4 grid gap-2 border-t border-edge pt-4 text-xs sm:grid-cols-2">
        <div>
          <p className="text-zinc-600">Last validation command</p>
          <p className="mt-0.5 font-mono text-zinc-300">
            {repo.lastValidationCommand ?? "— not recorded —"}
          </p>
        </div>
        <div>
          <p className="text-zinc-600">Last validation result</p>
          <p
            className={`mt-0.5 font-mono font-semibold ${
              repo.lastValidationResult === "pass"
                ? "text-emerald-400"
                : repo.lastValidationResult === "fail"
                  ? "text-red-400"
                  : "text-zinc-500"
            }`}
          >
            {repo.lastValidationResult.toUpperCase()}
            {repo.lastValidatedAt && (
              <span className="ml-2 font-normal text-zinc-500">
                ({repo.lastValidatedAt})
              </span>
            )}
          </p>
        </div>
      </div>

      {repo.isMock && (
        <p className="mt-4 text-[11px] text-zinc-600">
          ⚠ This record is mock data (v0.1). Validation results shown here are
          illustrative, not real runs.
        </p>
      )}
    </section>
  );
}
