# Fix LinkedIn History Links - Implementation Checklist

## Status Legend

- [ ] Not started
- [x] Completed

---

## Phase 0: Plan Setup `[PR]` (not counted in the 1-PR total)

### Task 0.1: Create and commit the plan documents, run post-write grill-me

**Steps:**

1. [x] Create branch `docs/fix-linkedin-history-links-plan`
2. [x] `git add plans/in-progress/2026-12-26__fix-linkedin-history-links/`
3. [x] Run the post-write grill-me pass: re-read all 4 plan documents end
       to end, checking for ambiguity, contradictions, unsupported
       assumptions, and whether a developer unfamiliar with this codebase
       could execute every task without further research. Record the
       outcome as a one-line note appended to this task.
4. [ ] **COMMIT**: `docs(plan): add fix-linkedin-history-links implementation plan`
5. [ ] Push branch, open PR, merge via
       `gh pr merge --rebase --delete-branch` once `kameravue-ci.yml`
       passes
6. [ ] `git checkout main && git pull origin main`

**Acceptance Criteria:**

- [ ] All 4 plan documents exist under
      `plans/in-progress/2026-12-26__fix-linkedin-history-links/` on
      `main`
- [x] Post-write grill-me outcome recorded (no open contradictions)
- [ ] PR merged to `main`

**Verification:**

```bash
test -d plans/in-progress/2026-12-26__fix-linkedin-history-links
ls plans/in-progress/2026-12-26__fix-linkedin-history-links/
# expect: README.md requirements.md technical-design.md checklist.md
```

**Post-write grill-me outcome**: Re-read all 4 documents end to end. No
contradictions found. The one genuine fork (non-counted PR lifecycle
structure — 2 vs. 3 PRs) was already escalated and resolved as Option A
before this pass (see `README.md`'s "Grill-Me Outcome" and
`requirements.md`'s Resolved Decision #4). Every edit's before/after text
in `technical-design.md` matches `requirements.md`'s In-Scope list
exactly. A developer unfamiliar with this codebase can execute every task
without further research — all paths, line numbers, and verification
commands are concrete and copy-pasteable.

### Phase 0 Gate

> All checks below must pass before starting Phase 1.

- [ ] `test -d plans/in-progress/2026-12-26__fix-linkedin-history-links`
      succeeds on `main`
- [ ] All 4 files present in that directory on `main`

Safe to stop here — plan is committed and on `main`, no implementation
changes yet. To resume: re-run the verification command above.

---

## Phase 1: Implementation PR — fix 5 links in 2 LinkedIn history files

### Task 1.1: Re-verify every fact before editing

**Goal**: Confirm nothing drifted between this plan being written and
implementation starting.

**Steps:**

1. [ ] Create branch `docs/fix-linkedin-history-links`
2. [ ] `sed -n '288,292p' docs/linkedin/History/2024/week-5-8.md` —
       re-confirm line 290 still reads exactly as described in
       `technical-design.md`
3. [ ] `sed -n '1124,1132p' docs/linkedin/History/2025/week-21-24.md` —
       re-confirm lines 1126, 1128, 1129, and 1130 still read exactly as
       described in `technical-design.md`
4. [ ] `find docs/linkedin -type d` — re-confirm no `archive/`
       subdirectory exists anywhere under `docs/linkedin`
5. [ ] `find docs/linkedin -iname "*template*"` — re-confirm no
       `template/` directory or file exists anywhere under
       `docs/linkedin`
6. [ ] `find docs -maxdepth 2 -iname "*implementation-summ*"` —
       re-confirm no `docs/implementation-summaries/` directory exists
       (only the singular `docs/reference/implementation-summary.md`)
7. [ ] `(cd docs/linkedin/History/2025 && test -d ../../../test-reports && echo OK)`
       — must print `OK`, confirming the redirect target exists and is
       reachable via `../../../`
8. [ ] `(cd docs/linkedin/History/2025 && test -d ../../test-reports; echo "exit=$?")`
       — must print a nonzero exit code, confirming the current link
       (one `../` short) is genuinely broken

**Acceptance Criteria:**

- [ ] All 4 line numbers confirmed unchanged from `technical-design.md`
- [ ] The 1 redirect target confirmed to exist at the corrected depth
- [ ] The 3 marker-conversion targets confirmed to not exist anywhere in
      the repo

**Dependencies:**

- Requires: Phase 0 Gate passed
- Blocks: Task 1.2

---

### Task 1.2: Edit `docs/linkedin/History/2024/week-5-8.md` (1 edit)

**Steps:**

1. [ ] Apply edit group 1a (line 290):
       `- [Consolidated Unit Testing Achievement](../archive/2025-11-09-unit-testing-achievement.md) - Includes English + Indonesian versions`
       → `- Consolidated Unit Testing Achievement (🔜 planned) - Includes English + Indonesian versions`
2. [ ] `npx markdownlint-cli2 "docs/linkedin/History/2024/week-5-8.md"`
       — confirm 0 errors
3. [ ] **COMMIT**: `docs: fix 1 broken link in week-5-8 LinkedIn history post`

**Acceptance Criteria:**

- [ ] `grep -n '\.\./archive/2025-11-09-unit-testing-achievement\.md' docs/linkedin/History/2024/week-5-8.md`
      returns 0 matches
- [ ] `grep -c 'Consolidated Unit Testing Achievement (🔜 planned)' docs/linkedin/History/2024/week-5-8.md`
      shows 1
- [ ] `npx markdownlint-cli2 "docs/linkedin/History/2024/week-5-8.md"`
      reports 0 errors

**Dependencies:**

- Requires: Task 1.1 complete
- Blocks: Task 1.3

---

### Task 1.3: Edit `docs/linkedin/History/2025/week-21-24.md` (4 edits)

**Steps:**

1. [ ] Apply edit group 2a (line 1126):
       `- [LinkedIn Posting Template](../template/linkedin-posting-template.md) - Reusable template for future posts`
       → `- LinkedIn Posting Template (🔜 planned) - Reusable template for future posts`
2. [ ] Apply edit group 2b (line 1128):
       `- [Archive](../archive/) - Consolidated multi-version posts`
       → `- Archive (🔜 planned) - Consolidated multi-version posts`
3. [ ] Apply edit group 2c (line 1129):
       `- [Implementation Summaries](../../implementation-summaries/) - Detailed technical breakdowns`
       → `- Implementation Summaries (🔜 planned) - Detailed technical breakdowns`
4. [ ] Apply edit group 2d (line 1130):
       `- [Test Reports](../../test-reports/) - Test execution results`
       → `- [Test Reports](../../../test-reports/) - Test execution results`
5. [ ] `npx markdownlint-cli2 "docs/linkedin/History/2025/week-21-24.md"`
       — confirm 0 errors
6. [ ] **COMMIT**: `docs: fix 4 broken links in week-21-24 LinkedIn history post`

**Acceptance Criteria:**

- [ ] `grep -n '\.\./template/linkedin-posting-template\.md\|\.\./archive/\|\.\./\.\./implementation-summaries/' docs/linkedin/History/2025/week-21-24.md`
      returns 0 matches
- [ ] `grep -c 'LinkedIn Posting Template (🔜 planned)' docs/linkedin/History/2025/week-21-24.md`
      shows 1
- [ ] `grep -c 'Archive (🔜 planned)' docs/linkedin/History/2025/week-21-24.md`
      shows 1
- [ ] `grep -c 'Implementation Summaries (🔜 planned)' docs/linkedin/History/2025/week-21-24.md`
      shows 1
- [ ] `grep -c '\.\./\.\./\.\./test-reports/' docs/linkedin/History/2025/week-21-24.md`
      shows 1
- [ ] `npx markdownlint-cli2 "docs/linkedin/History/2025/week-21-24.md"`
      reports 0 errors

**Dependencies:**

- Requires: Task 1.2 complete
- Blocks: Task 1.4

---

### Task 1.4: Open, merge, and verify the implementation PR

**Steps:**

1. [ ] Push branch `docs/fix-linkedin-history-links`
2. [ ] `gh pr create` describing the 2-file, 5-edit link fix, citing this
       plan and `requirements.md`'s In-Scope section, and explicitly
       noting that this PR closes out the entire 5-plan
       broken-link-remediation series
3. [ ] Merge via `gh pr merge --rebase --delete-branch` once
       `kameravue-ci.yml` passes
4. [ ] `git checkout main && git pull origin main`
5. [ ] Re-run Tasks 1.2-1.3's verification commands against `main` — all
       must pass
6. [ ] `git diff --name-only HEAD~2 HEAD` on `main` (or equivalent range
       covering just this PR's 2 commits) — confirm it touches exactly
       the 2 LinkedIn history files and nothing else
7. [ ] `git diff --name-only -- docs/journals/` — confirm no output
       (`docs/journals/**` has zero diff; already fixed by the prior
       plan)

**Acceptance Criteria:**

- [ ] PR merged to `main`
- [ ] All Phase 1 verification commands pass on `main`
- [ ] Exactly 2 files touched by this PR; `docs/journals/` untouched

**Dependencies:**

- Requires: Task 1.3 complete
- Blocks: Task 1.5

---

### Task 1.5: Checklist-sync PR for Phase 1 `[PR]` (not counted in the 1-PR total)

**Steps:**

1. [ ] Create branch `docs/fix-linkedin-history-links-checklist-sync`
2. [ ] Mark Tasks 1.1-1.5 `[x]` in this checklist
3. [ ] **COMMIT**: `docs(plan): mark fix-linkedin-history-links phase 1 checklist complete`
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
      `docs/linkedin/History/2024/week-5-8.md` and
      `docs/linkedin/History/2025/week-21-24.md`
- [ ] `grep -c "🔜 planned" docs/linkedin/History/2024/week-5-8.md`
      shows exactly 1 on `main`
- [ ] `grep -c "🔜 planned" docs/linkedin/History/2025/week-21-24.md`
      shows exactly 3 on `main`

Safe to stop here — all 5 LinkedIn history links now either resolve
correctly or read as a `(🔜 planned)` marker. This is the last remaining
bucket from the 2026-12-25 audit; once this gate passes, the entire
5-plan broken-link-remediation series is closed out. To resume: re-run
the Phase 1 verification commands, then proceed to Phase 2.

---

## Phase 2: Knowledge Capture and Archival `[PR]` (not counted in the 1-PR total)

### Task 2.1: Record Knowledge Capture outcome

**Steps:**

1. [ ] Review the delivery: the durable artifact is the merged
       implementation PR (already in its permanent home on `main`). No
       new pattern, convention, or workaround was introduced — both
       remediation patterns (redirect, `(🔜 planned)` marker) were
       already established by
       `plans/done/2026-12-21__fix-broken-links-part-c3/` and reused in
       `plans/done/2026-12-25__fix-journal-links/`. Record
       `No generalizable learnings` in this plan's `README.md`
2. [ ] Update this plan's own `README.md` "Knowledge Capture" section
       with the outcome from step 1

**Dependencies:**

- Requires: Phase 1 Gate passed
- Blocks: Task 2.2

---

### Task 2.2: Archive this plan to `plans/done/`

**Steps:**

1. [ ] Create branch `docs/fix-linkedin-history-links-archive`
2. [ ] Update this plan's own `README.md` status to `✅ COMPLETED` with a
       completion date, and fill in the "Outcome" section with the
       actual PR numbers; add an explicit closing note that this PR
       closes out the entire 5-plan broken-link-remediation series with
       zero known broken links remaining
3. [ ] `git mv plans/in-progress/2026-12-26__fix-linkedin-history-links/ plans/done/2026-12-26__fix-linkedin-history-links/`
4. [ ] Add this plan's own leaf to `plans/README.md`'s "Done (Archived)"
       tree (re-run `ls plans/done/ | wc -l` first to confirm no drift,
       then add the one new entry, flipping the previous last entry's
       `└──` to `├──`)
5. [ ] Update `plans/README.md`'s Quick Stats `**Completed Projects**`
       count by +1, with a new bullet for this plan
6. [ ] **COMMIT**: `docs(plan): mark fix-linkedin-history-links completed`
7. [ ] Push and merge via PR (archival PR, not counted in the 1-PR
       total), using `gh pr merge --rebase --delete-branch`

**Acceptance Criteria:**

- [ ] `test -d plans/done/2026-12-26__fix-linkedin-history-links`
      succeeds
- [ ] `test -d plans/in-progress/2026-12-26__fix-linkedin-history-links`
      fails
- [ ] `plans/README.md`'s Done tree and Quick Stats both include this
      plan's entry

**Dependencies:**

- Requires: Task 2.1 complete

### Phase 2 Gate

- [ ] Plan folder moved to `plans/done/` via `git mv`
- [ ] `plans/README.md` reflects this plan's own completion
- [ ] Archival PR merged to `main`

Safe to stop here — plan is fully executed, verified, and archived. The
entire 5-plan broken-link-remediation series is now closed.

---

## Testing Requirements

- [ ] `kameravue-ci.yml` passes on the Phase 0, implementation,
      checklist-sync, and archival PRs (markdown-only changes; no
      frontend/backend lint, test, or build target is expected to be
      affected, but CI must still be green before merge)
- [ ] No automated test suite covers documentation content directly —
      all verification is via `grep`/`sed`/`find`/`test -d`/
      `markdownlint-cli2` as specified per task

## Documentation Tasks

- [ ] No new documentation file is created by this plan
- [ ] `docs/linkedin/archive/`, `docs/linkedin/template/`, and
      `docs/implementation-summaries/` are not created — all 3 dead
      links are converted to `(🔜 planned)` markers, not written
- [ ] `docs/test-reports/` (redirect target) is referenced-only, never
      edited by this plan
- [ ] `docs/journals/**` is never touched by this plan
- [ ] Only the 2 files named in `requirements.md`'s In-Scope section are
      edited anywhere in this plan

## Validation Steps

- [ ] All `grep`/`sed`/`find`/`test -d` verification commands in
      `technical-design.md`'s "Verification Method" section pass on
      `main` after the implementation PR merges
- [ ] `npx markdownlint-cli2 "docs/linkedin/History/2024/week-5-8.md" "docs/linkedin/History/2025/week-21-24.md"`
      reports 0 violations after all edits (baseline confirmed 0 before
      this plan's edits)
- [ ] `git diff --name-only -- docs/journals/` shows no output after the
      implementation PR merges

## Quality Gates

- [ ] The implementation PR, Phase 0 PR, checklist-sync PR, and archival
      PR each pass `kameravue-ci.yml` before merge
- [ ] No `--no-verify` or skipped hooks used in any commit
- [ ] No direct pushes to `main` — every PR phase goes through a branch +
      PR
- [ ] Every merge uses `gh pr merge --rebase --delete-branch` (not
      squash), per this repo's documented convention in `AGENTS.md`
- [ ] No new documentation content is authored anywhere in this plan —
      all 5 edits are either a path redirect or a text-transformation
      removing link syntax
- [ ] No file or line outside the exact list in `requirements.md`'s
      In-Scope section is touched

## Commit Summary (planned)

| Commit # | Type | Scope      | Message                                                                  |
| -------- | ---- | ---------- | ------------------------------------------------------------------------ |
| 1        | docs | plan       | `docs(plan): add fix-linkedin-history-links implementation plan`         |
| 2        | docs | week-5-8   | `docs: fix 1 broken link in week-5-8 LinkedIn history post`              |
| 3        | docs | week-21-24 | `docs: fix 4 broken links in week-21-24 LinkedIn history post`           |
| 4        | docs | plan       | `docs(plan): mark fix-linkedin-history-links phase 1 checklist complete` |
| 5        | docs | plan       | `docs(plan): mark fix-linkedin-history-links completed`                  |

## PR Summary

| PR             | Branch                                           | Content                                       | Counted in the 1-PR estimate? | Status      |
| -------------- | ------------------------------------------------ | --------------------------------------------- | ----------------------------- | ----------- |
| Setup          | `docs/fix-linkedin-history-links-plan`           | This plan's 4 documents                       | No — standard plan-setup PR   | Not started |
| Implementation | `docs/fix-linkedin-history-links`                | 2 files, 5 edits                              | Yes                           | Not started |
| Checklist sync | `docs/fix-linkedin-history-links-checklist-sync` | Checklist update only                         | No — checklist-sync PR        | Not started |
| Archival       | `docs/fix-linkedin-history-links-archive`        | Mark plan complete, `git mv` to `plans/done/` | No — standard archival PR     | Not started |

## Progress Tracking

**Overall Progress**: 0/9 tasks completed (0%)

| Phase                               | Tasks Completed | Tasks Total | Status      |
| ----------------------------------- | --------------- | ----------- | ----------- |
| Phase 0: Plan Setup                 | 0               | 1           | Not started |
| Phase 1: Implementation PR          | 0               | 5           | Not started |
| Phase 2: Knowledge Capture/Archival | 0               | 2           | Not started |

**Last Updated**: 2026-12-26 (plan created, not yet implemented)
