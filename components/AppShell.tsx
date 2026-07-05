import { Sidebar } from "./Sidebar";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar />
      <main className="min-w-0 flex-1 px-4 py-6 md:px-8 md:py-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 rounded-md border border-edge bg-panel px-3 py-2 text-xs text-zinc-400">
            <span className="font-semibold text-neon">MOCK DATA MODE</span>{" "}
            — RepoHub v0.1 is local-first. Every repository record is mocked;
            no GitHub connection, no write actions, no tokens.
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}
