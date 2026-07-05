import Link from "next/link";
import { CATEGORY_LABELS, type Repository } from "@/lib/types";
import { StatusBadge } from "./StatusBadge";
import { ProofBadge } from "./ProofBadge";
import { PriorityBadge } from "./PriorityBadge";
import { RepoCard } from "./RepoCard";
import { EmptyState } from "./EmptyState";

/**
 * Responsive repository list: card grid on mobile, table on desktop.
 */
export function RepoTable({ repos }: { repos: Repository[] }) {
  if (repos.length === 0) {
    return (
      <EmptyState
        title="No repositories match the current filters"
        hint="Adjust search or filters to see results."
      />
    );
  }

  return (
    <>
      {/* Mobile: cards */}
      <div className="grid gap-4 lg:hidden">
        {repos.map((repo) => (
          <RepoCard key={repo.id} repo={repo} />
        ))}
      </div>

      {/* Desktop: table */}
      <div className="hidden overflow-x-auto rounded-lg border border-edge bg-panel lg:block">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-edge text-[11px] uppercase tracking-wide text-zinc-500">
              <th className="px-4 py-3 font-medium">Repository</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Proof</th>
              <th className="px-4 py-3 font-medium">Priority</th>
              <th className="px-4 py-3 font-medium">Branch / Commit</th>
              <th className="px-4 py-3 font-medium">Next Action</th>
            </tr>
          </thead>
          <tbody>
            {repos.map((repo) => (
              <tr
                key={repo.id}
                className="border-b border-edge/60 last:border-b-0 hover:bg-panel-2"
              >
                <td className="max-w-64 px-4 py-3 align-top">
                  <Link
                    href={`/repositories/${repo.id}`}
                    className="font-semibold text-zinc-100 hover:text-neon"
                  >
                    {repo.name}
                  </Link>
                  <p className="text-xs text-zinc-500">
                    {CATEGORY_LABELS[repo.category]}
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs text-zinc-400">
                    {repo.description}
                  </p>
                  {repo.deployUrl && (
                    <p className="mt-1 truncate font-mono text-xs text-sky-400">
                      {repo.deployUrl}
                    </p>
                  )}
                </td>
                <td className="px-4 py-3 align-top">
                  <StatusBadge status={repo.status} />
                  {repo.blocker && (
                    <p className="mt-1.5 max-w-48 text-xs text-red-300/80">
                      {repo.blocker}
                    </p>
                  )}
                </td>
                <td className="px-4 py-3 align-top">
                  <ProofBadge proof={repo.proofStatus} />
                </td>
                <td className="px-4 py-3 align-top">
                  <PriorityBadge priority={repo.priority} />
                </td>
                <td className="px-4 py-3 align-top font-mono text-xs text-zinc-400">
                  <p className="max-w-40 truncate">{repo.branch ?? "—"}</p>
                  <p className="text-zinc-500">{repo.latestCommit ?? "—"}</p>
                </td>
                <td className="max-w-56 px-4 py-3 align-top text-xs text-zinc-300">
                  {repo.nextAction ?? "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
