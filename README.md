# RepoHub

**Evidence-Based Project & Repository Command Center** — v0.1 (local-first MVP)

## What it is

RepoHub is a control desk for your repositories and projects. It is not a
repo list — it is an operational board that answers, in under 10 seconds:

- What repositories/projects exist?
- Which ones are **verified** and which are **missing proof**?
- Which ones are **blocked**, and by what?
- Which ones have **deploy previews**?
- What is the **next concrete action** for each repository?

## Why it exists

Project dashboards routinely lie: "done" without a passing build,
"deployed" without a URL, "fine" with an unrecorded blocker. RepoHub is
built around an **evidence layer** — every repository carries proof
fields (branch, commit hash, validation command + result, deploy URL,
blocker, next action, decision log) and earns an **evidence score (0–9)**
computed from them. The operating rule: **no proof = not done**.

## Features (v0.1)

- **Control Desk (`/`)** — totals, proof counts, blocked / deploy-ready /
  critical metrics, today's top 3 next actions, and a traffic-light
  summary (RED blocked · ORANGE partial · GREEN verified · BLACK archived).
- **Repositories (`/repositories`)** — search by name/description; filter
  by status, proof, category, priority; responsive card/table list.
- **Repo Detail (`/repositories/[id]`)** — identity, evidence score with
  per-check breakdown, validation record, blocker/risk, next concrete
  action, decision log.
- **Import Center (`/import`)** — manual entry form (localStorage drafts),
  mocked GitHub import (clearly labeled **MOCK / READ-ONLY FUTURE**), and
  the documented local manifest format with a sample.
- **Categories (`/categories`)** — product, client-demo, internal-tool,
  skill-docs, experimental, archived — with counts and members.
- **Settings / Safety (`/settings`)** — the safety posture: GitHub sync
  planned read-only, auto-deploy disabled, agent actions
  recommendation-only, no token storage, human approval required for any
  future write.

## What is mocked (honesty section)

**Everything data-related.** All repository records live in
`lib/mock-data.ts` with `isMock: true`; commit hashes, deploy URLs, and
validation results are illustrative. The UI shows a permanent
"MOCK DATA MODE" banner. There is no GitHub connection, no OAuth, no
tokens, and no external API calls in v0.1.

## Local setup

```bash
npm install
npm run dev      # http://localhost:3000
```

## Validation commands

```bash
npm run typecheck   # TypeScript, no emit
npm run lint        # ESLint (next/core-web-vitals + next/typescript)
npm run build       # production build, prerenders all pages
npm run test:e2e    # Playwright smoke tests (5 pages) — requires a build first
```

Playwright note: if a matching browser isn't downloaded, point the config
at an existing Chromium binary:
`PLAYWRIGHT_CHROMIUM_PATH=/path/to/chrome npm run test:e2e`.

## Deployment notes

RepoHub deploys to Vercel as a standard Next.js app with **no environment
variables** (there are no secrets to configure — keep it that way). Full
walkthrough: [`docs/DEPLOYMENT_FLOW_v0.1.md`](docs/DEPLOYMENT_FLOW_v0.1.md).
Rollback levers: [`docs/ROLLBACK_PLAN_v0.1.md`](docs/ROLLBACK_PLAN_v0.1.md).

## Safety rules (hard)

1. No GitHub write actions — ever, in any v0.x release.
2. No auto-deploy. Deploy URLs are recorded evidence, not triggers.
3. No tokens or secrets stored anywhere in the app.
4. No external API dependencies in v0.1.
5. Everything mocked is labeled mocked. No fake claims.
6. Agent actions are recommendation-only; future writes require human
   approval per action.

## Documentation

| Doc | Contents |
|---|---|
| [`docs/ARCHITECTURE_LOCK_v0.1.md`](docs/ARCHITECTURE_LOCK_v0.1.md) | Purpose, scope, non-goals, architecture, safety rules, v0.2/v0.3 plans |
| [`docs/FIELD_SCHEMA_v0.1.md`](docs/FIELD_SCHEMA_v0.1.md) | Every repository field, documented |
| [`docs/VALIDATION_FLOW_v0.1.md`](docs/VALIDATION_FLOW_v0.1.md) | How a repo becomes verified; the 9-point evidence score |
| [`docs/DEPLOYMENT_FLOW_v0.1.md`](docs/DEPLOYMENT_FLOW_v0.1.md) | Deploying RepoHub itself to Vercel |
| [`docs/ROLLBACK_PLAN_v0.1.md`](docs/ROLLBACK_PLAN_v0.1.md) | git revert, Vercel rollback, data restore, integration kill-switch |
| [`docs/DECISIONS.md`](docs/DECISIONS.md) | Append-only decision log |

## Roadmap

- **v0.2** — read-only GitHub sync (behind an off-switch, default off);
  working `repohub.manifest.json` loader; promote import drafts into the
  dataset.
- **v0.3** — validation-run recorder (command + output as timestamped
  evidence); evidence history over time; optional read-only Vercel deploy
  status.
- **Always** — the safety rules above do not relax.
