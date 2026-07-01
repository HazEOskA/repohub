import Link from "next/link";
import { notFound } from "next/navigation";
import { getRepositoryById, mockRepositories } from "@/lib/mock-data";
import { calculateEvidenceScore } from "@/lib/helpers";
import { CATEGORY_LABELS } from "@/lib/types";
import { StatusBadge } from "@/components/StatusBadge";
import { ProofBadge } from "@/components/ProofBadge";
import { PriorityBadge } from "@/components/PriorityBadge";
import { EvidencePanel } from "@/components/EvidencePanel";
import { DecisionLog } from "@/components/DecisionLog";

export function generateStaticParams() {
  return mockRepositories.map((repo) => ({ id: repo.id }));
}

function IdentityRow({
  label,
  value,
  mono = false,
  href,
}: {
  label: string;
  value?: string;
  mono?: boolean;
  href?: string;
}) {
  return (
    <div className="flex flex-col gap-0.5 py-2 sm:flex-row sm:items-baseline sm:gap-4">
      <dt className="w-40 shrink-0 text-xs uppercase tracking-wide text-zinc-600">
        {label}
      </dt>
      <dd
        className={`min-w-0 break-all text-sm ${
          mono ? "font-mono" : ""
        } ${value ? "text-zinc-200" : "text-zinc-600"}`}
      >
        {value ? (
          href ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-400 hover:underline"
            >
              {value}
            </a>
          ) : (
            value
          )
        ) : (
          "— not recorded —"
        )}
      </dd>
    </div>
  );
}

export default async function RepoDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const repo = getRepositoryById(id);
  if (!repo) notFound();

  const evidence = calculateEvidenceScore(repo);

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/repositories"
          className="text-xs text-zinc-500 hover:text-neon"
        >
          ← All repositories
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="text-xl font-bold tracking-tight text-zinc-100 md:text-2xl">
            {repo.name}
          </h1>
          <StatusBadge status={repo.status} />
          <ProofBadge proof={repo.proofStatus} />
          <PriorityBadge priority={repo.priority} />
        </div>
        <p className="mt-1 text-sm text-zinc-400">{repo.description}</p>
      </div>

      {/* Identity */}
      <section className="rounded-lg border border-edge bg-panel p-4 md:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-300">
          Repository Identity
        </h2>
        <dl className="mt-2 divide-y divide-edge/60">
          <IdentityRow label="ID" value={repo.id} mono />
          <IdentityRow
            label="Category"
            value={CATEGORY_LABELS[repo.category]}
          />
          <IdentityRow label="Local path" value={repo.localPath} mono />
          <IdentityRow
            label="GitHub URL"
            value={repo.githubUrl}
            mono
            href={repo.githubUrl}
          />
          <IdentityRow label="Active branch" value={repo.branch} mono />
          <IdentityRow
            label="Latest commit"
            value={repo.latestCommit}
            mono
          />
          <IdentityRow
            label="Deploy / preview URL"
            value={repo.deployUrl}
            mono
            href={repo.deployUrl}
          />
          <IdentityRow label="Last updated" value={repo.updatedAt} mono />
        </dl>
      </section>

      <EvidencePanel repo={repo} evidence={evidence} />

      {/* Blocker / risk */}
      <section
        className={`rounded-lg border p-4 md:p-5 ${
          repo.blocker
            ? "border-red-500/40 bg-red-500/5"
            : "border-edge bg-panel"
        }`}
      >
        <h2
          className={`text-sm font-semibold uppercase tracking-wide ${
            repo.blocker ? "text-red-400" : "text-zinc-300"
          }`}
        >
          Blocker / Risk
        </h2>
        <p
          className={`mt-2 text-sm ${
            repo.blocker ? "text-red-200" : "text-zinc-500"
          }`}
        >
          {repo.blocker ?? "No blocker recorded."}
        </p>
      </section>

      {/* Next action */}
      <section className="rounded-lg border border-neon/30 bg-panel p-4 md:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-neon">
          Next Concrete Action
        </h2>
        <p className="mt-2 text-sm text-zinc-200">
          {repo.nextAction ?? "No next action recorded — this costs an evidence point."}
        </p>
      </section>

      <DecisionLog entries={repo.decisionLog} />
    </div>
  );
}
