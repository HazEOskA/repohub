import Link from "next/link";
import { mockRepositories } from "@/lib/mock-data";
import { CATEGORIES, CATEGORY_LABELS, type Category } from "@/lib/types";
import { StatusBadge } from "@/components/StatusBadge";

export const metadata = {
  title: "Categories — RepoHub",
};

const descriptions: Record<Category, string> = {
  product: "Core product bets. These carry the roadmap.",
  "client-demo": "Presentation-grade demos shown to clients.",
  "internal-tool": "Tools that run the operation itself.",
  "skill-docs": "Documented skills, playbooks, and procedures.",
  experimental: "Prototypes and explorations. Expect rough edges.",
  archived: "Frozen or dead. Kept for reference only.",
};

export default function CategoriesPage() {
  const repos = mockRepositories;

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-xl font-bold tracking-tight text-zinc-100 md:text-2xl">
          Categories
        </h1>
        <p className="mt-1 text-sm text-zinc-500">
          Project categories and the repositories inside each.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        {CATEGORIES.map((category) => {
          const members = repos.filter((repo) => repo.category === category);
          return (
            <section
              key={category}
              className="rounded-lg border border-edge bg-panel p-4 md:p-5"
            >
              <div className="flex items-baseline justify-between">
                <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-200">
                  {CATEGORY_LABELS[category]}
                </h2>
                <span className="text-xl font-bold tabular-nums text-neon">
                  {members.length}
                </span>
              </div>
              <p className="mt-1 text-xs text-zinc-500">
                {descriptions[category]}
              </p>
              {members.length > 0 && (
                <ul className="mt-3 space-y-2 border-t border-edge pt-3">
                  {members.map((repo) => (
                    <li
                      key={repo.id}
                      className="flex flex-wrap items-center justify-between gap-2"
                    >
                      <Link
                        href={`/repositories/${repo.id}`}
                        className="text-sm text-zinc-300 hover:text-neon"
                      >
                        {repo.name}
                      </Link>
                      <StatusBadge status={repo.status} />
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
