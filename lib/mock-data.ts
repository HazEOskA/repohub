/**
 * RepoHub v0.1 — MOCK DATA.
 *
 * Every record here is fabricated for the local-first MVP. Commit hashes,
 * deploy URLs, and validation results are illustrative, not real claims.
 * `isMock: true` is set on every record and surfaced in the UI.
 */
import type { Repository } from "./types";

export const mockRepositories: Repository[] = [
  {
    id: "workflow-control-plane",
    name: "Workflow Control Plane",
    description:
      "Orchestration layer for multi-step business workflows. Core product bet.",
    category: "product",
    status: "green",
    proofStatus: "verified",
    priority: "critical",
    localPath: "~/dev/workflow-control-plane",
    githubUrl: "https://github.com/hazeoska/workflow-control-plane",
    branch: "main",
    latestCommit: "a3f8c21",
    deployUrl: "https://workflow-control-plane.example.vercel.app",
    lastValidationCommand: "npm run build && npm run test",
    lastValidationResult: "pass",
    lastValidatedAt: "2026-06-28",
    nextAction: "Cut v0.4 tag and record release evidence.",
    decisionLog: [
      {
        date: "2026-06-20",
        decision: "Adopt queue-based execution model.",
        reason: "Simpler retry semantics than event sourcing at this stage.",
      },
      {
        date: "2026-06-27",
        decision: "Freeze scope for v0.4.",
        reason: "Ship verified core before adding integrations.",
      },
    ],
    updatedAt: "2026-06-28",
    isMock: true,
  },
  {
    id: "animated-portfolio",
    name: "Animated Portfolio",
    description:
      "Motion-heavy personal portfolio site. Superseded by newer portfolio work.",
    category: "archived",
    status: "black",
    proofStatus: "partial",
    priority: "low",
    localPath: "~/dev/animated-portfolio",
    githubUrl: "https://github.com/hazeoska/animated-portfolio",
    branch: "main",
    latestCommit: "9d04b7e",
    lastValidationResult: "not-run",
    decisionLog: [
      {
        date: "2026-05-02",
        decision: "Archive project.",
        reason: "Replaced by new portfolio direction; keep for reference only.",
      },
    ],
    updatedAt: "2026-05-02",
    isMock: true,
  },
  {
    id: "promptpalace-os",
    name: "PromptPalace OS",
    description:
      "Prompt library and management system with versioning and tagging.",
    category: "product",
    status: "orange",
    proofStatus: "partial",
    priority: "high",
    localPath: "~/dev/promptpalace-os",
    githubUrl: "https://github.com/hazeoska/promptpalace-os",
    branch: "feature/prompt-versioning",
    latestCommit: "c71e5a9",
    lastValidationCommand: "npm run build",
    lastValidationResult: "pass",
    lastValidatedAt: "2026-06-15",
    nextAction: "Merge prompt-versioning branch and deploy a preview.",
    decisionLog: [
      {
        date: "2026-06-10",
        decision: "Store prompts as versioned JSON documents.",
        reason: "Avoid database dependency in the MVP.",
      },
    ],
    updatedAt: "2026-06-15",
    isMock: true,
  },
  {
    id: "discoveryhub-os",
    name: "DiscoveryHub OS",
    description:
      "Research and discovery workspace for aggregating sources and notes.",
    category: "product",
    status: "red",
    proofStatus: "missing",
    priority: "high",
    localPath: "~/dev/discoveryhub-os",
    githubUrl: "https://github.com/hazeoska/discoveryhub-os",
    branch: "main",
    lastValidationCommand: "npm run build",
    lastValidationResult: "fail",
    lastValidatedAt: "2026-06-22",
    blocker:
      "Build fails after dependency upgrade — type errors in the search indexer.",
    nextAction: "Pin dependency versions and fix indexer type errors.",
    decisionLog: [
      {
        date: "2026-06-22",
        decision: "Halt feature work until the build is green.",
        reason: "No feature is real on top of a broken build.",
      },
    ],
    updatedAt: "2026-06-22",
    isMock: true,
  },
  {
    id: "angelus-custos",
    name: "Angelus Custos",
    description:
      "Experimental guardian/monitoring agent concept. Early prototype.",
    category: "experimental",
    status: "red",
    proofStatus: "missing",
    priority: "medium",
    localPath: "~/dev/angelus-custos",
    branch: "prototype",
    lastValidationResult: "not-run",
    blocker:
      "No GitHub remote and no recorded validation — the repo exists only locally.",
    nextAction: "Push to GitHub and record a first validation run.",
    decisionLog: [],
    updatedAt: "2026-06-05",
    isMock: true,
  },
  {
    id: "repohub",
    name: "RepoHub",
    description:
      "This system. Evidence-based project & repository command center.",
    category: "internal-tool",
    status: "orange",
    proofStatus: "partial",
    priority: "critical",
    localPath: "~/dev/repohub",
    githubUrl: "https://github.com/hazeoska/repohub",
    branch: "claude/repohub-pro-v0.1-rhdc03",
    latestCommit: "97236b3",
    lastValidationCommand: "npm run build",
    lastValidationResult: "pass",
    lastValidatedAt: "2026-07-01",
    nextAction: "Deploy v0.1 to Vercel and record the preview URL.",
    decisionLog: [
      {
        date: "2026-07-01",
        decision: "v0.1 is local-first with mock data only.",
        reason: "Prove the evidence model before wiring external APIs.",
      },
      {
        date: "2026-07-01",
        decision: "No GitHub write actions in any v0.x release.",
        reason: "Safety rule: recommendation-only until human approval flow exists.",
      },
    ],
    updatedAt: "2026-07-01",
    isMock: true,
  },
  {
    id: "client-demo-dashboard",
    name: "Client Demo Dashboard",
    description:
      "Polished analytics dashboard used for client presentations.",
    category: "client-demo",
    status: "green",
    proofStatus: "verified",
    priority: "high",
    localPath: "~/dev/client-demo-dashboard",
    githubUrl: "https://github.com/hazeoska/client-demo-dashboard",
    branch: "main",
    latestCommit: "f2b9d10",
    deployUrl: "https://client-demo-dashboard.example.vercel.app",
    lastValidationCommand: "npm run lint && npm run build",
    lastValidationResult: "pass",
    lastValidatedAt: "2026-06-30",
    nextAction: "Refresh demo dataset before the next client session.",
    decisionLog: [
      {
        date: "2026-06-18",
        decision: "Keep demo data static and clearly labeled.",
        reason: "Never present fabricated numbers as live client data.",
      },
    ],
    updatedAt: "2026-06-30",
    isMock: true,
  },
  {
    id: "skill-documentation-system",
    name: "Skill Documentation System",
    description:
      "Structured documentation of skills, playbooks, and repeatable procedures.",
    category: "skill-docs",
    status: "orange",
    proofStatus: "partial",
    priority: "medium",
    localPath: "~/dev/skill-docs",
    githubUrl: "https://github.com/hazeoska/skill-documentation-system",
    branch: "main",
    latestCommit: "5e11c4d",
    lastValidationCommand: "npm run lint",
    lastValidationResult: "not-run",
    nextAction: "Run the docs linter and record the result.",
    decisionLog: [
      {
        date: "2026-06-12",
        decision: "One markdown file per skill, indexed by category.",
        reason: "Keep the system greppable and diff-friendly.",
      },
    ],
    updatedAt: "2026-06-12",
    isMock: true,
  },
];

export function getRepositoryById(id: string): Repository | undefined {
  return mockRepositories.find((repo) => repo.id === id);
}
