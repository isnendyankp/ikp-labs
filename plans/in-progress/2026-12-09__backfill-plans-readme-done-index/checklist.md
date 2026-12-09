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

1. [ ] Create branch `docs/backfill-plans-readme-done-index-plan`
2. [ ] `git add plans/in-progress/2026-12-09__backfill-plans-readme-done-index/`
3. [ ] **COMMIT**: `docs(plan): add backfill-plans-readme-done-index implementation plan`
4. [ ] Push branch, open PR, merge per this repo's branch-protection workflow
5. [ ] `git checkout main && git pull origin main`

**Acceptance Criteria**:

- [ ] All 4 plan documents exist under
      `plans/in-progress/2026-12-09__backfill-plans-readme-done-index/`
- [ ] PR merged to `main`

**Verification**:

```bash
git log --oneline -1 -- plans/in-progress/2026-12-09__backfill-plans-readme-done-index/
```

### Phase 0 Gate

> All checks below must pass before starting Phase 1.

- [ ] `test -d plans/in-progress/2026-12-09__backfill-plans-readme-done-index`
      succeeds on `main`
- [ ] All 4 files (`README.md`, `requirements.md`, `technical-design.md`,
      `checklist.md`) present in that directory

Safe to stop here — plan is committed and on `main`, no implementation
changes yet. To resume: re-run the Phase 0 Gate checks above.

---

## Phase 1: PR1 — `plans/README.md` Tree, Count, Bullets, Box-Drawing Fix

### Task 1.1: Re-verify every fact before editing

**Goal**: Confirm nothing drifted between this plan being written and
implementation starting — per Decision #6/#7, the exact folder count and
affected-bullet set are the single most important facts to re-check.

**Steps**:

1. [ ] Create branch `docs/backfill-plans-readme-done-index`
2. [ ] `ls plans/done/ | wc -l` — must be `61`. If different, stop and
       re-derive the affected folder list before proceeding (do not apply
       Change 1.1/1.4 unchanged if the count has moved).
3. [ ] Run Verification 1.1 from `technical-design.md` (the `comm -23`
       command scoped to the tree block) — must return empty output.
4. [ ] `grep -n "requirement\.md" plans/done/*/README.md plans/done/*/checklist.md plans/done/*/requirement.md 2>/dev/null`
       — re-confirm the 6 singular-filename folders are still exactly the
       6 named in `technical-design.md` Change 3.1.
5. [ ] `grep -n "^### Done\|^## 📊 Quick Stats\|Completed Projects" plans/README.md`
       — re-confirm the current line numbers/structure still roughly
       match what `technical-design.md` describes (exact line numbers may
       have shifted; that is expected and fine, just confirm no
       structural surprise).

**Acceptance Criteria**:

- [ ] Folder count confirmed at 61, or any drift is documented and the
      affected-bullet table in `technical-design.md` is updated before
      Task 1.2 proceeds

**Dependencies**:

- Requires: Phase 0 Gate passed

---

### Task 1.2: Apply Change 1.1 — replace the Done (Archived) tree block

**Steps**:

1. [ ] Replace the entire fenced tree block with the exact content from
       `technical-design.md` Change 1.1
2. [ ] **COMMIT**: `docs(plan): backfill done tree with 45 missing entries`

**Acceptance Criteria**:

- [ ] `comm -23 <(ls plans/done/ | sort) <(sed -n '/^### Done/,/^### In Progress/p' plans/README.md | grep -oE '[0-9]{4}-[0-9]{2}-[0-9]{2}__[a-z0-9-]+' | sort -u)`
      returns empty
- [ ] `comm -13` of the same two sets also returns empty (no orphaned
      tree entries)
- [ ] Exactly one top-level tree entry uses `└──` (the true last entry);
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

1. [ ] Delete the `2026-06-02__claude-governance-gap-round-3` `> Note:`
       line
2. [ ] Confirm the other four `> Note:` lines are untouched
3. [ ] **COMMIT**: `docs(plan): remove redundant archival footnote`

**Acceptance Criteria**:

- [ ] `grep -n "claude-governance-gap-round-3.*moved to" plans/README.md`
      returns zero matches
- [ ] `grep -c "^> Note:" plans/README.md` returns `4`

**Dependencies**:

- Requires: Task 1.2 complete
- Blocks: Task 1.4

---

### Task 1.4: Apply Changes 1.3 and 1.4 — Quick Stats count and bullet list

**Steps**:

1. [ ] Change 1.3: `**Completed Projects**: 28` → `**Completed
   Projects**: 61` (or the re-verified real count from Task 1.1 if it
       changed)
2. [ ] Change 1.4: replace the entire 28-entry bullet list with the
       61-entry list from `technical-design.md` Change 1.4
3. [ ] **COMMIT**: `docs(plan): backfill completed projects count and bullet list`

**Acceptance Criteria**:

- [ ] `grep -n "Completed Projects\*\*: 61" plans/README.md` matches
- [ ] `grep -c "^- " plans/README.md` within the Quick Stats section
      equals 61 (verify by isolating the section, not a whole-file count)
- [ ] Spot-check 3 corrected entries against `technical-design.md`'s
      source-of-truth table: `DRY Violations Fix` has no date;
      `Gallery Sorting Feature (Jan 4, 2026)` not `(Jan 5, 2026)`;
      `E2E Gallery Tests (Dec 6, 2024)` not `(Dec 16, 2024)`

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

1. [ ] Push branch `docs/backfill-plans-readme-done-index`
2. [ ] `gh pr create` describing the 45-entry tree backfill, the 28→61
       count/bullet-list correction, and the box-drawing fix, linking
       this plan
3. [ ] Merge via `gh pr merge --squash` once checks pass
4. [ ] `git checkout main && git pull origin main`
5. [ ] Re-run Task 1.2's and Task 1.4's verification commands against
       `main`
6. [ ] Mark Tasks 1.1-1.5 `[x]` in this checklist and commit the update

**Acceptance Criteria**:

- [ ] PR merged to `main`
- [ ] All Phase 1 verification commands pass on `main`

**Dependencies**:

- Requires: Task 1.4 complete

### Phase 1 Gate

> All checks below must pass before starting Phase 2.

- [ ] PR merged to `main`
- [ ] `plans/README.md` on `main` matches Phase 1's intended content
      exactly (tree, footnote removal, count, bullet list)
- [ ] `git diff` against the pre-Phase-1 commit touches only
      `plans/README.md`

Safe to stop here — `plans/README.md`'s tree and Completed Projects
section are fully accurate. **Per explicit instruction, execution stops
here until a further "continue" signal is given.** Phases 2-4 below
remain fully specified and ready to execute in a future session.

---

## Phase 2: PR2 — Governance Template Reconciliation (not yet executed)

### Task 2.1: Re-verify and apply Changes 2.1 and 2.2

**Steps**:

1. [ ] Create branch `docs/reconcile-plan-template-requirements-naming`
2. [ ] `grep -n "requirement\.md" .workflow-template.md governance/development/workflow/implementation.md`
       — re-confirm both still show the singular wording at (or near)
       line 64
3. [ ] Apply Change 2.1 to `.workflow-template.md`
4. [ ] Apply Change 2.2 to `governance/development/workflow/implementation.md`
5. [ ] **COMMIT**: `docs(governance): use plural requirements.md in plan template`

**Acceptance Criteria**:

- [ ] `grep -rn "requirement\.md" .workflow-template.md governance/development/workflow/implementation.md`
      returns zero matches
- [ ] `grep -rn "requirements\.md" .workflow-template.md governance/development/workflow/implementation.md`
      returns one match each

**Dependencies**:

- Requires: Phase 1 Gate passed

---

### Task 2.2: Open, merge, and verify PR2

**Steps**:

1. [ ] Push branch, open PR citing Decision #2b's full reasoning chain
       (discovery, evidence, decision) from `requirements.md`
2. [ ] Merge via `gh pr merge --squash` once checks pass
3. [ ] `git checkout main && git pull origin main`
4. [ ] Re-run Task 2.1's verification on `main`
5. [ ] Mark Tasks 2.1-2.2 `[x]` and commit the update

**Acceptance Criteria**:

- [ ] PR merged to `main`

### Phase 2 Gate

- [ ] PR merged to `main`
- [ ] Both governance docs say `requirements.md`

Safe to stop here — governance template now matches the live convention.

---

## Phase 3: PR3 — Rename 6 Folders (not yet executed)

### Task 3.1: Re-verify and apply Changes 3.1-3.3

**Steps**:

1. [ ] Create branch `chore/rename-requirement-to-requirements`
2. [ ] `find plans/done -iname "requirement.md"` — re-confirm exactly the
       6 folders named in `technical-design.md` Change 3.1
3. [ ] Apply Change 3.1 (6 `git mv` operations)
4. [ ] Apply Change 3.2 (4 same-folder text fixes in `nx-migration` and
       `nx-native-test-structure`)
5. [ ] Apply Change 3.3 (update the same 6 lines in `plans/README.md`'s
       tree, landed by Phase 1, from `requirement.md` to
       `requirements.md`)
6. [ ] **COMMIT**: `chore(plans): rename requirement.md to requirements.md in 6 folders`

**Acceptance Criteria**:

- [ ] `find plans/done plans/in-progress plans/backlog -iname "requirement.md"`
      returns zero matches
- [ ] `git log --follow --oneline -- plans/done/2026-03-10__public-gallery/requirements.md`
      shows history continuity (not a fresh file)
- [ ] `grep -rn "requirement\.md" plans/done/2026-03-25__nx-migration plans/done/2026-04-07__nx-native-test-structure`
      returns zero matches (same-folder cross-references fixed)
- [ ] `plans/README.md`'s tree shows `requirements.md` (plural) for all 6
      renamed folders

**Dependencies**:

- Requires: Phase 2 Gate passed

---

### Task 3.2: Open, merge, and verify PR3

**Steps**:

1. [ ] Push branch, open PR citing Decision #2 and #2b
2. [ ] Merge via `gh pr merge --squash` once checks pass
3. [ ] `git checkout main && git pull origin main`
4. [ ] Re-run Task 3.1's verification on `main`
5. [ ] Mark Tasks 3.1-3.2 `[x]` and commit the update

**Acceptance Criteria**:

- [ ] PR merged to `main`

### Phase 3 Gate

- [ ] PR merged to `main`
- [ ] Zero `requirement.md` (singular) files remain anywhere under `plans/`
- [ ] `plans/README.md`'s tree fully matches real disk state, including
      the renamed files

Safe to stop here — all 3 counted PRs are merged; `plans/README.md` is
now fully accurate on every axis this plan addressed.

---

## Phase 4: Knowledge Capture and Archival (not yet executed)

### Task 4.1: Record Knowledge Capture outcome

**Steps**:

1. [ ] Review the delivery: the durable artifact is the governance
       template fix (Phase 2) and the corrected plan-filename convention
       (Phase 3) — both already land in their permanent home during
       those phases; no separate write-up is needed
2. [ ] Update this plan's `README.md` "Knowledge Capture" section
       accordingly

**Dependencies**:

- Requires: Phase 3 Gate passed

---

### Task 4.2: Archive this plan to `plans/done/`

**Steps**:

1. [ ] Update this plan's own `README.md` status to `✅ COMPLETED` with a
       completion date
2. [ ] `git mv plans/in-progress/2026-12-09__backfill-plans-readme-done-index/ plans/done/2026-12-09__backfill-plans-readme-done-index/`
3. [ ] Add this plan's own leaf to the "Done (Archived)" tree (re-run the
       Verification 1.1-style check to confirm the tree is still accurate
       before adding just this one new entry at the end)
4. [ ] Update Quick Stats `**Completed Projects**` count by +1, with a
       new bullet for this plan
5. [ ] **COMMIT**: `docs(plan): mark backfill-plans-readme-done-index completed`
6. [ ] Push and merge via PR (archival PR, not counted in the 3-PR total)

**Acceptance Criteria**:

- [ ] `test -d plans/done/2026-12-09__backfill-plans-readme-done-index`
      succeeds
- [ ] `test -d plans/in-progress/2026-12-09__backfill-plans-readme-done-index`
      fails
- [ ] `plans/README.md`'s Done tree and Quick Stats both include this
      plan's own entry

**Dependencies**:

- Requires: Task 4.1 complete

### Phase 4 Gate

- [ ] Plan folder moved to `plans/done/` via `git mv`
- [ ] `plans/README.md` reflects this plan's own completion
- [ ] Archival PR merged to `main`

Safe to stop here — plan is fully executed, verified, and archived.

---

## Commit Summary (Phase 0 + Phase 1 only, this session)

| Commit # | Type | Scope | Message                                                                |
| -------- | ---- | ----- | ---------------------------------------------------------------------- |
| 1        | docs | plan  | `docs(plan): add backfill-plans-readme-done-index implementation plan` |
| 2        | docs | plan  | `docs(plan): backfill done tree with 45 missing entries`               |
| 3        | docs | plan  | `docs(plan): remove redundant archival footnote`                       |
| 4        | docs | plan  | `docs(plan): backfill completed projects count and bullet list`        |

Phases 2-4's commits are not yet made; they will be added to this table
when those phases execute in a future session.

## PR Summary

| PR       | Branch                                             | Content                                                                          | Counted in the 3-PR estimate?   | Status      |
| -------- | -------------------------------------------------- | -------------------------------------------------------------------------------- | ------------------------------- | ----------- |
| Setup    | `docs/backfill-plans-readme-done-index-plan`       | This plan's 4 documents                                                          | No — standard plan-setup commit | Pending     |
| 1        | `docs/backfill-plans-readme-done-index`            | Tree backfill, footnote removal, count + bullet-list correction, box-drawing fix | Yes                             | Pending     |
| 2        | `docs/reconcile-plan-template-requirements-naming` | 2 governance doc updates                                                         | Yes                             | Not started |
| 3        | `chore/rename-requirement-to-requirements`         | 6 folder renames + cross-reference fixes + tree update                           | Yes                             | Not started |
| Archival | (its own small PR)                                 | Mark plan complete, `git mv` to `plans/done/`                                    | No — standard archival commit   | Not started |

## Progress Tracking

**Overall Progress**: 0/19 tasks completed (0%) — will update as each
phase executes

| Phase                                         | Tasks Completed | Tasks Total | Status          |
| --------------------------------------------- | --------------- | ----------- | --------------- |
| Phase 0: Plan Setup                           | 0               | 1           | [ ] Pending     |
| Phase 1: PR1 — Tree/Count/Bullets/Box-Drawing | 0               | 5           | [ ] Pending     |
| Phase 2: PR2 — Governance Template            | 0               | 2           | [ ] Not started |
| Phase 3: PR3 — Folder Renames                 | 0               | 2           | [ ] Not started |
| Phase 4: Knowledge Capture/Archival           | 0               | 2           | [ ] Not started |

**Last Updated**: 2026-12-09 (plan written; execution stops after Phase 1
per explicit instruction — Phases 2-4 await a further "continue" signal)
