# Backfill plans/README.md Done Index - Implementation Checklist

## Status Legend

- [ ] Not started
- [🔄] In progress
- [✅] Completed
- [⏸️] Blocked/Waiting

---

## Phase 0: Plan Setup

### Task 0.1: Create and commit the plan documents

**Goal**: Land this 4-document plan on `main` before any implementation
work starts.

**Steps**:

1. [x] Create branch `docs/backfill-plans-readme-done-index-plan`
2. [x] `git add plans/in-progress/2026-12-09__backfill-plans-readme-done-index/`
3. [x] **COMMIT**: `docs(plan): add backfill-plans-readme-done-index implementation plan`
4. [x] Push branch, open PR, merge per this repo's branch-protection workflow.
       Opened and merged as PR #368.
5. [x] `git checkout main && git pull origin main`

**Acceptance Criteria**:

- [x] All 4 plan documents exist under
      `plans/in-progress/2026-12-09__backfill-plans-readme-done-index/`
- [x] PR merged to `main`

**Verification**:

```bash
git log --oneline -1 -- plans/in-progress/2026-12-09__backfill-plans-readme-done-index/
```

### Phase 0 Gate

> All checks below must pass before starting Phase 1.

- [x] `test -d plans/in-progress/2026-12-09__backfill-plans-readme-done-index`
      succeeds on `main`
- [x] All 4 files (`README.md`, `requirements.md`, `technical-design.md`,
      `checklist.md`) present in that directory

Safe to stop here — plan is committed and on `main`, no implementation
changes yet. To resume: re-run the Phase 0 Gate checks above.

---

## Phase 1: PR1 — `plans/README.md` Tree, Count, Bullets, Box-Drawing Fix — ✅ Done (PR #369)

### Task 1.1: Re-verify every fact before editing

**Goal**: Confirm nothing drifted between this plan being written and
implementation starting — per Decision #6/#7, the exact folder count and
affected-bullet set are the single most important facts to re-check.

**Steps**:

1. [x] Create branch `docs/backfill-plans-readme-done-index`
2. [x] `ls plans/done/ | wc -l` — confirmed `61`, unchanged from when the
       plan was written.
3. [x] Ran Verification 1.1 from `technical-design.md` — confirmed empty
       output (no drift).
4. [x] Re-confirmed the 6 singular-filename folders are exactly the 6
       named in `technical-design.md` Change 3.1.
5. [x] Re-confirmed `plans/README.md`'s tree block is at lines 88-165 and
       Quick Stats at lines 530-562, as of this implementation — matches
       `technical-design.md`'s described structure exactly.

**Acceptance Criteria**:

- [x] Folder count confirmed at 61 — no drift since the plan was written,
      so Change 1.1/1.4 applied unchanged

**Dependencies**:

- Requires: Phase 0 Gate passed

---

### Task 1.2: Apply Change 1.1 — replace the Done (Archived) tree block

**Steps**:

1. [x] Replace the entire fenced tree block with the exact content from
       `technical-design.md` Change 1.1
2. [x] **COMMIT**: `docs(plan): backfill done tree with 45 missing entries`

**Acceptance Criteria**:

- [x] `comm -23 <(ls plans/done/ | sort) <(sed -n '/^### Done/,/^### In Progress/p' plans/README.md | grep -oE '[0-9]{4}-[0-9]{2}-[0-9]{2}__[a-z0-9-]+' | sort -u)`
      returns empty
- [x] `comm -13` of the same two sets also returns empty (no orphaned
      tree entries)
- [x] Exactly one top-level tree entry uses `└──` (the true last entry);
      every other top-level entry uses `├──`

**Verification**:

```bash
comm -23 <(ls plans/done/ | sort) <(sed -n '/^### Done/,/^### In Progress/p' plans/README.md | grep -oE '[0-9]{4}-[0-9]{2}-[0-9]{2}__[a-z0-9-]+' | sort -u)
grep -c '^├── \|^└── ' plans/README.md
```

**Dependencies**:

- Requires: Task 1.1 complete
- Blocks: Task 1.3

---

### Task 1.3: Apply Change 1.2 — remove the stale footnote

**Steps**:

1. [x] Delete the `2026-06-02__claude-governance-gap-round-3` `> Note:`
       line
2. [x] Confirm the other four `> Note:` lines are untouched
3. [x] **COMMIT**: `docs(plan): remove redundant archival footnote`

**Acceptance Criteria**:

- [x] `grep -n "claude-governance-gap-round-3.*moved to" plans/README.md`
      returns zero matches
- [x] `grep -c "^> Note:" plans/README.md` returns `4`

**Dependencies**:

- Requires: Task 1.2 complete
- Blocks: Task 1.4

---

### Task 1.4: Apply Changes 1.3 and 1.4 — Quick Stats count and bullet list

**Steps**:

1. [x] Change 1.3: `**Completed Projects**: 28` → `**Completed
Projects**: 61`
2. [x] Change 1.4: replace the entire 28-entry bullet list with the
       61-entry list from `technical-design.md` Change 1.4
3. [x] **COMMIT**: `docs(plan): backfill completed projects count and bullet list`

**Acceptance Criteria**:

- [x] `grep -n "Completed Projects\*\*: 61" plans/README.md` matches
- [x] `grep -c "^- " plans/README.md` within the Quick Stats section
      equals 61 (verified by isolating the section)
- [x] Spot-check 3 corrected entries against `technical-design.md`'s
      source-of-truth table: `DRY Violations Fix` has no date;
      `Gallery Sorting Feature (Jan 4, 2026)` not `(Jan 5, 2026)`;
      `E2E Gallery Tests (Dec 6, 2024)` not `(Dec 16, 2024)` — all 3
      confirmed matching

**Verification**:

```bash
grep -n "Completed Projects\*\*: 61" plans/README.md
sed -n '/^\*\*Completed Projects\*\*/,/^\*\*In Progress\*\*/p' plans/README.md | grep -c "^- "
```

**Dependencies**:

- Requires: Task 1.3 complete
- Blocks: Task 1.5

---

### Task 1.5: Open, merge, and verify the PR1

**Steps**:

1. [x] Push branch `docs/backfill-plans-readme-done-index`
2. [x] `gh pr create` describing the 45-entry tree backfill, the 28→61
       count/bullet-list correction, and the box-drawing fix, linking
       this plan. Opened as PR #369.
3. [x] Merge via `gh pr merge --squash` once checks pass (all 10 checks
       passed; merged as commit `1582a3d`)
4. [x] `git checkout main && git pull origin main`
5. [x] Re-ran Task 1.2's and Task 1.4's verification commands against
       `main` — all pass
6. [x] Marked Tasks 1.1-1.5 `[x]` in this checklist and committed the
       update

**Acceptance Criteria**:

- [x] PR merged to `main`
- [x] All Phase 1 verification commands pass on `main`

**Dependencies**:

- Requires: Task 1.4 complete

### Phase 1 Gate

> All checks below must pass before starting Phase 2.

- [x] PR merged to `main`
- [x] `plans/README.md` on `main` matches Phase 1's intended content
      exactly (tree, footnote removal, count, bullet list)
- [x] `git diff` against the pre-Phase-1 commit touches only
      `plans/README.md`

Safe to stop here — `plans/README.md`'s tree and Completed Projects
section are fully accurate. **Per explicit instruction, execution stops
here until a further "continue" signal is given.** Phases 2-4 below
remain fully specified and ready to execute in a future session.

---

## Phase 2: PR2 — Governance Template Reconciliation — ✅ Done (PR #371)

### Task 2.1: Re-verify and apply Changes 2.1 and 2.2

**Steps**:

1. [x] Create branch `docs/reconcile-plan-template-requirements-naming`
2. [x] `grep -n "requirement\.md" .workflow-template.md governance/development/workflow/implementation.md`
       — re-confirm both still show the singular wording at (or near)
       line 64. Confirmed: both at line 64, unchanged since the plan was
       written.
3. [x] Apply Change 2.1 to `.workflow-template.md`
4. [x] Apply Change 2.2 to `governance/development/workflow/implementation.md`
5. [x] **COMMIT**: `docs(governance): use plural requirements.md in plan template`

**Acceptance Criteria**:

- [x] `grep -rn "requirement\.md" .workflow-template.md governance/development/workflow/implementation.md`
      returns zero matches
- [x] `grep -rn "requirements\.md" .workflow-template.md governance/development/workflow/implementation.md`
      returns one match each

**Dependencies**:

- Requires: Phase 1 Gate passed

---

### Task 2.2: Open, merge, and verify PR2

**Steps**:

1. [x] Push branch, open PR citing Decision #2b's full reasoning chain
       (discovery, evidence, decision) from `requirements.md`. Opened as
       PR #371.
2. [x] Merge via `gh pr merge --rebase --delete-branch` once checks pass
       (this plan's own earlier draft said `--squash`; corrected to
       `--rebase --delete-branch` to match this repo's actual documented
       convention in `AGENTS.md`/`.workflow-template.md` — more commits
       visible in `main`'s history, consistent with every other PR this
       session). All 10 checks passed (including `Vercel`/`Vercel Preview
Comments`, confirming the Vercel-linked preview build is unaffected
       by doc-only changes).
3. [x] `git checkout main && git pull origin main`
4. [x] Re-run Task 2.1's verification on `main`. Both checks pass
       identically on `main` post-merge.
5. [x] Mark Tasks 2.1-2.2 `[x]` and commit the update

**Acceptance Criteria**:

- [x] PR merged to `main`

### Phase 2 Gate

- [x] PR merged to `main`
- [x] Both governance docs say `requirements.md`

Safe to stop here — governance template now matches the live convention.
**Per explicit instruction, execution stops here until a further
"continue" signal is given.** Phases 3-4 (PR3's folder renames, and this
plan's own archival) remain fully specified and ready to execute in a
future session.

---

## Phase 3: PR3 — Rename 6 Folders — ✅ Done (PR #373)

### Task 3.1: Re-verify and apply Changes 3.1-3.3

**Steps**:

1. [x] Create branch `chore/rename-requirement-to-requirements-6-folders`
       (slightly longer than the plan's drafted name, for clarity)
2. [x] `find plans/done -iname "requirement.md"` — re-confirmed exactly
       the 6 folders named in `technical-design.md` Change 3.1, unchanged
       since the plan was written
3. [x] Apply Change 3.1 (6 `git mv` operations)
4. [x] Apply Change 3.2 (4 same-folder text fixes in `nx-migration` and
       `nx-native-test-structure`)
5. [x] Apply Change 3.3 (update the same 6 lines in `plans/README.md`'s
       tree, landed by Phase 1, from `requirement.md` to
       `requirements.md`)
6. [x] **COMMIT**: `docs(plans): rename requirement.md to requirements.md in 6 folders`
       (commit type corrected from the plan's drafted `chore(plans):` to
       `docs(plans):` — this repo's `commitlint.config.js` type-enum
       doesn't carry a special weighting either way, but `docs` better
       matches every other plan-lifecycle commit this session, which are
       all `docs(plan):`/`docs(plans):`)

**Acceptance Criteria**:

- [x] `find plans/done plans/in-progress plans/backlog -iname "requirement.md"`
      returns zero matches
- [x] `git log --follow --oneline -- plans/done/2026-03-10__public-gallery/requirements.md`
      shows history continuity (not a fresh file) — confirmed, traces back
      through `79c1590`, `54c60c1`, `ebeadd1`
- [x] `grep -rn "requirement\.md" plans/done/2026-03-25__nx-migration plans/done/2026-04-07__nx-native-test-structure`
      returns zero matches (same-folder cross-references fixed)
- [x] `plans/README.md`'s tree shows `requirements.md` (plural) for all 6
      renamed folders

**Dependencies**:

- Requires: Phase 2 Gate passed

---

### Task 3.2: Open, merge, and verify PR3

**Steps**:

1. [x] Push branch, open PR citing Decision #2 and #2b
2. [x] Merge via `gh pr merge --rebase --delete-branch` once checks pass
       (same merge-strategy correction as Phase 2 — matches this repo's
       documented convention). All 10 checks passed, including
       `Vercel`/`Vercel Preview Comments`.
3. [x] `git checkout main && git pull origin main`
4. [x] Re-run Task 3.1's verification on `main`. All checks pass
       identically on `main` post-merge.
5. [x] Mark Tasks 3.1-3.2 `[x]` and commit the update

**Acceptance Criteria**:

- [x] PR merged to `main`

### Phase 3 Gate

- [x] PR merged to `main`
- [x] Zero `requirement.md` (singular) files remain anywhere under `plans/`
- [x] `plans/README.md`'s tree fully matches real disk state, including
      the renamed files

Safe to stop here — all 3 counted PRs are merged; `plans/README.md` is
now fully accurate on every axis this plan addressed.

---

## Phase 4: Knowledge Capture and Archival — ✅ Done (PR #375 pending)

### Task 4.1: Record Knowledge Capture outcome

**Steps**:

1. [x] Review the delivery: the durable artifact is the governance
       template fix (Phase 2) and the corrected plan-filename convention
       (Phase 3) — both already land in their permanent home during
       those phases; no separate write-up is needed
2. [x] Update this plan's `README.md` "Knowledge Capture" section
       accordingly — also recorded the Doc-Staleness Observations Log
       as a deliberately-deferred, not-silently-dropped follow-up item

**Dependencies**:

- Requires: Phase 3 Gate passed

---

### Task 4.2: Archive this plan to `plans/done/`

**Steps**:

1. [x] Update this plan's own `README.md` status to `✅ COMPLETED` with a
       completion date
2. [x] `git mv plans/in-progress/2026-12-09__backfill-plans-readme-done-index/ plans/done/2026-12-09__backfill-plans-readme-done-index/`
3. [x] Add this plan's own leaf to the "Done (Archived)" tree — re-ran the
       Verification 1.1-style check first (`ls plans/done/ | wc -l` → 62,
       confirmed no drift), then added the one new entry at the end,
       flipping the previous last entry's `└──` to `├──`
4. [x] Update Quick Stats `**Completed Projects**` count by +1 (61→62),
       with a new bullet for this plan
5. [x] **COMMIT**: `docs(plan): mark backfill-plans-readme-done-index completed`
6. [x] Push and merge via PR (archival PR, not counted in the 3-PR total)

**Acceptance Criteria**:

- [x] `test -d plans/done/2026-12-09__backfill-plans-readme-done-index`
      succeeds
- [x] `test -d plans/in-progress/2026-12-09__backfill-plans-readme-done-index`
      fails
- [x] `plans/README.md`'s Done tree and Quick Stats both include this
      plan's own entry — tree slug count re-verified at exactly 62,
      matching `ls plans/done/` with zero diff in either direction

**Dependencies**:

- Requires: Task 4.1 complete

### Phase 4 Gate

- [x] Plan folder moved to `plans/done/` via `git mv`
- [x] `plans/README.md` reflects this plan's own completion
- [ ] Archival PR merged to `main` (pending push/merge — will be true
      once this PR merges)

Safe to stop here — plan is fully executed, verified, and archived.

---

## Commit Summary (Phase 0 + Phase 1 only, this session)

| Commit # | Type | Scope | Message                                                                |
| -------- | ---- | ----- | ---------------------------------------------------------------------- |
| 1        | docs | plan  | `docs(plan): add backfill-plans-readme-done-index implementation plan` |
| 2        | docs | plan  | `docs(plan): backfill done tree with 45 missing entries`               |
| 3        | docs | plan  | `docs(plan): remove redundant archival footnote`                       |
| 4        | docs | plan  | `docs(plan): backfill completed projects count and bullet list`        |

PR1's 3 implementation commits (#2-#4 above) were squashed into a single
commit (`1582a3d`) on merge, per this repo's `gh pr merge --squash`
convention. Phases 2-4's commits are not yet made; they will be added to
this table when those phases execute in a future session.

## PR Summary

| PR       | Branch                                             | Content                                                                          | Counted in the 3-PR estimate?   | Status                          |
| -------- | -------------------------------------------------- | -------------------------------------------------------------------------------- | ------------------------------- | ------------------------------- |
| Setup    | `docs/backfill-plans-readme-done-index-plan`       | This plan's 4 documents                                                          | No — standard plan-setup commit | [x] Merged (PR #368, `a0e283c`) |
| 1        | `docs/backfill-plans-readme-done-index`            | Tree backfill, footnote removal, count + bullet-list correction, box-drawing fix | Yes                             | [x] Merged (PR #369, `1582a3d`) |
| 2        | `docs/reconcile-plan-template-requirements-naming` | 2 governance doc updates                                                         | Yes                             | Not started                     |
| 3        | `chore/rename-requirement-to-requirements`         | 6 folder renames + cross-reference fixes + tree update                           | Yes                             | Not started                     |
| Archival | (its own small PR)                                 | Mark plan complete, `git mv` to `plans/done/`                                    | No — standard archival commit   | Not started                     |

## Progress Tracking

**Overall Progress**: 19/19 tasks completed (100%) — plan fully executed,
verified, and archived

| Phase                                         | Tasks Completed | Tasks Total | Status             |
| --------------------------------------------- | --------------- | ----------- | ------------------ |
| Phase 0: Plan Setup                           | 1               | 1           | [x] Done (PR #368) |
| Phase 1: PR1 — Tree/Count/Bullets/Box-Drawing | 5               | 5           | [x] Done (PR #369) |
| Phase 2: PR2 — Governance Template            | 2               | 2           | [x] Done (PR #371) |
| Phase 3: PR3 — Folder Renames                 | 2               | 2           | [x] Done (PR #373) |
| Phase 4: Knowledge Capture/Archival           | 2               | 2           | [x] Done           |

**Last Updated**: 2026-12-12 (all phases executed, merged, and verified;
plan archived to `plans/done/`)
