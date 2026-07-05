"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { mockRepositories } from "@/lib/mock-data";
import {
  CATEGORIES,
  CATEGORY_LABELS,
  PROOF_LABELS,
  STATUS_LABELS,
  type Category,
  type Priority,
  type ProofStatus,
  type RepoStatus,
} from "@/lib/types";
import { RepoTable } from "./RepoTable";

const STATUSES: RepoStatus[] = ["green", "orange", "red", "black"];
const PROOFS: ProofStatus[] = ["verified", "partial", "missing"];
const PRIORITIES: Priority[] = ["critical", "high", "medium", "low"];

const selectClass =
  "rounded-md border border-edge bg-panel-2 px-2.5 py-1.5 text-sm text-zinc-300 focus:border-neon focus:outline-none";

function isRepoStatus(value: string | null): value is RepoStatus {
  return STATUSES.includes(value as RepoStatus);
}

export function RepositoryBrowser() {
  const searchParams = useSearchParams();
  const initialStatus = searchParams.get("status");

  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<RepoStatus | "all">(
    isRepoStatus(initialStatus) ? initialStatus : "all"
  );
  const [proof, setProof] = useState<ProofStatus | "all">("all");
  const [category, setCategory] = useState<Category | "all">("all");
  const [priority, setPriority] = useState<Priority | "all">("all");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return mockRepositories.filter((repo) => {
      if (
        normalized &&
        !repo.name.toLowerCase().includes(normalized) &&
        !repo.description.toLowerCase().includes(normalized)
      ) {
        return false;
      }
      if (status !== "all" && repo.status !== status) return false;
      if (proof !== "all" && repo.proofStatus !== proof) return false;
      if (category !== "all" && repo.category !== category) return false;
      if (priority !== "all" && repo.priority !== priority) return false;
      return true;
    });
  }, [query, status, proof, category, priority]);

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-edge bg-panel p-4">
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by name or description…"
          className="w-full rounded-md border border-edge bg-panel-2 px-3 py-2 text-sm text-zinc-200 placeholder:text-zinc-600 focus:border-neon focus:outline-none"
        />
        <div className="mt-3 flex flex-wrap gap-2">
          <select
            aria-label="Filter by status"
            value={status}
            onChange={(event) =>
              setStatus(event.target.value as RepoStatus | "all")
            }
            className={selectClass}
          >
            <option value="all">Status: all</option>
            {STATUSES.map((value) => (
              <option key={value} value={value}>
                {STATUS_LABELS[value]}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by proof status"
            value={proof}
            onChange={(event) =>
              setProof(event.target.value as ProofStatus | "all")
            }
            className={selectClass}
          >
            <option value="all">Proof: all</option>
            {PROOFS.map((value) => (
              <option key={value} value={value}>
                {PROOF_LABELS[value]}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by category"
            value={category}
            onChange={(event) =>
              setCategory(event.target.value as Category | "all")
            }
            className={selectClass}
          >
            <option value="all">Category: all</option>
            {CATEGORIES.map((value) => (
              <option key={value} value={value}>
                {CATEGORY_LABELS[value]}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by priority"
            value={priority}
            onChange={(event) =>
              setPriority(event.target.value as Priority | "all")
            }
            className={selectClass}
          >
            <option value="all">Priority: all</option>
            {PRIORITIES.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="text-xs text-zinc-500">
        {filtered.length} of {mockRepositories.length} repositories
      </p>

      <RepoTable repos={filtered} />
    </div>
  );
}
