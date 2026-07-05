import Link from "next/link";
import { CATEGORY_LABELS, type Repository } from "@/lib/types";
import { StatusBadge } from "./StatusBadge";
import { ProofBadge } from "./ProofBadge";
import { PriorityBadge } from "./PriorityBadge";

export function RepoCard({ repo }: { repo: Repository }) {
  return (
    <div className="rounded-lg border border-edge bg-panel p-4 transition-colors hover:border-zinc-600">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <Link
            href={`/repositories/${repo.id}`}
            className="text-base font-semibold text-zinc-100 hover:text-neon"
          >
            {repo.name}
          </Link>
          <p className="mt-0.5 text-xs uppercase tracking-wide text-zinc-500">
            {CATEGORY_LABELS[repo.category]}
          </p>
        </div>
        <PriorityBadge priority={repo.priority} />
      </div>

      <p className="mt-2 line-clamp-2 text-sm text-zinc-400">
        {repo.description}
      </p>

      <div className="mt-3 flex flex-wrap gap-2">
        <StatusBadge status={repo.status} />
        <ProofBadge proof={repo.proofStatus} />
      </div>

      <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
        <div>
          <dt className="text-zinc-600">Branch</dt>
          <dd className="truncate font-mono text-zinc-400">
            {repo.branch ?? "—"}
          </dd>
        </div>
        <div>
          <dt className="text-zinc-600">Commit</dt>
          <dd className="font-mono text-zinc-400">
            {repo.latestCommit ?? "—"}
          </dd>
        </div>
        {repo.deployUrl && (
          <div className="col-span-2">
            <dt className="text-zinc-600">Deploy</dt>
            <dd className="truncate font-mono text-sky-400">
              {repo.deployUrl}
            </dd>
          </div>
        )}
      </dl>

      {repo.blocker && (
        <p className="mt-3 rounded-md border border-red-500/30 bg-red-500/5 px-2.5 py-1.5 text-xs text-red-300">
          <span className="font-semibold">Blocker:</span> {repo.blocker}
        </p>
      )}

      {repo.nextAction && (
        <p className="mt-3 border-l-2 border-neon/60 pl-2.5 text-xs text-zinc-300">
          <span className="font-semibold text-zinc-500">Next:</span>{" "}
          {repo.nextAction}
        </p>
      )}
    </div>
  );
}
