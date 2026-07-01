# RepoHub — Architecture Lock v0.1

Status: **LOCKED** for v0.1. Changes to this document require a new version
(v0.2) and an entry in `docs/DECISIONS.md`.

## Purpose

RepoHub is an **evidence-based project & repository command center**. It
answers, in under 10 seconds:

- What repositories/projects exist?
- Which are verified, which are blocked, which are missing proof?
- Which have deploy previews?
- What is the next concrete action for each repository?

It is a control desk, not a pretty repo list. The core value is the
**evidence layer**: every claim about a repository (works, deployed,
validated) must be backed by recorded proof fields.

## Scope (v0.1)

- Local-first Next.js app running on mock data (`lib/mock-data.ts`).
- Six pages: Control Desk (`/`), Repositories (`/repositories`),
  Repo Detail (`/repositories/[id]`), Import Center (`/import`),
  Categories (`/categories`), Settings/Safety (`/settings`).
- Evidence scoring (`calculateEvidenceScore`) over nine proof checks.
- Manual repo entry drafts stored in browser localStorage only.
- Playwright smoke tests for all pages.

## Non-Goals (v0.1)

- No real GitHub integration (read or write). The GitHub import UI is an
  inert mock, labeled as such.
- No authentication, no OAuth, no tokens.
- No database. No server-side persistence.
- No auto-deploy or deployment triggering of any kind.
- No editing of the core dataset through the UI (edit `lib/mock-data.ts`).
- No multi-user features.

## Architecture

- **Framework:** Next.js (App Router) + TypeScript + Tailwind CSS v4.
- **Data layer:** `lib/types.ts` (domain types), `lib/mock-data.ts`
  (the dataset, explicitly `isMock: true`), `lib/helpers.ts` (pure
  functions: counts, filters, evidence scoring).
- **UI layer:** componentized under `components/` — AppShell, Sidebar,
  badges (Status/Proof/Priority), RepoCard, RepoTable, ControlMetricCard,
  NextActionsPanel, BlockersPanel, EvidencePanel, DecisionLog,
  ImportManifestExample, ManualImportForm, RepositoryBrowser, EmptyState.
- **Rendering:** everything is statically prerendered. The only client
  components are the ones that need interactivity (Sidebar mobile menu,
  RepositoryBrowser filters, ManualImportForm).
- **State:** no global state library. Filters are local component state;
  import drafts live in localStorage under `repohub.manualImports.v0_1`.

## Safety Rules (hard, non-negotiable)

1. **No GitHub write actions.** Ever, in any v0.x release.
2. **No auto-deploy.** Deploy URLs are evidence recorded after a human
   deploys, never triggers.
3. **No token storage.** Not in code, not in localStorage, not in the
   manifest format.
4. **No external API dependencies** in v0.1.
5. **No fake claims.** Mocked data is labeled mocked, in the data
   (`isMock: true`), in the UI (banner + panel notices), and in docs.
6. **Agent actions are recommendation-only.** Future write capability,
   if ever added, requires explicit human approval per action.

## Future (not implemented — planning only)

### v0.2 (planned)
- Read-only GitHub sync: pull repo name, default branch, latest commit
  hash. Fills evidence fields only; never overwrites decisions.
- Working local manifest loader (`repohub.manifest.json`) with schema
  validation.
- Promote manual-import drafts into the working dataset.

### v0.3 (planned)
- Validation-run recorder: paste command + output, store as evidence
  with timestamp.
- Evidence history (score over time).
- Optional read-only deploy status from Vercel API.

Nothing in v0.2/v0.3 relaxes the safety rules above.
