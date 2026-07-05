import type { Priority } from "@/lib/types";

const styles: Record<Priority, string> = {
  critical: "bg-fuchsia-500/15 text-fuchsia-400 border-fuchsia-500/40",
  high: "bg-sky-500/15 text-sky-400 border-sky-500/40",
  medium: "bg-indigo-500/15 text-indigo-400 border-indigo-500/40",
  low: "bg-zinc-500/15 text-zinc-400 border-zinc-500/40",
};

export function PriorityBadge({ priority }: { priority: Priority }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium uppercase tracking-wide ${styles[priority]}`}
    >
      {priority}
    </span>
  );
}
