import type { DecisionEntry } from "@/lib/types";
import { EmptyState } from "./EmptyState";

export function DecisionLog({ entries }: { entries: DecisionEntry[] }) {
  return (
    <section className="rounded-lg border border-edge bg-panel p-4 md:p-5">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-300">
        Decision Log
      </h2>
      {entries.length === 0 ? (
        <div className="mt-3">
          <EmptyState
            title="No decisions recorded"
            hint="A repository without recorded decisions loses evidence points."
          />
        </div>
      ) : (
        <ol className="mt-3 space-y-3 border-l border-edge pl-4">
          {entries.map((entry, index) => (
            <li key={`${entry.date}-${index}`} className="relative">
              <span
                aria-hidden
                className="absolute -left-[21px] top-1.5 h-2 w-2 rounded-full bg-cyber"
              />
              <p className="font-mono text-[11px] text-zinc-500">{entry.date}</p>
              <p className="mt-0.5 text-sm font-medium text-zinc-200">
                {entry.decision}
              </p>
              {entry.reason && (
                <p className="mt-0.5 text-xs text-zinc-500">{entry.reason}</p>
              )}
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
