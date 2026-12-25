# Fix Journal Links - Implementation Checklist

## Status Legend

- [ ] Not started
- [x] Completed

---

## Phase 0: Plan Setup `[PR]` (not counted in the 1-PR total)

### Task 0.1: Create and commit the plan documents, run post-write grill-me

**Steps:**

1. [ ] Create branch `docs/fix-journal-links-plan`
2. [ ] `git add plans/in-progress/2026-12-25__fix-journal-links/`
3. [ ] Run the post-write grill-me pass: re-read all 4 plan documents end
       to end, checking for ambiguity, contradictions, unsupported
       assumptions, and whether a developer unfamiliar with this codebase
       could execute every task without further research. Record the
       outcome as a one-line note appended to this task.
4. [ ] **COMMIT**: `docs(plan): add fix-journal-links implementation plan`
5. [ ] Push branch, open PR, merge via
       `gh pr merge --rebase --delete-branch` once `kameravue-ci.yml`
       passes
6. [ ] `git checkout main && git pull origin main`

**Acceptance Criteria:**

- [ ] All 4 plan documents exist under
      `plans/in-progress/2026-12-25__fix-journal-links/` on `main`
- [ ] Post-write grill-me outcome recorded (no open contradictions)
- [ ] PR merged to `main`

**Verification:**

```bash
test -d plans/in-progress/2026-12-25__fix-journal-links
ls plans/in-progress/2026-12-25__fix-journal-links/
# expect: README.md requirements.md technical-design.md checklist.md
```

**Post-write grill-me outcome**: _(fill in after the post-write pass runs)_

### Phase 0 Gate

> All checks below must pass before starting Phase 1.

- [ ] `test -d plans/in-progress/2026-12-25__fix-journal-links` succeeds on
      `main`
- [ ] All 4 files present in that directory on `main`

Safe to stop here — plan is committed and on `main`, no implementation
changes yet. To resume: re-run the verification command above.

---

## Phase 1: Implementation PR — fix 20 links in 2 journal files

### Task 1.1: Re-verify every fact before editing

**Goal**: Confirm nothing drifted between this plan being written and
implementation starting.

**Steps:**

1. [ ] Create branch `docs/fix-journal-links`
2. [ ] `grep -c '\.\./tests/e2e/profile-picture\.spec\.ts' docs/journals/2025-11/e2e-tests-final-results.md`
       — must still show exactly 14
3. [ ] `grep -n '\.\./tests/e2e/profile-picture\.spec\.ts' docs/journals/2025-11/e2e-tests-final-results.md`
       — re-confirm all 14 lines (20, 26, 32, 38, 44, 50, 56, 62, 68, 74,
       99, 106, 112, 118) still read exactly as described in
       `technical-design.md`
4. [ ] `sed -n '180p;267,269p' docs/journals/2025-11/e2e-tests-final-results.md`
       — re-confirm lines 180, 267, 268, 269 still read exactly as
       described in `technical-design.md`
5. [ ] `sed -n '19,20p' docs/journals/2025-11/profile-picture-e2e-tests-implementation.md`
       — re-confirm lines 19-20 still read exactly as described
6. [ ] `(cd docs/journals/2025-11 && test -f ../../../apps/kameravue-fe-e2e/tests/profile-picture.spec.ts && test -d ../../../apps/kameravue-fe-e2e/fixtures && test -f ../../how-to/upload-profile-picture.md && test -f ../../../plans/done/2024-11-04__profile-picture-e2e/README.md && test -f ../../../apps/kameravue-fe-e2e/fixtures/README.md)`
       — all 5 must succeed
7. [ ] `test -f docs/reference/api/profile-picture-endpoints.md; echo "exit=$?"`
       (from repo root) — must print a nonzero exit code (file does not
       exist)

**Acceptance Criteria:**

- [ ] All line numbers confirmed unchanged from `technical-design.md`
- [ ] All 5 redirect targets confirmed to exist
- [ ] The 1 marker-conversion target confirmed to not exist

**Dependencies:**

- Requires: Phase 0 Gate passed
- Blocks: Task 1.2

---

### Task 1.2: Edit `docs/journals/2025-11/e2e-tests-final-results.md` (18 edits)

**Steps:**

1. [ ] Apply edit group 1a: a single find-and-replace-all of the literal
       substring `../tests/e2e/profile-picture.spec.ts` →
       `../../../apps/kameravue-fe-e2e/tests/profile-picture.spec.ts`
       across the whole file (handles all 14 occurrences on lines 20, 26,
       32, 38, 44, 50, 56, 62, 68, 74, 99, 106, 112, 118 — anchors
       unchanged)
2. [ ] Apply edit group 1b (line 180):
       `Located in [tests/fixtures/](../tests/fixtures/):` →
       `Located in [tests/fixtures/](../../../apps/kameravue-fe-e2e/fixtures/):`
3. [ ] Apply edit group 1c (line 267):
       `- [Profile Picture Upload How-To Guide](../docs/how-to/profile-picture-upload.md)`
       → `- [Profile Picture Upload How-To Guide](../../how-to/upload-profile-picture.md)`
4. [ ] Apply edit group 1d (line 268):
       `- [API Reference - Profile Picture Endpoints](../docs/reference/api/profile-picture-endpoints.md)`
       → `- API Reference - Profile Picture Endpoints (🔜 planned)`
5. [ ] Apply edit group 1e (line 269):
       `- [Implementation Plan - Profile Picture E2E Tests](../plan-profile-picture-e2e-tests.md)`
       → `- [Implementation Plan - Profile Picture E2E Tests](../../../plans/done/2024-11-04__profile-picture-e2e/README.md)`
6. [ ] `npx markdownlint-cli2 "docs/journals/2025-11/e2e-tests-final-results.md"`
       — confirm 0 errors
7. [ ] **COMMIT**: `docs: fix 18 broken links in e2e-tests-final-results journal`

**Acceptance Criteria:**

- [ ] `grep -n '\.\./tests/e2e/profile-picture\.spec\.ts\|\.\./tests/fixtures/\|\.\./docs/how-to/profile-picture-upload\.md\|\.\./docs/reference/api/profile-picture-endpoints\.md\|\.\./plan-profile-picture-e2e-tests\.md' docs/journals/2025-11/e2e-tests-final-results.md`
      returns 0 matches
- [ ] `grep -c '\.\./\.\./\.\./apps/kameravue-fe-e2e/tests/profile-picture\.spec\.ts' docs/journals/2025-11/e2e-tests-final-results.md`
      shows 14
- [ ] `grep -c '\.\./\.\./\.\./apps/kameravue-fe-e2e/fixtures/' docs/journals/2025-11/e2e-tests-final-results.md`
      shows 1
- [ ] `grep -c '\.\./\.\./how-to/upload-profile-picture\.md' docs/journals/2025-11/e2e-tests-final-results.md`
      shows 1
- [ ] `grep -c 'API Reference - Profile Picture Endpoints (🔜 planned)' docs/journals/2025-11/e2e-tests-final-results.md`
      shows 1
- [ ] `grep -c '\.\./\.\./\.\./plans/done/2024-11-04__profile-picture-e2e/README\.md' docs/journals/2025-11/e2e-tests-final-results.md`
      shows 1
- [ ] `npx markdownlint-cli2 "docs/journals/2025-11/e2e-tests-final-results.md"`
      reports 0 errors

**Dependencies:**

- Requires: Task 1.1 complete
- Blocks: Task 1.3

---

### Task 1.3: Edit `docs/journals/2025-11/profile-picture-e2e-tests-implementation.md` (2 edits)

**Steps:**

1. [ ] Apply edit group 2a (line 19):
       `- ✅ [profile-picture-e2e-test-plan.md](../plans/profile-picture-e2e-test-plan.md) - Comprehensive test plan`
       → `- ✅ [profile-picture-e2e-test-plan.md](../../../plans/done/2024-11-04__profile-picture-e2e/README.md) - Comprehensive test plan`
2. [ ] Apply edit group 2b (line 20):
       `- ✅ [tests/fixtures/README.md](../../tests/fixtures/README.md) - Test fixtures documentation`
       → `- ✅ [tests/fixtures/README.md](../../../apps/kameravue-fe-e2e/fixtures/README.md) - Test fixtures documentation`
3. [ ] `npx markdownlint-cli2 "docs/journals/2025-11/profile-picture-e2e-tests-implementation.md"`
       — confirm 0 errors
4. [ ] **COMMIT**: `docs: fix 2 broken links in profile-picture-e2e-tests-implementation journal`

**Acceptance Criteria:**

- [ ] `grep -n '\.\./plans/profile-picture-e2e-test-plan\.md\|\.\./\.\./tests/fixtures/README\.md' docs/journals/2025-11/profile-picture-e2e-tests-implementation.md`
      returns 0 matches
- [ ] `grep -c '\.\./\.\./\.\./plans/done/2024-11-04__profile-picture-e2e/README\.md' docs/journals/2025-11/profile-picture-e2e-tests-implementation.md`
      shows 1
- [ ] `grep -c '\.\./\.\./\.\./apps/kameravue-fe-e2e/fixtures/README\.md' docs/journals/2025-11/profile-picture-e2e-tests-implementation.md`
      shows 1
- [ ] `npx markdownlint-cli2 "docs/journals/2025-11/profile-picture-e2e-tests-implementation.md"`
      reports 0 errors

**Dependencies:**

- Requires: Task 1.2 complete
- Blocks: Task 1.4

---

### Task 1.4: Open, merge, and verify the implementation PR

**Steps:**

1. [ ] Push branch `docs/fix-journal-links`
2. [ ] `gh pr create` describing the 2-file, 20-edit link fix, citing this
       plan and `requirements.md`'s In-Scope section, and explicitly
       noting that `docs/linkedin/History/**` is out of scope (deferred to
       a future "Part 2" plan)
3. [ ] Merge via `gh pr merge --rebase --delete-branch` once
       `kameravue-ci.yml` passes
4. [ ] `git checkout main && git pull origin main`
5. [ ] Re-run Tasks 1.2-1.3's verification commands against `main` — all
       must pass
6. [ ] `git diff --name-only HEAD~2 HEAD` on `main` (or equivalent range
       covering just this PR's 2 commits) — confirm it touches exactly the
       2 journal files and nothing else
7. [ ] `git diff --name-only -- docs/linkedin/` — confirm no output
       (`docs/linkedin/History/**` has zero diff)

**Acceptance Criteria:**

- [ ] PR merged to `main`
- [ ] All Phase 1 verification commands pass on `main`
- [ ] Exactly 2 files touched by this PR; `docs/linkedin/` untouched

**Dependencies:**

- Requires: Task 1.3 complete
- Blocks: Task 1.5

---

### Task 1.5: Checklist-sync PR for Phase 1 `[PR]` (not counted in the 1-PR total)

**Steps:**

1. [ ] Create branch `docs/fix-journal-links-checklist-sync`
2. [ ] Mark Tasks 1.1-1.5 `[x]` in this checklist
3. [ ] **COMMIT**: `docs(plan): mark fix-journal-links phase 1 checklist complete`
4. [ ] Push, open PR, merge via `gh pr merge --rebase --delete-branch`
       once `kameravue-ci.yml` passes
5. [ ] `git checkout main && git pull origin main`

**Acceptance Criteria:**

- [ ] Checklist update merged to `main`

**Dependencies:**

- Requires: Task 1.4 complete
- Blocks: Phase 1 Gate

### Phase 1 Gate

> All checks below must pass before starting Phase 2.

- [ ] Implementation PR merged to `main`
- [ ] Both Phase 1 file-level verification command blocks pass on `main`
- [ ] `git diff` against the pre-Phase-1 commit touches only
      `docs/journals/2025-11/e2e-tests-final-results.md` and
      `docs/journals/2025-11/profile-picture-e2e-tests-implementation.md`
- [ ] `grep -c "🔜 planned" docs/journals/2025-11/e2e-tests-final-results.md`
      shows exactly 1 on `main`

Safe to stop here — all 20 journal links now either resolve correctly or
read as a `(🔜 planned)` marker; `docs/linkedin/History/**`'s 5 links
remain broken, deferred to a future plan. To resume: re-run the Phase 1
verification commands, then proceed to Phase 2.

---

## Phase 2: Knowledge Capture and Archival `[PR]` (not counted in the 1-PR total)

### Task 2.1: Record Knowledge Capture outcome

**Steps:**

1. [ ] Review the delivery: the durable artifact is the merged
       implementation PR (already in its permanent home on `main`). No new
       pattern, convention, or workaround was introduced — both remediation
       patterns (redirect, `(🔜 planned)` marker) were already established
       by `plans/done/2026-12-21__fix-broken-links-part-c3/`. Record
       `No generalizable learnings` in this plan's `README.md`
2. [ ] Update this plan's own `README.md` "Knowledge Capture" section with
       the outcome from step 1

**Dependencies:**

- Requires: Phase 1 Gate passed
- Blocks: Task 2.2

---

### Task 2.2: Archive this plan to `plans/done/`

**Steps:**

1. [ ] Update this plan's own `README.md` status to `✅ COMPLETED` with a
       completion date, and fill in the "Outcome" section with the actual
       PR numbers
2. [ ] `git mv plans/in-progress/2026-12-25__fix-journal-links/ plans/done/2026-12-25__fix-journal-links/`
3. [ ] Add this plan's own leaf to `plans/README.md`'s "Done (Archived)"
       tree (re-run `ls plans/done/ | wc -l` first to confirm no drift,
       then add the one new entry, flipping the previous last entry's
       `└──` to `├──`)
4. [ ] Update `plans/README.md`'s Quick Stats `**Completed Projects**`
       count by +1, with a new bullet for this plan
5. [ ] **COMMIT**: `docs(plan): mark fix-journal-links completed`
6. [ ] Push and merge via PR (archival PR, not counted in the 1-PR
       total), using `gh pr merge --rebase --delete-branch`

**Acceptance Criteria:**

- [ ] `test -d plans/done/2026-12-25__fix-journal-links` succeeds
- [ ] `test -d plans/in-progress/2026-12-25__fix-journal-links` fails
- [ ] `plans/README.md`'s Done tree and Quick Stats both include this
      plan's entry

**Dependencies:**

- Requires: Task 2.1 complete

### Phase 2 Gate

- [ ] Plan folder moved to `plans/done/` via `git mv`
- [ ] `plans/README.md` reflects this plan's own completion
- [ ] Archival PR merged to `main`

Safe to stop here — plan is fully executed, verified, and archived.

---

## Testing Requirements

- [ ] `kameravue-ci.yml` passes on the Phase 0, implementation, checklist-
      sync, and archival PRs (markdown-only changes; no frontend/backend
      lint, test, or build target is expected to be affected, but CI must
      still be green before merge)
- [ ] No automated test suite covers documentation content directly — all
      verification is via `grep`/`test`/`sed`/`markdownlint-cli2` as
      specified per task

## Documentation Tasks

- [ ] No new documentation file is created by this plan
- [ ] `docs/reference/api/profile-picture-endpoints.md` is not created —
      the dead link is converted to a `(🔜 planned)` marker, not written
- [ ] `docs/how-to/upload-profile-picture.md`,
      `plans/done/2024-11-04__profile-picture-e2e/README.md`, and
      `apps/kameravue-fe-e2e/fixtures/README.md` (redirect targets) are
      referenced-only, never edited by this plan
- [ ] `docs/linkedin/History/**` is never touched by this plan
- [ ] Only the 2 files named in `requirements.md`'s In-Scope section are
      edited anywhere in this plan

## Validation Steps

- [ ] All `grep`/`test`/`sed` verification commands in
      `technical-design.md`'s "Verification Method" section pass on
      `main` after the implementation PR merges
- [ ] `npx markdownlint-cli2 "docs/journals/2025-11/e2e-tests-final-results.md" "docs/journals/2025-11/profile-picture-e2e-tests-implementation.md"`
      reports 0 violations after all edits (baseline confirmed 0 before
      this plan's edits)
- [ ] `git diff --name-only -- docs/linkedin/` shows no output after the
      implementation PR merges

## Quality Gates

- [ ] The implementation PR, Phase 0 PR, checklist-sync PR, and archival
      PR each pass `kameravue-ci.yml` before merge
- [ ] No `--no-verify` or skipped hooks used in any commit
- [ ] No direct pushes to `main` — every PR phase goes through a branch +
      PR
- [ ] Every merge uses `gh pr merge --rebase --delete-branch` (not
      squash), per this repo's documented convention in `AGENTS.md`
- [ ] No new documentation content is authored anywhere in this plan — all
      20 edits are either a path redirect or a text-transformation removing
      link syntax
- [ ] No file or line outside the exact list in `requirements.md`'s
      In-Scope section is touched

## Commit Summary (planned)

| Commit # | Type | Scope                                    | Message                                                                        |
| -------- | ---- | ---------------------------------------- | ------------------------------------------------------------------------------ |
| 1        | docs | plan                                     | `docs(plan): add fix-journal-links implementation plan`                        |
| 2        | docs | e2e-tests-final-results                  | `docs: fix 18 broken links in e2e-tests-final-results journal`                 |
| 3        | docs | profile-picture-e2e-tests-implementation | `docs: fix 2 broken links in profile-picture-e2e-tests-implementation journal` |
| 4        | docs | plan                                     | `docs(plan): mark fix-journal-links phase 1 checklist complete`                |
| 5        | docs | plan                                     | `docs(plan): mark fix-journal-links completed`                                 |

## PR Summary

| PR             | Branch                                  | Content                                       | Counted in the 1-PR estimate? | Status      |
| -------------- | --------------------------------------- | --------------------------------------------- | ----------------------------- | ----------- |
| Setup          | `docs/fix-journal-links-plan`           | This plan's 4 documents                       | No — standard plan-setup PR   | Not started |
| Implementation | `docs/fix-journal-links`                | 2 files, 20 edits                             | Yes                           | Not started |
| Checklist sync | `docs/fix-journal-links-checklist-sync` | Checklist update only                         | No — checklist-sync PR        | Not started |
| Archival       | (its own small PR)                      | Mark plan complete, `git mv` to `plans/done/` | No — standard archival PR     | Not started |

## Progress Tracking

**Overall Progress**: 0/9 tasks completed (0%)

| Phase                               | Tasks Completed | Tasks Total | Status      |
| ----------------------------------- | --------------- | ----------- | ----------- |
| Phase 0: Plan Setup                 | 0               | 1           | Not started |
| Phase 1: Implementation PR          | 0               | 5           | Not started |
| Phase 2: Knowledge Capture/Archival | 0               | 2           | Not started |

**Last Updated**: 2026-12-25 (plan created, not yet implemented)
