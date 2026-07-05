import { Suspense } from "react";
import { RepositoryBrowser } from "@/components/RepositoryBrowser";

export const metadata = {
  title: "Repositories — RepoHub",
};

export default function RepositoriesPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-xl font-bold tracking-tight text-zinc-100 md:text-2xl">
          Repositories
        </h1>
        <p className="mt-1 text-sm text-zinc-500">
          Search and filter all tracked repositories. All records are mock data
          in v0.1.
        </p>
      </header>
      <Suspense fallback={<p className="text-sm text-zinc-500">Loading…</p>}>
        <RepositoryBrowser />
      </Suspense>
    </div>
  );
}
