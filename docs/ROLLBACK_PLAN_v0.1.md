# RepoHub — Rollback Plan v0.1

What to do when a change makes RepoHub worse. Four levers, from smallest
to largest.

## 1. Revert the code (git)

```bash
# Identify the bad commit
git log --oneline

# Revert it without rewriting history
git revert <bad-commit-hash>
git push
```

Prefer `git revert` over `git reset` on shared branches — it keeps the
history honest, which matches the evidence-first philosophy.

## 2. Redeploy the previous Vercel deployment

1. Open the project in the Vercel dashboard → **Deployments**.
2. Find the last known-good deployment (they are immutable).
3. Use **Promote to Production** (or "Instant Rollback") on that
   deployment.

This restores the live site immediately, independent of git state. Then
fix the code at leisure and redeploy.

## 3. Restore previous mock data

The entire dataset is one file: `lib/mock-data.ts`.

```bash
# See what changed
git log --oneline -- lib/mock-data.ts

# Restore the file from a known-good commit
git checkout <good-commit-hash> -- lib/mock-data.ts
git commit -m "Restore mock data from <good-commit-hash>"
```

Manual-import drafts live only in the browser (localStorage key
`repohub.manualImports.v0_1`); clearing them is a per-browser action via
the "Clear all" button on the Import page or devtools.

## 4. Disable future integrations

v0.1 has no live integrations, so there is nothing to switch off today.
When v0.2+ adds read-only GitHub sync:

- The sync must ship behind a single, obvious off switch (config flag),
  defaulting to **off**.
- Rollback rule: turning the flag off must return the app to pure
  local-first behavior with no residual API calls.
- If a sync ever misbehaves, disable the flag first, investigate second.

## Rollback checklist

- [ ] Live site restored (lever 2) or bad commit reverted (lever 1)?
- [ ] `npm run build` green on the restored state?
- [ ] Smoke tests pass (`npm run test:e2e`)?
- [ ] Incident recorded in the RepoHub decision log / `docs/DECISIONS.md`?
