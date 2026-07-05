/**
 * RepoHub v0.1 — pure helper functions over the repository dataset.
 * All functions are side-effect free and operate on the array they receive.
 */
import {
  PRIORITY_ORDER,
  type EvidenceScore,
  type ProofStatus,
  type Repository,
  type RepoStatus,
} from "./types";

export function getStatusCounts(
  repos: Repository[]
): Record<RepoStatus, number> {
  const counts: Record<RepoStatus, number> = {
    green: 0,
    orange: 0,
    red: 0,
    black: 0,
  };
  for (const repo of repos) {
    counts[repo.status] += 1;
  }
  return counts;
}

export function getProofCounts(
  repos: Repository[]
): Record<ProofStatus, number> {
  const counts: Record<ProofStatus, number> = {
    verified: 0,
    partial: 0,
    missing: 0,
  };
  for (const repo of repos) {
    counts[repo.proofStatus] += 1;
  }
  return counts;
}

export function getBlockedRepos(repos: Repository[]): Repository[] {
  return repos.filter(
    (repo) => Boolean(repo.blocker) || repo.status === "red"
  );
}

/** Deploy-ready: has a deploy URL and is not blocked or archived. */
export function getDeployReadyRepos(repos: Repository[]): Repository[] {
  return repos.filter(
    (repo) =>
      Boolean(repo.deployUrl) &&
      repo.status !== "red" &&
      repo.status !== "black" &&
      !repo.blocker
  );
}

export function getCriticalRepos(repos: Repository[]): Repository[] {
  return repos.filter(
    (repo) => repo.priority === "critical" && repo.status !== "black"
  );
}

const STATUS_URGENCY: Record<RepoStatus, number> = {
  red: 0,
  orange: 1,
  green: 2,
  black: 3,
};

/**
 * Top next concrete actions, ordered by priority then by how broken the
 * repo is (red first). Archived repos are excluded — they have no "next".
 */
export function getTopNextActions(
  repos: Repository[],
  limit = 3
): Repository[] {
  return repos
    .filter((repo) => Boolean(repo.nextAction) && repo.status !== "black")
    .sort(
      (a, b) =>
        PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority] ||
        STATUS_URGENCY[a.status] - STATUS_URGENCY[b.status]
    )
    .slice(0, limit);
}

/**
 * Evidence score: one point per piece of verifiable proof.
 * See docs/VALIDATION_FLOW_v0.1.md for the full model.
 */
export function calculateEvidenceScore(repo: Repository): EvidenceScore {
  const checks = [
    { label: "GitHub URL present", met: Boolean(repo.githubUrl) },
    { label: "Latest commit hash present", met: Boolean(repo.latestCommit) },
    { label: "Active branch present", met: Boolean(repo.branch) },
    { label: "Deploy URL present", met: Boolean(repo.deployUrl) },
    {
      label: "Validation command recorded",
      met: Boolean(repo.lastValidationCommand),
    },
    {
      label: "Last validation result is pass",
      met: repo.lastValidationResult === "pass",
    },
    { label: "No blocker present", met: !repo.blocker },
    { label: "Next concrete action present", met: Boolean(repo.nextAction) },
    {
      label: "Decision log has at least one entry",
      met: repo.decisionLog.length > 0,
    },
  ];

  const score = checks.filter((check) => check.met).length;
  const max = checks.length;
  return {
    score,
    max,
    percent: Math.round((score / max) * 100),
    checks,
  };
}
