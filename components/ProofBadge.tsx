import { PROOF_LABELS, type ProofStatus } from "@/lib/types";

const styles: Record<ProofStatus, string> = {
  verified: "bg-lime-500/15 text-lime-400 border-lime-500/40",
  partial: "bg-yellow-500/15 text-yellow-400 border-yellow-500/40",
  missing: "bg-rose-500/15 text-rose-400 border-rose-500/40",
};

const icons: Record<ProofStatus, string> = {
  verified: "✓",
  partial: "◐",
  missing: "✕",
};

export function ProofBadge({ proof }: { proof: ProofStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${styles[proof]}`}
    >
      <span aria-hidden>{icons[proof]}</span>
      {PROOF_LABELS[proof]}
    </span>
  );
}
