import { mockRepositories } from "@/lib/mock-data";
import {
  getBlockedRepos,
  getCriticalRepos,
  getDeployReadyRepos,
  getProofCounts,
  getStatusCounts,
  getTopNextActions,
} from "@/lib/helpers";
import { ControlMetricCard } from "@/components/ControlMetricCard";
import { NextActionsPanel } from "@/components/NextActionsPanel";
import { BlockersPanel } from "@/components/BlockersPanel";
import { StatusBadge } from "@/components/StatusBadge";
import type { RepoStatus } from "@/lib/types";
import Link from "next/link";

const TRAFFIC_ORDER: RepoStatus[] = ["red", "orange", "green", "black"];

export default function ControlDeskPage() {
  const repos = mockRepositories;
  const statusCounts = getStatusCounts(repos);
  const proofCounts = getProofCounts(repos);
  const blocked = getBlockedRepos(repos);
  const deployReady = getDeployReadyRepos(repos);
  const critical = getCriticalRepos(repos);
  const topActions = getTopNextActions(repos, 3);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-xl font-bold tracking-tight text-zinc-100 md:text-2xl">
          Control Desk
        </h1>
        <p className="mt-1 text-sm text-zinc-500">
          Operational status across all tracked repositories. Proof beats
          promises.
        </p>
      </header>

      {/* Core metrics */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        <ControlMetricCard label="Total Repositories" value={repos.length} />
        <ControlMetricCard
          label="Verified"
          value={proofCounts.verified}
          accent="green"
          sub="full proof recorded"
        />
        <ControlMetricCard
          label="Partial Proof"
          value={proofCounts.partial}
          accent="orange"
          sub="evidence incomplete"
        />
        <ControlMetricCard
          label="Missing Proof"
          value={proofCounts.missing}
          accent="red"
          sub="no usable evidence"
        />
        <ControlMetricCard
          label="Blocked"
          value={blocked.length}
          accent="red"
          sub="blocker or RED status"
        />
        <ControlMetricCard
          label="Deploy-Ready"
          value={deployReady.length}
          accent="green"
          sub="deploy URL, not blocked"
        />
        <ControlMetricCard
          label="Critical Priority"
          value={critical.length}
          accent="cyber"
          sub="excluding archived"
        />
        <ControlMetricCard
          label="Archived / Frozen"
          value={statusCounts.black}
          accent="black"
        />
      </div>

      {/* Traffic-light summary */}
      <section className="rounded-lg border border-edge bg-panel p-4 md:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-300">
          Traffic-Light Summary
        </h2>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {TRAFFIC_ORDER.map((status) => (
            <Link
              key={status}
              href={`/repositories?status=${status}`}
              className="flex items-center justify-between rounded-md border border-edge bg-panel-2 px-3 py-2.5 transition-colors hover:border-zinc-600"
            >
              <StatusBadge status={status} />
              <span className="text-lg font-bold tabular-nums text-zinc-100">
                {statusCounts[status]}
              </span>
            </Link>
          ))}
        </div>
        <p className="mt-3 text-[11px] text-zinc-600">
          RED = blocked / dangerous / broken · ORANGE = needs work / partial
          proof · GREEN = verified / working · BLACK = archived / frozen /
          dead.
        </p>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <NextActionsPanel repos={topActions} />
        <BlockersPanel repos={blocked} />
      </div>
    </div>
  );
}
