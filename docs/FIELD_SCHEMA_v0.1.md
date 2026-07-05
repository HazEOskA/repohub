# RepoHub — Field Schema v0.1

Canonical definition of every field on a `Repository` record. Source of
truth in code: `lib/types.ts`.

## Repository

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | `string` | yes | Stable slug, used in URLs (`/repositories/[id]`). Lowercase, hyphenated. |
| `name` | `string` | yes | Human-readable repository/project name. |
| `description` | `string` | yes | One or two sentences: what this repo is. |
| `category` | `Category` | yes | One of: `product`, `client-demo`, `internal-tool`, `skill-docs`, `experimental`, `archived`. |
| `status` | `RepoStatus` | yes | Traffic light: `green` (verified/working), `orange` (needs work/partial), `red` (blocked/broken), `black` (archived/frozen/dead). |
| `proofStatus` | `ProofStatus` | yes | `verified` (full proof), `partial` (some evidence), `missing` (no usable evidence). |
| `priority` | `Priority` | yes | `critical`, `high`, `medium`, `low`. Drives next-action ordering. |
| `localPath` | `string` | no | Filesystem path of the local working copy. |
| `githubUrl` | `string` | no | GitHub URL. Read-only reference — v0.1 never contacts GitHub. |
| `branch` | `string` | no | Active development branch. |
| `latestCommit` | `string` | no | Latest known commit hash (short form acceptable). |
| `deployUrl` | `string` | no | Deploy/preview URL if one exists. Recorded after a human deploys. |
| `lastValidationCommand` | `string` | no | Last command run to validate the repo (e.g. `npm run build`). |
| `lastValidationResult` | `ValidationResult` | yes | `pass`, `fail`, or `not-run`. |
| `lastValidatedAt` | `string` (ISO date) | no | When the last validation was recorded. |
| `blocker` | `string` | no | Current blocker/risk. Absent or empty means not blocked. |
| `nextAction` | `string` | no | The single next concrete action. Absence costs an evidence point. |
| `decisionLog` | `DecisionEntry[]` | yes | Recorded decisions (may be empty, which costs an evidence point). |
| `updatedAt` | `string` (ISO date) | yes | Last update to this record. |
| `isMock` | `boolean` | yes | `true` for every v0.1 record. Surfaced in the UI. No fake claims. |

## DecisionEntry

| Field | Type | Required | Description |
|---|---|---|---|
| `date` | `string` (ISO date) | yes | When the decision was made. |
| `decision` | `string` | yes | What was decided. |
| `reason` | `string` | no | Why it was decided. |

## Derived values (never stored)

| Value | Source | Description |
|---|---|---|
| Evidence score | `calculateEvidenceScore(repo)` | 0–9 points, one per proof check. See `docs/VALIDATION_FLOW_v0.1.md`. |
| Blocked | `getBlockedRepos` | `blocker` present OR `status === "red"`. |
| Deploy-ready | `getDeployReadyRepos` | Has `deployUrl`, not red, not black, no blocker. |
| Top next actions | `getTopNextActions` | Non-archived repos with a `nextAction`, ordered by priority then status urgency. |

## Field rules

- Never store tokens, secrets, or credentials in any field.
- `deployUrl` is evidence, not a trigger — RepoHub never deploys.
- If a field is unknown, leave it out. An honest gap scores lower than a
  fabricated value — that is the point of the system.
