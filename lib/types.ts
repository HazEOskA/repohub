/**
 * RepoHub v0.1 — core domain types.
 * All data in v0.1 is local-first and mocked. See docs/FIELD_SCHEMA_v0.1.md.
 */

/** Traffic-light operational status. */
export type RepoStatus = "green" | "orange" | "red" | "black";

export const STATUS_LABELS: Record<RepoStatus, string> = {
  green: "Verified / Working",
  orange: "Needs Work / Partial",
  red: "Blocked / Broken",
  black: "Archived / Frozen",
};

/** How much evidence backs this repository's claimed state. */
export type ProofStatus = "verified" | "partial" | "missing";

export const PROOF_LABELS: Record<ProofStatus, string> = {
  verified: "Proof Verified",
  partial: "Partial Proof",
  missing: "Missing Proof",
};

export type Priority = "critical" | "high" | "medium" | "low";

export const PRIORITY_ORDER: Record<Priority, number> = {
  critical: 0,
  high: 1,
  medium: 2,
  low: 3,
};

export type Category =
  | "product"
  | "client-demo"
  | "internal-tool"
  | "skill-docs"
  | "experimental"
  | "archived";

export const CATEGORIES: Category[] = [
  "product",
  "client-demo",
  "internal-tool",
  "skill-docs",
  "experimental",
  "archived",
];

export const CATEGORY_LABELS: Record<Category, string> = {
  product: "Product",
  "client-demo": "Client Demo",
  "internal-tool": "Internal Tool",
  "skill-docs": "Skill Docs",
  experimental: "Experimental",
  archived: "Archived",
};

export type ValidationResult = "pass" | "fail" | "not-run";

export interface DecisionEntry {
  date: string; // ISO date (YYYY-MM-DD)
  decision: string;
  reason?: string;
}

export interface Repository {
  id: string;
  name: string;
  description: string;
  category: Category;
  status: RepoStatus;
  proofStatus: ProofStatus;
  priority: Priority;

  /** Local filesystem path of the working copy, if known. */
  localPath?: string;
  /** GitHub URL. Read-only reference; v0.1 never writes to GitHub. */
  githubUrl?: string;
  /** Active development branch. */
  branch?: string;
  /** Latest known commit hash (short or full). */
  latestCommit?: string;
  /** Deploy / preview URL, if one exists. */
  deployUrl?: string;

  /** Last command run to validate the repo (e.g. `npm run build`). */
  lastValidationCommand?: string;
  /** Outcome of the last validation command. */
  lastValidationResult: ValidationResult;
  /** ISO date the last validation was recorded. */
  lastValidatedAt?: string;

  /** Current blocker or risk. Empty/undefined means not blocked. */
  blocker?: string;
  /** The single next concrete action for this repo. */
  nextAction?: string;

  decisionLog: DecisionEntry[];

  /** ISO date of last update to this record. */
  updatedAt: string;

  /** v0.1: every record is mock data. Labeled explicitly — no fake claims. */
  isMock: boolean;
}

/** One line of the evidence-score breakdown. */
export interface EvidenceCheck {
  label: string;
  met: boolean;
}

export interface EvidenceScore {
  score: number;
  max: number;
  percent: number;
  checks: EvidenceCheck[];
}
