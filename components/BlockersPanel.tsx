import Link from "next/link";
import type { Repository } from "@/lib/types";
import { EmptyState } from "./EmptyState";

export function BlockersPanel({ repos }: { repos: Repository[] }) {
  return (
    <section className="rounded-lg border border-red-500/30 bg-panel p-4 md:p-5">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-red-400">
        Blockers &amp; Risks
      </h2>
      {repos.length === 0 ? (
        <div className="mt-3">
          <EmptyState title="No blocked repositories" />
        </div>
      ) : (
        <ul className="mt-3 space-y-3">
          {repos.map((repo) => (
            <li
              key={repo.id}
              className="rounded-md border border-red-500/20 bg-panel-2 p-3"
            >
              <Link
                href={`/repositories/${repo.id}`}
                className="text-sm font-semibold text-zinc-100 hover:text-red-400"
              >
                {repo.name}
              </Link>
              <p className="mt-1 text-sm text-red-300/80">
                {repo.blocker ?? "Status RED without a recorded blocker — investigate."}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
