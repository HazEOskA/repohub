# RepoHub — Validation Flow v0.1

How a repository earns **GREEN / Proof Verified** status. The rule of the
system: **no proof = not done**.

## The path to verified

A repo moves toward verified by satisfying these checks, in roughly this
order:

1. **Repo exists** — it has a record with `id`, `name`, `description`,
   `category`, and ideally a `localPath`.
2. **GitHub URL present** — the repo is pushed and referenced (read-only).
3. **Branch present** — the active branch is recorded.
4. **Commit hash present** — the latest known commit is recorded, so
   claims can be tied to an exact state of the code.
5. **Validation command recorded** — the command that proves the repo
   works (`npm run build`, `npm test`, etc.) is written down.
6. **Validation result is pass** — the command was actually run and
   passed. `not-run` and `fail` do not count.
7. **Deploy URL present, if applicable** — if the project is deployable,
   the preview/production URL is recorded after a human deploys it.
8. **Blocker empty** — nothing known is blocking the repo.
9. **Next action present** — even verified repos need a next concrete
   action; a repo with no "next" is drifting, not done.

## Evidence score

`calculateEvidenceScore` (in `lib/helpers.ts`) awards **one point per
check**, nine points total:

| # | Check | Points |
|---|---|---|
| 1 | GitHub URL present | 1 |
| 2 | Latest commit hash present | 1 |
| 3 | Active branch present | 1 |
| 4 | Deploy URL present | 1 |
| 5 | Validation command recorded | 1 |
| 6 | Last validation result is pass | 1 |
| 7 | No blocker present | 1 |
| 8 | Next concrete action present | 1 |
| 9 | Decision log has at least one entry | 1 |

The score is displayed on the repo detail page as `score/9` with a
percentage bar and a per-check breakdown.

## Interpreting scores

- **8–9 (green zone)** — candidate for `proofStatus: "verified"` and
  `status: "green"`. Missing at most one non-critical item.
- **5–7 (amber zone)** — `partial` proof. Real work exists but the
  evidence chain has holes.
- **0–4 (red zone)** — `missing` proof. Treat every claim about this
  repo as unverified.

`proofStatus` and `status` are set by a human in v0.1; the score is the
guide, not the enforcer. Status downgrades (a new blocker, a failing
validation) should be applied immediately; upgrades only with evidence.

## v0.1 honesty caveat

All validation results in v0.1 mock data are **illustrative**. The UI
labels them as mocked. The flow above is the process the tool is built to
enforce once real data enters in v0.2+.
