# RepoHub — Deployment Flow v0.1

How to deploy RepoHub itself to Vercel. RepoHub never deploys anything —
including itself. A human runs this flow.

## Prerequisites

- The repo builds clean locally: `npm run typecheck && npm run lint && npm run build`.
- Playwright smoke tests pass: `npm run test:e2e` (after `npm run build`).
- No secrets in the codebase (there should be none — v0.1 uses no tokens).

## Option A — Vercel Git integration (recommended)

1. Push the branch to GitHub.
2. In the Vercel dashboard: **Add New → Project → Import** the
   `repohub` repository.
3. Framework preset: **Next.js** (auto-detected). Build command
   `npm run build`, output handled by the preset. No environment
   variables are needed — do not add any tokens.
4. Deploy. Vercel builds every push: production deploys from the default
   branch, preview deploys from other branches.

## Option B — Vercel CLI

```bash
npm i -g vercel
vercel          # first run links the project, creates a preview deploy
vercel --prod   # promote to production when the preview checks out
```

## After deploying

1. Open the deployment URL and verify all six pages load
   (`/`, `/repositories`, `/repositories/repohub`, `/import`,
   `/categories`, `/settings`).
2. Record the deploy URL as evidence in RepoHub's own record in
   `lib/mock-data.ts` (`deployUrl` on the `repohub` entry) — the tool
   should hold itself to its own standard.
3. Update `lastValidationCommand` / `lastValidationResult` for the
   RepoHub record if a validation was run for the release.

## Rules

- No auto-deploy hooks from RepoHub itself.
- No environment variables containing tokens.
- If the deployment misbehaves, follow `docs/ROLLBACK_PLAN_v0.1.md`.
