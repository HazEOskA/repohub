import Link from "next/link";
import type { Repository } from "@/lib/types";
import { PriorityBadge } from "./PriorityBadge";
import { StatusBadge } from "./StatusBadge";
import { EmptyState } from "./EmptyState";

export function NextActionsPanel({ repos }: { repos: Repository[] }) {
  return (
    <section className="rounded-lg border border-edge bg-panel p-4 md:p-5">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-300">
        Today&apos;s Top Next Actions
      </h2>
      {repos.length === 0 ? (
        <div className="mt-3">
          <EmptyState title="No pending actions" hint="All repositories have empty next-action fields." />
        </div>
      ) : (
        <ol className="mt-3 space-y-3">
          {repos.map((repo, index) => (
            <li
              key={repo.id}
              className="rounded-md border border-edge bg-panel-2 p-3"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs text-neon">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <Link
                  href={`/repositories/${repo.id}`}
                  className="text-sm font-semibold text-zinc-100 hover:text-neon"
                >
                  {repo.name}
                </Link>
                <PriorityBadge priority={repo.priority} />
                <StatusBadge status={repo.status} />
              </div>
              <p className="mt-1.5 text-sm text-zinc-400">{repo.nextAction}</p>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
