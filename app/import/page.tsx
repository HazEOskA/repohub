import { ImportManifestExample } from "@/components/ImportManifestExample";
import { ManualImportForm } from "@/components/ManualImportForm";

export const metadata = {
  title: "Import Center — RepoHub",
};

export default function ImportPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-xl font-bold tracking-tight text-zinc-100 md:text-2xl">
          Import Center
        </h1>
        <p className="mt-1 text-sm text-zinc-500">
          Safe, local-first ways to get repositories into RepoHub. No external
          APIs, no tokens, no write actions.
        </p>
      </header>

      <ManualImportForm />

      {/* Mocked GitHub import */}
      <section className="rounded-lg border border-fuchsia-500/30 bg-panel p-4 md:p-5">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-300">
            GitHub Import
          </h2>
          <span className="rounded-full border border-fuchsia-500/40 bg-fuchsia-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-fuchsia-400">
            MOCK / READ-ONLY FUTURE
          </span>
        </div>
        <p className="mt-2 text-sm text-zinc-400">
          Planned for v0.2: a <strong>read-only</strong> GitHub sync that pulls
          repository names, branches, and commit hashes. It will never push,
          never open PRs, never modify anything on GitHub.
        </p>
        <ul className="mt-3 space-y-1 text-xs text-zinc-500">
          <li>· OAuth is not implemented in v0.1 — the button below is inert.</li>
          <li>· No tokens are stored anywhere in this app.</li>
          <li>· Sync results will only fill evidence fields, never overwrite decisions.</li>
        </ul>
        <button
          type="button"
          disabled
          className="mt-4 cursor-not-allowed rounded-md border border-edge bg-panel-2 px-4 py-2 text-sm text-zinc-600"
        >
          Connect GitHub (disabled in v0.1)
        </button>
      </section>

      {/* Manifest import explanation */}
      <section className="rounded-lg border border-edge bg-panel p-4 md:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-300">
          Local Manifest Import
        </h2>
        <p className="mt-2 text-sm text-zinc-400">
          The local-first import path: keep a{" "}
          <code className="rounded bg-panel-2 px-1 py-0.5 font-mono text-xs text-neon">
            repohub.manifest.json
          </code>{" "}
          file describing your repositories, and load it into RepoHub. In v0.1
          the manifest format is defined and documented, but the loader is not
          wired up — the app reads from{" "}
          <code className="rounded bg-panel-2 px-1 py-0.5 font-mono text-xs text-neon">
            lib/mock-data.ts
          </code>
          . To change what the dashboard shows today, edit that file directly.
        </p>
      </section>

      <ImportManifestExample />
    </div>
  );
}
