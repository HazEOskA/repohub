import { STATUS_LABELS, type RepoStatus } from "@/lib/types";

const styles: Record<RepoStatus, string> = {
  green: "bg-emerald-500/15 text-emerald-400 border-emerald-500/40",
  orange: "bg-amber-500/15 text-amber-400 border-amber-500/40",
  red: "bg-red-500/15 text-red-400 border-red-500/40",
  black: "bg-zinc-500/15 text-zinc-400 border-zinc-500/40",
};

const dots: Record<RepoStatus, string> = {
  green: "bg-emerald-400",
  orange: "bg-amber-400",
  red: "bg-red-400",
  black: "bg-zinc-500",
};

export function StatusBadge({ status }: { status: RepoStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${styles[status]}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dots[status]}`} />
      {STATUS_LABELS[status]}
    </span>
  );
}
