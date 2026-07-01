const sampleManifest = {
  manifestVersion: "0.1",
  generatedAt: "2026-07-01",
  repositories: [
    {
      id: "example-repo",
      name: "Example Repo",
      description: "Short description of what this repository is.",
      category: "product",
      status: "orange",
      proofStatus: "partial",
      priority: "high",
      localPath: "~/dev/example-repo",
      githubUrl: "https://github.com/user/example-repo",
      branch: "main",
      latestCommit: "abc1234",
      deployUrl: "https://example-repo.example.vercel.app",
      lastValidationCommand: "npm run build",
      lastValidationResult: "pass",
      blocker: "",
      nextAction: "Deploy a preview and record the URL.",
      decisionLog: [
        {
          date: "2026-07-01",
          decision: "Adopted RepoHub manifest format.",
          reason: "Single source of truth for repo evidence.",
        },
      ],
    },
  ],
};

export function ImportManifestExample() {
  return (
    <div className="rounded-lg border border-edge bg-panel p-4 md:p-5">
      <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-300">
        Sample Manifest (repohub.manifest.json)
      </h3>
      <p className="mt-1 text-xs text-zinc-500">
        A local manifest file is the intended local-first import path. Keep one
        per machine, versioned in a private repo if desired. Never put tokens
        in a manifest.
      </p>
      <pre className="mt-3 overflow-x-auto rounded-md border border-edge bg-surface p-3 font-mono text-[11px] leading-relaxed text-zinc-300">
        {JSON.stringify(sampleManifest, null, 2)}
      </pre>
    </div>
  );
}
