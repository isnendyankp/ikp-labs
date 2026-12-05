# Fix Stale README Deploy Path and Archive the Vercel Frontend Deploy Plan

## Status

✅ **COMPLETED** — Created 2026-12-05, Completed 2026-12-05

**Result**: All 5 PRs merged — Setup (PR 363), PR 1 (PR 364, README fix),
PR 2 (PR 365, checklist correction), PR 3 (PR 366, archival of the Vercel
plan), and this plan's own archival PR. `README.md`'s `cd frontend` path is
fixed; `plans/done/2026-11-21__vercel-frontend-deploy/` is fully archived
with its checklist genuinely reflecting completed work; `plans/README.md`'s
index and Completed Projects count (now 28) are both updated.

## Overview

This plan fixes two confirmed, independently-scoped issues found during a
routine pass over the repo's deployment docs and open plans. Neither issue
touches the other's files, so this plan treats them as two separate PR
tracks rather than one bundled change — per the user's explicit preference
this time ("jika terjadi rollback atau reverse jadi lebih gampang" — more,
smaller PRs make a rollback or revert easier). This deliberately reverses
the "bundle when low-risk" precedent used in the immediately-preceding
`plans/done/2026-12-05__fix-stale-deployment-docs/` plan.

### Issue 1 — Stale `cd frontend` path in root `README.md`

`README.md`'s `### Deployment Commands` section (line 197, re-verified at
plan-creation time — it has shifted from an earlier `194-205` estimate
because `plans/done/2026-12-05__fix-stale-deployment-docs/` already touched
the `### Live URLs`/`### Infrastructure Overview` sections directly above
it) still reads:

```bash
cd frontend
npm run setup:linux  # Install native Linux binaries
npm run build
```

This predates the Nx monorepo migration (`plans/done/2026-03-25__nx-migration/`).
The real path is `apps/kameravue-fe` — confirmed via `ls apps/` and via
`setup:linux` actually existing at `apps/kameravue-fe/package.json:20`.
Re-verified at plan-creation time: this is the **only** stale reference in
that section or its `### Live URLs`/`### Infrastructure Overview` siblings —
the `pm2 restart [name]` / `pm2 logs [name]` examples two lines below use a
generic placeholder, not a stale literal process name, so they are not
stale and are left untouched.

### Issue 2 — The `vercel-frontend-deploy` plan is done but not closed out

`plans/in-progress/2026-11-21__vercel-frontend-deploy/` tracks work that is
now fully, independently verified complete, but its own `checklist.md`
still shows most of Phase 2 and Phase 3b as unchecked `[ ]` because the
checkbox-updating step was never circled back to after the real,
interactive (non-git) work happened. Re-verified live at plan-creation time
(see `technical-design.md` for the full evidence table — every item below
was independently re-confirmed with a tool, not assumed from the original
brief):

- `https://kameravue.vercel.app/login` → HTTP 200, title "Kameravue - Your
  Perfect Moments, Beautifully Shared".
- The deployed frontend's JS bundle bakes in
  `NEXT_PUBLIC_API_URL=http://170.64.130.3:8080` — confirming the Vercel
  environment variable was set to the Droplet's bare IP, **on port 8080**
  (the vercel-frontend-deploy plan's own `technical-design.md` assumed port
  8081 — a pre-existing inaccuracy in that document which this plan does
  not correct, since Issue 2's job is checklist checkboxes and archival
  mechanics, not rewriting that plan's prose).
- A live `OPTIONS` CORS preflight against `http://170.64.130.3:8080/api/auth`
  with `Origin: https://kameravue.vercel.app` returns HTTP 200 with
  `Access-Control-Allow-Origin: https://kameravue.vercel.app` — confirming
  PR #359's CORS change is live in production.
- SSH to the Droplet (`nendy@170.64.130.3`) confirms `pm2 list` shows
  `kameravue-be` (online) and `kameravue-fe` (online) processes, and the
  deployed repo at `/home/nendy/app-new` is on `main` at commit `27e9903` —
  **exactly** PR #359's merge commit — confirming the manual Maven
  rebuild + `pm2 restart` for the CORS fix genuinely happened.
- One observation, noted but out of scope for action: the Droplet still
  runs a `kameravue-fe` PM2 process (`npm start` from
  `/home/nendy/app-new/apps/kameravue-fe`) left over from before the Vercel
  migration. It is not part of the current production frontend path
  (Vercel now serves that) and this plan does not touch or decommission it.

This plan's job for Issue 2 is paperwork, not infrastructure: check off the
checklist items now proven true, then run the plan's own archival steps
(`git mv` to `done/`, update its `README.md` status, update
`plans/README.md`'s index for this one entry only).

## Explicitly Out of Scope

`plans/README.md`'s "Done (Archived)" index is missing many more entries
than just this plan's one addition, and its `**Completed Projects**` count
undercounts the real `plans/done/` folder total. This is the same
large, recurring, deliberately-deferred backfill problem already flagged
and left out-of-scope in multiple prior plans this session (`tooling-nx`,
`fix-claude-agents-catalog-doc`, `fix-plans-readme-stale-index`). This plan
does **not** attempt that backfill — it only adds the one line this plan's
own Issue-2 archival naturally touches (the `vercel-frontend-deploy` entry,
incrementing the count by exactly 1), consistent with how every other
archival this session has handled this same pre-existing gap. See
`requirements.md`'s Non-Scope section for the full recorded decision.

## PR Plan (resolved via grill-me — Option B, 3 implementation PRs)

| PR                     | Branch                                                 | Content                                                                                           |
| ---------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| Setup (not counted)    | `docs/plan-fix-readme-path-and-archive-vercel-plan`    | This plan's 4 documents                                                                           |
| 1                      | `docs/fix-readme-cd-frontend-path`                     | Issue 1: fix `README.md` line 197                                                                 |
| 2                      | `docs/mark-vercel-plan-checklist-complete`             | Issue 2a: check off genuinely-true items in `vercel-frontend-deploy/checklist.md` — no file moves |
| 3                      | `docs/archive-vercel-frontend-deploy-plan`             | Issue 2b: `git mv` the plan to `done/`, update its `README.md`, update `plans/README.md`'s index  |
| Archival (not counted) | `docs/archive-fix-readme-path-and-archive-vercel-plan` | Archive this plan itself to `done/`                                                               |

PR 2 and PR 3 are deliberately split (not combined, even though both are
Issue 2 work) because they are logically independent actions — one is a
pure fact-correction to document content, the other is a directory move
plus a shared-index edit. Splitting them means a revert of one never has
to touch the other.

## Documents

- [`requirements.md`](./requirements.md) — Scope, non-scope, resolved
  grill-me decisions, user stories, success criteria
- [`technical-design.md`](./technical-design.md) — Full verification
  evidence table, architecture diagram, exact files/lines touched per PR
- [`checklist.md`](./checklist.md) — Atomic tasks per PR, including the
  exact checklist-correction edits for Issue 2a
