export const metadata = {
  title: "Settings / Safety — RepoHub",
};

interface SafetySetting {
  name: string;
  state: string;
  tone: "planned" | "disabled" | "enforced";
  detail: string;
}

const settings: SafetySetting[] = [
  {
    name: "GitHub Sync",
    state: "PLANNED — READ-ONLY",
    tone: "planned",
    detail:
      "v0.2 will optionally pull repo names, branches, and commit hashes from GitHub. It will never write, push, or open PRs.",
  },
  {
    name: "Auto Deploy",
    state: "DISABLED",
    tone: "disabled",
    detail:
      "RepoHub never triggers deployments. Deploy URLs are recorded as evidence only, after a human deploys.",
  },
  {
    name: "Agent Actions",
    state: "RECOMMENDATION-ONLY",
    tone: "enforced",
    detail:
      "Any agent working with RepoHub data may recommend next actions. It may not execute write actions on repositories.",
  },
  {
    name: "Token Storage",
    state: "NOT IMPLEMENTED",
    tone: "disabled",
    detail:
      "No tokens, secrets, or credentials are stored in the frontend, in localStorage, or in the manifest format. This is by design, not omission.",
  },
  {
    name: "Human Approval",
    state: "REQUIRED FOR FUTURE WRITES",
    tone: "enforced",
    detail:
      "If any future version adds write capability, every write action must be explicitly approved by a human first.",
  },
];

const toneStyles: Record<SafetySetting["tone"], string> = {
  planned: "border-sky-500/40 bg-sky-500/15 text-sky-400",
  disabled: "border-zinc-500/40 bg-zinc-500/15 text-zinc-400",
  enforced: "border-lime-500/40 bg-lime-500/15 text-lime-400",
};

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-xl font-bold tracking-tight text-zinc-100 md:text-2xl">
          Settings / Safety
        </h1>
        <p className="mt-1 text-sm text-zinc-500">
          Safety posture and future integration state. These are the rules the
          system is built around — see docs/ARCHITECTURE_LOCK_v0.1.md.
        </p>
      </header>

      <div className="space-y-3">
        {settings.map((setting) => (
          <section
            key={setting.name}
            className="rounded-lg border border-edge bg-panel p-4 md:p-5"
          >
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-sm font-semibold text-zinc-200">
                {setting.name}
              </h2>
              <span
                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${toneStyles[setting.tone]}`}
              >
                {setting.state}
              </span>
            </div>
            <p className="mt-2 text-sm text-zinc-400">{setting.detail}</p>
          </section>
        ))}
      </div>

      <section className="rounded-lg border border-red-500/30 bg-panel p-4 md:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-red-400">
          Hard Rules (v0.1)
        </h2>
        <ul className="mt-2 space-y-1.5 text-sm text-zinc-400">
          <li>· No GitHub write actions of any kind.</li>
          <li>· No auto-deploy.</li>
          <li>· No real tokens stored anywhere.</li>
          <li>· No external API dependencies.</li>
          <li>· Everything mocked is labeled as mocked. No fake claims.</li>
        </ul>
      </section>
    </div>
  );
}
