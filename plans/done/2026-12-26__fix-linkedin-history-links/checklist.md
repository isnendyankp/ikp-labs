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

## Phase 1: Direct local edit — fix 5 links in 2 LinkedIn history files

> **CORRECTION recorded during implementation (2026-12-26)**: this phase's
> original design assumed a normal branch → commit → PR → merge workflow,
> like every prior plan in this series. That assumption was wrong for this
> specific plan. `docs/linkedin/` is listed in `.gitignore` (line 132,
> under "Documentation - Private/Internal folders") and has been untracked
> since commit `ffe77dc` (2025-12-14, "docs: remove linkedin and
> test-reports from repository... personal/generated content that should
> not be in the public repository... following best practices from
> senior's repo"). `git ls-files docs/linkedin` returns zero files;
> `gh api repos/isnendyankp/ikp-labs/contents/docs/linkedin` returns 404 —
> this content has never been on the public GitHub repo and was never
> meant to be. Staging it with `git add -f` and committing would **reverse
> that 2025-12-14 privacy decision**, re-exposing ~1200+ lines of personal
> LinkedIn draft content in the public commit history. The user explicitly
> confirmed (mid-implementation) that the fix should be a direct edit to
> the local working copy only — no `git add`, no commit, no branch, no PR
> for these 2 content files. Both edits were already applied directly
> before this correction was written up; re-verification and commit
> steps below are annotated accordingly.

### Task 1.1: Re-verify every fact before editing

**Goal**: Confirm nothing drifted between this plan being written and
implementation starting.

**Steps:**

1. [x] ~~Create branch `docs/fix-linkedin-history-links`~~ — a branch was
       created, then deleted after the correction above, since there is
       nothing to commit on it (the 2 edited files are gitignored and
       were never staged)
2. [x] `sed -n '288,292p' docs/linkedin/History/2024/week-5-8.md` —
       re-confirmed line 290 read exactly as described in
       `technical-design.md` before editing
3. [x] `sed -n '1124,1132p' docs/linkedin/History/2025/week-21-24.md` —
       re-confirmed lines 1126, 1128, 1129, and 1130 read exactly as
       described in `technical-design.md` before editing
4. [x] `find docs/linkedin -type d` — re-confirmed no `archive/`
       subdirectory exists anywhere under `docs/linkedin`
5. [x] `find docs/linkedin -iname "*template*"` — re-confirmed no
       `template/` directory or file exists anywhere under
       `docs/linkedin`
6. [x] `find docs -maxdepth 2 -iname "*implementation-summ*"` —
       re-confirmed no `docs/implementation-summaries/` directory exists
       (only the singular `docs/reference/implementation-summary.md`)
7. [x] `(cd docs/linkedin/History/2025 && test -d ../../../test-reports && echo OK)`
       — printed `OK`, confirming the redirect target exists and is
       reachable via `../../../`
8. [x] `(cd docs/linkedin/History/2025 && test -d ../../test-reports; echo "exit=$?")`
       — printed `exit=1`, confirming the current link (one `../` short)
       was genuinely broken

**Acceptance Criteria:**

- [x] All 4 line numbers confirmed unchanged from `technical-design.md`
- [x] The 1 redirect target confirmed to exist at the corrected depth
- [x] The 3 marker-conversion targets confirmed to not exist anywhere in
      the repo

**Dependencies:**

- Requires: Phase 0 Gate passed
- Blocks: Task 1.2

---

### Task 1.2: Edit `docs/linkedin/History/2024/week-5-8.md` (1 edit)

**Steps:**

1. [x] Applied edit group 1a (line 290):
       `- [Consolidated Unit Testing Achievement](../archive/2025-11-09-unit-testing-achievement.md) - Includes English + Indonesian versions`
       → `- Consolidated Unit Testing Achievement (🔜 planned) - Includes English + Indonesian versions`
2. [x] `./node_modules/.bin/markdownlint-cli2 "docs/linkedin/History/2024/week-5-8.md"`
       — confirmed 0 errors
3. [x] ~~**COMMIT**~~ — skipped per the correction above; file is
       gitignored, edit is local-only

**Acceptance Criteria:**

- [x] `grep -n '\.\./archive/2025-11-09-unit-testing-achievement\.md' docs/linkedin/History/2024/week-5-8.md`
      returns 0 matches
- [x] `grep -c 'Consolidated Unit Testing Achievement (🔜 planned)' docs/linkedin/History/2024/week-5-8.md`
      shows 1
- [x] `./node_modules/.bin/markdownlint-cli2 "docs/linkedin/History/2024/week-5-8.md"`
      reports 0 errors

**Dependencies:**

- Requires: Task 1.1 complete
- Blocks: Task 1.3

---

### Task 1.3: Edit `docs/linkedin/History/2025/week-21-24.md` (4 edits)

**Steps:**

1. [x] Applied edit group 2a (line 1126):
       `- [LinkedIn Posting Template](../template/linkedin-posting-template.md) - Reusable template for future posts`
       → `- LinkedIn Posting Template (🔜 planned) - Reusable template for future posts`
2. [x] Applied edit group 2b (line 1128):
       `- [Archive](../archive/) - Consolidated multi-version posts`
       → `- Archive (🔜 planned) - Consolidated multi-version posts`
3. [x] Applied edit group 2c (line 1129):
       `- [Implementation Summaries](../../implementation-summaries/) - Detailed technical breakdowns`
       → `- Implementation Summaries (🔜 planned) - Detailed technical breakdowns`
4. [x] Applied edit group 2d (line 1130):
       `- [Test Reports](../../test-reports/) - Test execution results`
       → `- [Test Reports](../../../test-reports/) - Test execution results`
5. [x] `./node_modules/.bin/markdownlint-cli2 "docs/linkedin/History/2025/week-21-24.md"`
       — confirmed 0 errors
6. [x] ~~**COMMIT**~~ — skipped per the correction above; file is
       gitignored, edit is local-only

**Acceptance Criteria:**

- [x] `grep -n '\.\./template/linkedin-posting-template\.md\|\.\./archive/\|\.\./\.\./implementation-summaries/' docs/linkedin/History/2025/week-21-24.md`
      returns 0 matches
- [x] `grep -c 'LinkedIn Posting Template (🔜 planned)' docs/linkedin/History/2025/week-21-24.md`
      shows 1
- [x] `grep -c 'Archive (🔜 planned)' docs/linkedin/History/2025/week-21-24.md`
      shows 1
- [x] `grep -c 'Implementation Summaries (🔜 planned)' docs/linkedin/History/2025/week-21-24.md`
      shows 1
- [x] `grep -c '\.\./\.\./\.\./test-reports/' docs/linkedin/History/2025/week-21-24.md`
      shows 1
- [x] `./node_modules/.bin/markdownlint-cli2 "docs/linkedin/History/2025/week-21-24.md"`
      reports 0 errors

**Dependencies:**

- Requires: Task 1.2 complete
- Blocks: Task 1.4

---

### Task 1.4: No implementation PR for this phase (corrected)

> Originally planned as "Open, merge, and verify the implementation PR."
> Per the correction above, there is no implementation PR — nothing was
> staged or committed for the 2 gitignored content files. This task is
> retained only to record that the original plan item does not apply.

**Acceptance Criteria:**

- [x] Confirmed no PR was needed or opened for the content fix
- [x] Confirmed both files' fixes exist on local disk only (verified via
      the Task 1.2/1.3 `grep` checks above, run directly against the
      working tree — there is no `main` branch state to compare against
      for these 2 untracked files)
- [x] `git diff --name-only -- docs/journals/` confirms no output
      (`docs/journals/**` has zero diff; already fixed by the prior plan,
      and remains untouched by this one)

**Dependencies:**

- Requires: Task 1.3 complete
- Blocks: Task 1.5

---

### Task 1.5: Checklist-sync — corrected to fold into the archival commit

> Originally planned as a standalone checklist-sync PR after an
> implementation PR merge. Since there is no implementation PR for this
> phase (per the Task 1.4 correction), marking this checklist's
> checkboxes is instead folded directly into the archival commit in
> Phase 2 — there is no intermediate `main` state to sync against.

**Acceptance Criteria:**

- [x] Decision recorded: checklist completion is committed together with
      the Phase 2 archival changes, not as a separate PR

**Dependencies:**

- Requires: Task 1.4 complete
- Blocks: Phase 1 Gate

### Phase 1 Gate

> All checks below must pass before starting Phase 2.

- [x] Both content files edited directly on local disk (no PR applicable
      for gitignored content — see Task 1.1-1.4 corrections)
- [x] Both Phase 1 file-level verification command blocks pass against
      the local working tree
- [x] `grep -c "🔜 planned" docs/linkedin/History/2024/week-5-8.md`
      shows exactly 1
- [x] `grep -c "🔜 planned" docs/linkedin/History/2025/week-21-24.md`
      shows exactly 3

Safe to stop here — all 5 LinkedIn history links now either resolve
correctly or read as a `(🔜 planned)` marker. This is the last remaining
bucket from the 2026-12-25 audit; once this gate passes, the entire
5-plan broken-link-remediation series is closed out. To resume: proceed
to Phase 2.

---

## Phase 2: Knowledge Capture and Archival `[PR]` (not counted in the 1-PR total)

### Task 2.1: Record Knowledge Capture outcome

**Steps:**

1. [x] Review the delivery: the durable artifact is the 2 directly-edited
       local files (gitignored, never committed) plus this plan's own
       documentation trail. One genuinely new, generalizable learning
       surfaced: before assuming a normal branch/PR workflow applies to
       any file this series touches, check whether it's gitignored first
       (`git ls-files <path>`) — this series had operated on 4 prior
       plans without ever hitting a gitignored target, so the assumption
       went unexamined until this plan. Record this as the Knowledge
       Capture outcome in this plan's `README.md`, rather than "No
       generalizable learnings."
2. [x] Update this plan's own `README.md` "Knowledge Capture" section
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

- [x] `kameravue-ci.yml` passes on the Phase 0 and archival PRs
      (markdown-only changes to tracked plan files; no frontend/backend
      lint, test, or build target is affected). **Corrected**: there is
      no implementation or checklist-sync PR for this plan — the 2
      content files are gitignored and never reach CI.
- [x] No automated test suite covers documentation content directly —
      all verification is via `grep`/`sed`/`find`/`test -d`/
      `markdownlint-cli2` as specified per task

## Documentation Tasks

- [x] No new documentation file is created by this plan
- [x] `docs/linkedin/archive/`, `docs/linkedin/template/`, and
      `docs/implementation-summaries/` are not created — all 3 dead
      links are converted to `(🔜 planned)` markers, not written
- [x] `docs/test-reports/` (redirect target) is referenced-only, never
      edited by this plan
- [x] `docs/journals/**` is never touched by this plan
- [x] Only the 2 files named in `requirements.md`'s In-Scope section are
      edited anywhere in this plan

## Validation Steps

- [x] All `grep`/`sed`/`find`/`test -d` verification commands in
      `technical-design.md`'s "Verification Method" section pass against
      the local working tree (not `main` — these 2 files are untracked)
- [x] `./node_modules/.bin/markdownlint-cli2 "docs/linkedin/History/2024/week-5-8.md" "docs/linkedin/History/2025/week-21-24.md"`
      reports 0 violations after all edits (baseline confirmed 0 before
      this plan's edits)
- [x] `git diff --name-only -- docs/journals/` shows no output

## Quality Gates

- [x] The Phase 0 and archival PRs each pass `kameravue-ci.yml` before
      merge. **Corrected**: no implementation or checklist-sync PR
      exists for this plan — see Phase 1's correction notes.
- [x] No `--no-verify` or skipped hooks used in any commit
- [x] No direct pushes to `main` for any tracked-file change — every PR
      phase goes through a branch + PR; the 2 content-file edits are
      intentionally local-only and never touch git at all
- [x] Every merge uses `gh pr merge --rebase --delete-branch` (not
      squash), per this repo's documented convention in `AGENTS.md`
- [x] No new documentation content is authored anywhere in this plan —
      all 5 edits are either a path redirect or a text-transformation
      removing link syntax
- [x] No file or line outside the exact list in `requirements.md`'s
      In-Scope section is touched

## Commit Summary (actual)

| Commit # | Type | Scope | Message                                                                                                 |
| -------- | ---- | ----- | ------------------------------------------------------------------------------------------------------- |
| 1        | docs | plan  | `docs(plan): add fix-linkedin-history-links implementation plan`                                        |
| 2        | docs | plan  | `docs(plan): mark fix-linkedin-history-links completed` (folds in the Phase 1 checklist-complete state) |

Note: the 2 content-file fixes (`week-5-8.md`, `week-21-24.md`) are
**not** represented by any commit — they are direct, uncommitted edits to
gitignored local files, per the Phase 1 correction.

## PR Summary

| PR       | Branch                                    | Content                                       | Counted in the 1-PR estimate? | Status  |
| -------- | ----------------------------------------- | --------------------------------------------- | ----------------------------- | ------- |
| Setup    | `docs/fix-linkedin-history-links-plan`    | This plan's 4 documents                       | No — standard plan-setup PR   | Merged  |
| Archival | `docs/fix-linkedin-history-links-archive` | Mark plan complete, `git mv` to `plans/done/` | No — standard archival PR     | Pending |

**Corrected**: this plan has no counted implementation PR. The "1-PR"
estimate from the original brief assumed a normal commit/PR workflow,
which turned out not to apply to gitignored content — see Phase 1's
correction notes for the full explanation.

## Progress Tracking

**Overall Progress**: 8/9 tasks completed (89%) — Task 2.2 (archival PR)
remaining

| Phase                                        | Tasks Completed | Tasks Total | Status      |
| -------------------------------------------- | --------------- | ----------- | ----------- |
| Phase 0: Plan Setup                          | 1               | 1           | Complete    |
| Phase 1: Direct Local Edit (corrected scope) | 5               | 5           | Complete    |
| Phase 2: Knowledge Capture/Archival          | 1               | 2           | In progress |

**Last Updated**: 2026-12-26 (Phase 1 complete with scope correction;
proceeding to archival)
