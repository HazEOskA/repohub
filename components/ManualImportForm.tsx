"use client";

import { useEffect, useState } from "react";
import {
  CATEGORIES,
  CATEGORY_LABELS,
  type Category,
} from "@/lib/types";

interface DraftRepo {
  name: string;
  description: string;
  category: Category;
  githubUrl: string;
  branch: string;
}

const STORAGE_KEY = "repohub.manualImports.v0_1";

const inputClass =
  "w-full rounded-md border border-edge bg-panel-2 px-3 py-2 text-sm text-zinc-200 placeholder:text-zinc-600 focus:border-neon focus:outline-none";

/**
 * Manual local-first entry form. Drafts are stored in the browser's
 * localStorage only — they are NOT merged into the mock dataset that the
 * dashboard pages read, and they never leave this machine.
 */
export function ManualImportForm() {
  const [drafts, setDrafts] = useState<DraftRepo[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [form, setForm] = useState<DraftRepo>({
    name: "",
    description: "",
    category: "product",
    githubUrl: "",
    branch: "main",
  });

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setDrafts(JSON.parse(raw) as DraftRepo[]);
    } catch {
      // Corrupt or unavailable storage — start clean.
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(drafts));
    } catch {
      // Storage unavailable (private mode etc.) — drafts stay in memory.
    }
  }, [drafts, loaded]);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!form.name.trim()) return;
    setDrafts((current) => [...current, { ...form, name: form.name.trim() }]);
    setForm({
      name: "",
      description: "",
      category: "product",
      githubUrl: "",
      branch: "main",
    });
  }

  return (
    <section className="rounded-lg border border-edge bg-panel p-4 md:p-5">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-300">
        Manual Repo Entry
      </h2>
      <p className="mt-1 text-xs text-zinc-500">
        Drafts are saved to this browser&apos;s localStorage only. In v0.1 they
        are not merged into the dashboard dataset — edit{" "}
        <code className="font-mono text-neon">lib/mock-data.ts</code> to change
        what the Control Desk shows.
      </p>

      <form onSubmit={handleSubmit} className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="mb-1 block text-xs text-zinc-500" htmlFor="name">
            Name *
          </label>
          <input
            id="name"
            required
            value={form.name}
            onChange={(event) =>
              setForm({ ...form, name: event.target.value })
            }
            placeholder="My New Repo"
            className={inputClass}
          />
        </div>
        <div className="sm:col-span-2">
          <label
            className="mb-1 block text-xs text-zinc-500"
            htmlFor="description"
          >
            Description
          </label>
          <input
            id="description"
            value={form.description}
            onChange={(event) =>
              setForm({ ...form, description: event.target.value })
            }
            placeholder="What is this repository?"
            className={inputClass}
          />
        </div>
        <div>
          <label
            className="mb-1 block text-xs text-zinc-500"
            htmlFor="category"
          >
            Category
          </label>
          <select
            id="category"
            value={form.category}
            onChange={(event) =>
              setForm({ ...form, category: event.target.value as Category })
            }
            className={inputClass}
          >
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {CATEGORY_LABELS[category]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs text-zinc-500" htmlFor="branch">
            Branch
          </label>
          <input
            id="branch"
            value={form.branch}
            onChange={(event) =>
              setForm({ ...form, branch: event.target.value })
            }
            placeholder="main"
            className={inputClass}
          />
        </div>
        <div className="sm:col-span-2">
          <label
            className="mb-1 block text-xs text-zinc-500"
            htmlFor="githubUrl"
          >
            GitHub URL (read-only reference)
          </label>
          <input
            id="githubUrl"
            type="url"
            value={form.githubUrl}
            onChange={(event) =>
              setForm({ ...form, githubUrl: event.target.value })
            }
            placeholder="https://github.com/user/repo"
            className={inputClass}
          />
        </div>
        <div className="sm:col-span-2">
          <button
            type="submit"
            className="rounded-md border border-neon/50 bg-neon/10 px-4 py-2 text-sm font-semibold text-neon transition-colors hover:bg-neon/20"
          >
            Save Draft Locally
          </button>
        </div>
      </form>

      {drafts.length > 0 && (
        <div className="mt-5 border-t border-edge pt-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
              Local Drafts ({drafts.length})
            </h3>
            <button
              type="button"
              onClick={() => setDrafts([])}
              className="text-xs text-zinc-500 hover:text-red-400"
            >
              Clear all
            </button>
          </div>
          <ul className="mt-2 space-y-2">
            {drafts.map((draft, index) => (
              <li
                key={`${draft.name}-${index}`}
                className="rounded-md border border-edge bg-panel-2 px-3 py-2 text-sm"
              >
                <span className="font-semibold text-zinc-200">
                  {draft.name}
                </span>
                <span className="ml-2 text-xs text-zinc-500">
                  {CATEGORY_LABELS[draft.category]}
                  {draft.branch && ` · ${draft.branch}`}
                </span>
                {draft.description && (
                  <p className="mt-0.5 text-xs text-zinc-500">
                    {draft.description}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
