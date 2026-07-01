# RepoHub — Decisions

Append-only log of significant decisions. Newest at the bottom.

## 2026-07-01 — v0.1 is local-first

**Decision:** v0.1 runs entirely locally with no backend, no database,
and no external APIs. All repository data comes from `lib/mock-data.ts`.

**Reason:** Prove the evidence model and the operator UX before spending
any effort on integration plumbing. A local file is also the most honest
possible data source — nothing can silently change it.

## 2026-07-01 — GitHub sync is not implemented yet

**Decision:** The GitHub import UI ships as an inert mock, labeled
"MOCK / READ-ONLY FUTURE". No OAuth, no API calls.

**Reason:** Shipping a half-real integration invites fake confidence.
When sync arrives (v0.2), it will be read-only and behind an off-switch.

## 2026-07-01 — No write actions

**Decision:** RepoHub performs no write actions against GitHub, no
deployments, and stores no tokens — in v0.1 and as a standing rule for
all v0.x releases. Agent usage of RepoHub data is recommendation-only.

**Reason:** A command center that can act on repositories is a different,
more dangerous product. Observation and recommendation first; any future
write capability requires per-action human approval.

## 2026-07-01 — Evidence layer is core

**Decision:** Every repository record carries proof fields (commit hash,
branch, validation command + result, deploy URL, blocker, next action,
decision log), and the evidence score (0–9) is computed from them.

**Reason:** The product's reason to exist is answering "is this actually
true?" about project status. Without the evidence layer it is just
another dashboard.

## 2026-07-01 — Proof is more important than dashboard aesthetics

**Decision:** When design polish and evidence clarity conflict, evidence
clarity wins. Mock data is labeled mocked in the UI, even though the
banner costs visual cleanliness.

**Reason:** No fake claims. An operator who is misled once stops
trusting the whole board.
