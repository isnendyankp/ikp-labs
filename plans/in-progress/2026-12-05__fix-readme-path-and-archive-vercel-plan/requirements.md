# Requirements: Fix Stale README Deploy Path and Archive the Vercel Frontend Deploy Plan

## Scope

### Issue 1 — README deployment path fix

- Edit `README.md` line 197: `cd frontend` → `cd apps/kameravue-fe`, inside
  the `### Deployment Commands` section's "For Linux VPS" code block.
- Re-confirm (already done at plan-creation time, re-confirmed again before
  the PR 1 edit) that no other path, command, or port in the
  `### Deployment Commands`, `### Live URLs`, or `### Infrastructure
Overview` sections is stale.
- No other file is touched by Issue 1.

### Issue 2 — Vercel frontend deploy plan checklist correction and archival

**PR 2 (checklist correction) scope:**

- In `plans/in-progress/2026-11-21__vercel-frontend-deploy/checklist.md`,
  check off `[ ]` → `[x]` every item that is independently re-verified true
  at PR-2 time (see `technical-design.md`'s evidence table for the exact
  verification method per item — live HTTP checks, a live CORS preflight,
  SSH to the Droplet, and `gh pr view`/`gh pr diff` against the real merged
  PR).
- Where a checklist item's own text contains a placeholder that was meant
  to be filled in during execution (e.g. `<VERCEL_URL_FROM_PHASE_2>`,
  `<DROPLET_SSH_HOST>`, `<PM2_PROCESS_NAME>`), add a short inline
  verification note directly under that item recording the real confirmed
  value and the verification method — following the exact style already
  used in that checklist's own Phase 1a/1b sections (e.g. "the lockfile
  actually keys workspace-specific resolutions under ...").
- Do not edit `README.md`, `requirements.md`, or `technical-design.md`
  inside `vercel-frontend-deploy/` — Issue 2's correction is scoped to
  `checklist.md` only. The pre-existing port 8081-vs-8080 inaccuracy in
  that plan's own `technical-design.md` is explicitly left uncorrected
  (see Non-Scope).
- No `git mv` and no edits to `plans/README.md` happen in this PR.

**PR 3 (archival) scope:**

- `git mv plans/in-progress/2026-11-21__vercel-frontend-deploy/ plans/done/`.
- Update the moved plan's own `README.md` status line to
  `✅ COMPLETED — Created 2026-11-21, Completed 2026-12-05`, with a result
  summary citing the PRs that closed it out (#353–#359 plus this plan's PR
  2 and PR 3).
- Update `plans/README.md`:
  - Add `2026-11-21__vercel-frontend-deploy/` to the "Done (Archived)" tree
    listing, in chronological position (before the `2026-12-05__fix-stale-deployment-docs/`
    entry already there, since `vercel-frontend-deploy` is dated earlier).
  - Add one bullet to the `**Completed Projects**` list: "Vercel Frontend
    Deployment (Nov 26, 2026)" (dated to its last substantive merge, PR
    #359 — matching how adjacent bullets in that list are dated to their
    completion, not their creation).
  - Increment `**Completed Projects**: 26` to `27`. No other number in
    that file is touched.
  - Add a `> Note:` line under the "In Progress" section matching the
    existing pattern: `> Note: 2026-11-21__vercel-frontend-deploy/ moved
to done/ on 2026-12-05.`
- No edit to `plans/in-progress/README.md`'s "Currently In Progress" list —
  that file already reads "_No plans are currently in progress._" and was
  never updated to list `vercel-frontend-deploy` in the first place
  (pre-existing drift, part of the same deferred backfill noted in
  Non-Scope); removing a listing that was never added is a no-op.

### This plan's own lifecycle (standard, every plan does this)

- Plan setup PR creates this plan's 4 documents in
  `plans/in-progress/2026-12-05__fix-readme-path-and-archive-vercel-plan/`.
- Final archival PR moves this plan to `plans/done/`, updates this plan's
  own `README.md` status, and updates `plans/README.md`'s index for this
  plan's own entry (a second, separate +1 to `**Completed Projects**` and
  a second new "Done (Archived)" tree entry, for this plan itself — on top
  of, not instead of, the Issue-2 archival's own index edit in PR 3).

## Non-Scope

- **The 43-entry `plans/README.md` backfill.** `plans/README.md`'s "Done
  (Archived)" tree and `**Completed Projects**` count are missing many more
  entries than this plan's two additions (Issue 2's `vercel-frontend-deploy`
  entry and this plan's own entry), and the count undercounts the real
  `plans/done/` folder total (59 folders on disk at plan-creation time,
  before this plan's own two archival actions). This is the same
  large, recurring problem already flagged and explicitly deferred in
  `tooling-nx`, `fix-claude-agents-catalog-doc`, and
  `fix-plans-readme-stale-index`. The user explicitly confirmed, when asked
  directly during this plan's grill-me phase, that this backfill should be
  its own separate, larger future plan. **This is a recorded decision, not
  a silently-dropped thread** — a future plan should scope and execute the
  full backfill; this plan touches only the two entries its own two
  archival actions naturally produce.
- **The pre-existing port 8081-vs-8080 inaccuracy** in
  `plans/in-progress/2026-11-21__vercel-frontend-deploy/technical-design.md`
  (that document assumed `NEXT_PUBLIC_API_URL` would point at port 8081;
  the live, baked-in value is port 8080). Issue 2's job is checklist
  checkboxes and archival mechanics, not a retroactive rewrite of that
  plan's own technical narrative. Once archived, that document becomes a
  historical record — left as-is, same as the plan's own Phase 1a/1b
  checklist items already leave their original (slightly wrong) planned
  values visible alongside a correction note, rather than rewriting history.
- **Decommissioning the leftover `kameravue-fe` PM2 process on the
  Droplet.** Confirmed live (via SSH) to still be running from
  `/home/nendy/app-new/apps/kameravue-fe`, a leftover from before the
  Vercel migration. It is not part of the current production path (Vercel
  now serves the frontend) and is not referenced by anything either Issue
  1 or Issue 2 asks to fix. Stopping or removing it is new infrastructure
  work, not a doc/checklist correction, and is explicitly out of scope for
  this plan.
- **Any further edit to `README.md` beyond line 197.** Re-verified at
  plan-creation time that no other line in `### Deployment Commands`,
  `### Live URLs`, or `### Infrastructure Overview` is stale.
- **Any infrastructure, DNS, CORS, or dependency change.** Issue 1 is a
  one-line doc fix; Issue 2 is paperwork for already-completed
  infrastructure work. This plan makes zero production changes.

## Resolved Grill-Me Decisions

1. **PR split granularity**: 3 implementation PRs, not 2 and not bundled
   into 1. PR 1 = Issue 1 (README fix). PR 2 = Issue 2a (checklist-only
   correction, no file moves). PR 3 = Issue 2b (archival move + index
   update). Explicitly resolved via grill-me per the user's stated
   preference for more, smaller, independently-revertible PRs ("jika
   terjadi rollback atau reverse jadi lebih gampang"). This reverses the
   "bundle when low-risk" choice made in the immediately-preceding
   `fix-stale-deployment-docs` plan — that precedent does not apply here
   because the user explicitly asked for the opposite default this time.
2. **Why PR 2 and PR 3 are split rather than combined**: they are
   logically independent actions on independent risk surfaces — PR 2 edits
   the _content accuracy_ of one file (`checklist.md`, which checkboxes
   are true); PR 3 performs a _directory move_ plus edits to a _shared
   index file_ (`plans/README.md`) that other plans' archival PRs also
   touch. A revert of the directory move (e.g., if the archival timing
   turns out to be wrong) should not have to also revert the checklist
   fact-corrections, and vice versa.
3. **The 43-entry `plans/README.md` backfill is deferred**, not folded in.
   Confirmed directly with the user. Recorded here and in `README.md` so
   it is a decision, not a dropped thread.
4. **The vercel-frontend-deploy plan's own `technical-design.md` port
   inaccuracy (8081 vs. the live 8080) is left uncorrected.** Issue 2's
   scope is checklist checkboxes and archival mechanics only.

## User Stories

### Story 1: Developer following the README's Linux VPS setup instructions

As a developer setting up this project on a fresh Linux VPS
I want the `### Deployment Commands` section's `cd` command to point at the
real post-Nx-migration frontend path
So that copy-pasting the documented command does not fail with
"no such file or directory"

**Acceptance Criteria:**

```gherkin
Scenario: Developer copies the documented Linux VPS setup command
  Given README.md's "### Deployment Commands" section
  When a developer runs `cd apps/kameravue-fe` as documented
  Then the directory exists and contains the setup:linux npm script
```

### Story 2: Maintainer scanning `plans/in-progress/` for open work

As a maintainer checking what plans are actively in progress
I want `plans/in-progress/` to only contain plans with genuinely
unfinished work
So that I do not waste time re-investigating a plan that is actually
already done

**Acceptance Criteria:**

```gherkin
Scenario: Maintainer checks plans/in-progress/ after this plan's PR 3 merges
  Given the vercel-frontend-deploy plan's real-world work is fully verified complete
  When PR 3 merges
  Then plans/in-progress/ no longer contains 2026-11-21__vercel-frontend-deploy/
  And plans/done/2026-11-21__vercel-frontend-deploy/ exists with its README.md marked COMPLETED
```

### Story 3: Future reader of the archived vercel-frontend-deploy checklist

As a future contributor reading the archived vercel-frontend-deploy plan
I want its checklist to accurately show which items were completed and how
they were verified
So that the archived plan is a trustworthy record, not a paper trail with
unchecked boxes next to work that actually happened

**Acceptance Criteria:**

```gherkin
Scenario: Future reader opens the archived checklist.md
  Given every Phase 2 and Phase 3b item that is genuinely true has been checked off with a verification note
  When the future reader reads the archived checklist.md top to bottom
  Then every [x] item's adjacent note explains how it was independently verified
  And no item is marked [x] without a verification note or pre-existing evidence
```

## Success Criteria

- `grep -n "cd frontend" README.md` returns zero matches after PR 1 merges.
- `grep -n "cd apps/kameravue-fe" README.md` matches the line inside
  `### Deployment Commands` after PR 1 merges.
- After PR 2 merges, `grep -c "^\- \[ \]" plans/in-progress/2026-11-21__vercel-frontend-deploy/checklist.md`
  returns a strictly lower count than before PR 2 (confirming genuine
  checkbox progress), and every newly-checked item has an adjacent
  verification note.
- After PR 3 merges: `plans/in-progress/2026-11-21__vercel-frontend-deploy/`
  no longer exists; `plans/done/2026-11-21__vercel-frontend-deploy/` exists
  with all 4 documents; its `README.md` status line says `✅ COMPLETED`;
  `plans/README.md`'s "Done (Archived)" tree lists it; `plans/README.md`'s
  `**Completed Projects**` count is 27.
- After this plan's own archival PR merges:
  `plans/in-progress/2026-12-05__fix-readme-path-and-archive-vercel-plan/`
  no longer exists; `plans/done/2026-12-05__fix-readme-path-and-archive-vercel-plan/`
  exists with all 4 documents; `plans/README.md`'s `**Completed Projects**`
  count is 28.
- All PRs pass `kameravue-ci.yml` before merge (lint/markdown checks for
  doc-only PRs).
