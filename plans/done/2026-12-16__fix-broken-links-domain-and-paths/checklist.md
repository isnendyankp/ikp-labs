# Checklist: Fix Broken Links (Domain Migration and Relative-Path Bugs)

## Status Legend

- [ ] Not started
- [x] Completed

---

## Phase 0: Plan Setup `[PR]` (not counted in the 3-PR total)

### Task 0.1: Create and commit the plan documents

**Steps:**

1. [x] Create branch `docs/fix-broken-links-domain-and-paths-plan`
2. [x] `git add plans/in-progress/2026-12-16__fix-broken-links-domain-and-paths/`
3. [x] **COMMIT**: `docs(plan): add fix-broken-links-domain-and-paths implementation plan`
4. [x] Push branch, open PR, merge via `gh pr merge --rebase --delete-branch`
       once `kameravue-ci.yml` passes
5. [x] `git checkout main && git pull origin main`

**Acceptance Criteria:**

- [x] All 4 plan documents exist under
      `plans/in-progress/2026-12-16__fix-broken-links-domain-and-paths/`
      on `main`
- [x] PR merged to `main`

**Verification:**

```bash
test -d plans/in-progress/2026-12-16__fix-broken-links-domain-and-paths
ls plans/in-progress/2026-12-16__fix-broken-links-domain-and-paths/
# expect: README.md requirements.md technical-design.md checklist.md
```

### Phase 0 Gate

> All checks below must pass before starting Phase 1.

- [x] `test -d plans/in-progress/2026-12-16__fix-broken-links-domain-and-paths`
      succeeds on `main`
- [x] All 4 files present in that directory on `main`

Safe to stop here — plan is committed and on `main`, no implementation
changes yet.

---

## Phase 1: PR-A — Finish the Domain Migration

### Task 1.1: Re-verify every fact before editing

**Goal**: Confirm nothing drifted between this plan being written and
implementation starting.

**Steps:**

1. [x] Create branch `docs/finish-kameravue-domain-migration`
2. [x] `grep -n "kameravue\.com" ROADMAP.md SECURITY.md deployment/README.md deployment/deployment-guide.md`
       — re-confirm all line numbers match `technical-design.md`'s PR-A
       section exactly
3. [x] `curl -s -o /dev/null -w "%{http_code}\n" https://kameravue.vercel.app/`
       — re-confirm it returns `200`
4. [x] `curl -s -o /dev/null -w "%{http_code}\n" https://kameravue.com/`
       — re-confirm it fails to resolve (dead)

**Acceptance Criteria:**

- [x] All line numbers confirmed unchanged from `technical-design.md`
- [x] `kameravue.vercel.app` confirmed live, `kameravue.com` confirmed
      dead, at implementation time

**Dependencies:**

- Requires: Phase 0 Gate passed

---

### Task 1.2: Edit `ROADMAP.md` and `SECURITY.md` (4 edits)

**Steps:**

1. [x] Apply the 2 `ROADMAP.md` edits (lines 9, 83) from
       `technical-design.md`
2. [x] Apply the 2 `SECURITY.md` edits (lines 16, 69) from
       `technical-design.md`
3. [x] **COMMIT**: `docs: repoint ROADMAP and SECURITY links to kameravue.vercel.app`

**Acceptance Criteria:**

- [x] `grep -n "kameravue\.com" ROADMAP.md SECURITY.md` returns zero
      matches
- [x] `grep -c "kameravue.vercel.app" ROADMAP.md` returns `2`;
      `grep -c "kameravue.vercel.app" SECURITY.md` returns `2`

**Dependencies:**

- Requires: Task 1.1 complete
- Blocks: Task 1.3

---

### Task 1.3: Edit `deployment/README.md` (4 edits) — CORRECTION: local-only, not part of PR-A

> **Correction recorded during implementation (2026-12-17)**: `deployment/`
> is entirely covered by `.gitignore:150` (`deployment/` — "Personal
> notes and server info, Contains sensitive server information").
> `git ls-files deployment/` returns nothing — this file was never
> tracked or pushed to GitHub, so it cannot be "fixed" via a public PR,
> and must not be force-added (`git add -f`) since that would push a
> file the repo owner deliberately excluded for containing sensitive
> server info. The edits below were still applied directly to the local
> working copy for the user's own reference accuracy, but they are
> **not committed, not part of PR-A, and not gated on CI**.

**Steps:**

1. [x] Apply the line 7 intro-sentence wording fix (Resolved Decision A5)
2. [x] Apply the lines 9-10 Frontend/Backend edits
3. [x] Remove the line 20 `Domain` table row (Resolved Decision A2)
4. [x] ~~**COMMIT**~~ — skipped; file is gitignored, edits are local-only

**Acceptance Criteria:**

- [x] `grep -n "kameravue\.com" deployment/README.md` returns zero
      matches (verified on local disk, not on `main` — file isn't
      tracked)
- [x] `grep -n "| Domain |" deployment/README.md` returns zero matches
- [x] The Server Information table has exactly 4 rows (`Provider`, `OS`,
      `Specs`, `Region`)

**Dependencies:**

- Requires: Task 1.2 complete
- Blocks: Task 1.4

---

### Task 1.4: Edit `deployment/deployment-guide.md` (annotate + disclaimer + live-verification fix) — CORRECTION: local-only, not part of PR-A

> Same correction as Task 1.3 — `deployment/deployment-guide.md` is also
> gitignored and untracked. Edits applied locally only; not committed.

**Steps:**

1. [x] Annotate line 12's `**Domain**:` line (historical marker)
2. [x] Insert the new historical-context disclaimer immediately after
       line 12
3. [x] Apply the lines 362-363 Test-URLs fix
4. [x] Verify the 11 other `kameravue.com`/`api.kameravue.com`
       occurrences (nginx/certbot/CORS code blocks) are byte-for-byte
       unchanged
5. [x] ~~**COMMIT**~~ — skipped; file is gitignored, edits are local-only

**Acceptance Criteria:**

- [x] `grep -n '<https://kameravue\.com>\|<https://api\.kameravue\.com>' deployment/deployment-guide.md`
      returns zero matches
- [x] The new disclaimer paragraph is present via
      `grep -n "Historical note" deployment/deployment-guide.md`

**Dependencies:**

- Requires: Task 1.3 complete
- Blocks: Task 1.5

---

### Task 1.5: Open, merge, and verify PR-A (scope corrected: 2 files, not 4)

**Steps:**

1. [x] Push branch `docs/finish-kameravue-domain-migration`
2. [x] `gh pr create` describing the domain-migration completion for
       the 2 git-tracked files (`ROADMAP.md`, `SECURITY.md`) — the
       2 `deployment/` files are explicitly out of the PR per the
       Task 1.3/1.4 correction above
3. [x] Merge via `gh pr merge --rebase --delete-branch` once
       `kameravue-ci.yml` passes
4. [x] `git checkout main && git pull origin main`
5. [x] Re-run Tasks 1.2-1.4's verification commands against `main` —
       pass for `ROADMAP.md`/`SECURITY.md`; `deployment/` files verified
       on local disk only (expected, not a regression)
6. [x] Mark Tasks 1.1-1.5 `[x]` in this checklist and commit the update

**Acceptance Criteria:**

- [x] PR merged to `main`
- [x] All Phase 1 verification commands pass on `main` (for the 2
      tracked files)

### Phase 1 Gate

- [x] PR merged to `main`
- [x] `grep -rn "kameravue\.com" ROADMAP.md SECURITY.md` returns zero
      matches on `main`
- [x] `deployment/README.md` and `deployment/deployment-guide.md`
      confirmed fixed on local disk (not committed — gitignored,
      sensitive-info file by design)
- [x] `git diff` against the pre-Phase-1 commit touches only
      `ROADMAP.md`, `SECURITY.md`

Safe to stop here — the domain migration from `fix-stale-deployment-docs`
is now fully complete across every _git-tracked_ file the audit found;
the 2 gitignored local-only deployment files were also corrected on disk
for the user's own reference, outside of git.

---

## Phase 2: PR-B1 — Fix the Relative-Path Depth Bug (9 files)

### Task 2.1: Re-verify every fact before editing

**Steps:**

1. [x] Create branch `docs/fix-relative-path-depth-bug`
2. [x] Re-confirm all 20 line numbers across the 9 files listed in
       `technical-design.md`'s PR-B1 section via `grep -n`/`sed -n`
3. [x] Re-confirm all 7 new link targets exist:
       `test -f apps/kameravue-fe/README.md`,
       `test -d apps/kameravue-fe/docs`, `test -d apps/kameravue-be/docs`,
       `test -f docs/reference/README.md`,
       `test -d apps/kameravue-fe-e2e`, `test -d apps/kameravue-be-e2e`,
       `test -f docs/how-to/run-e2e-tests.md`

**Acceptance Criteria:**

- [x] All line numbers confirmed unchanged from `technical-design.md`
- [x] All 7 `test` commands exit `0`

**Dependencies:**

- Requires: Phase 1 Gate passed

---

### Task 2.2: Edit the 2 app-root READMEs

**Steps:**

1. [x] Apply the 3 `apps/kameravue-be/README.md` edits (lines 233, 242, 243)
2. [x] Apply the 2 `apps/kameravue-fe/README.md` edits (lines 269-270)
3. [x] **COMMIT**: `docs: fix relative path depth in app-root readmes`

**Acceptance Criteria:**

- [x] `grep -n "\.\./frontend/\|\.\./backend/" apps/kameravue-be/README.md apps/kameravue-fe/README.md`
      returns zero matches
- [x] `grep -n "^- \[deployment/deployment-guide.md\](\.\./\.\./deployment/deployment-guide.md)" apps/kameravue-be/README.md`
      matches

**Dependencies:**

- Requires: Task 2.1 complete
- Blocks: Task 2.3

---

### Task 2.3: Edit the 2 nested `docs/README.md` files and `FRONTEND_PLAN.md`

**Steps:**

1. [x] Apply the 3 `apps/kameravue-be/docs/README.md` edits (lines
       173-175)
2. [x] Apply the 3 `apps/kameravue-fe/docs/README.md` edits (lines
       65-67)
3. [x] Apply the 4 `apps/kameravue-fe/docs/FRONTEND_PLAN.md` edits
       (lines 839-842)
4. [x] **COMMIT**: `docs: fix relative path depth in nested docs readmes and frontend plan`

**Acceptance Criteria:**

- [x] `grep -rn "frontend/docs\|backend/docs" apps/kameravue-be/docs/README.md apps/kameravue-fe/docs/README.md apps/kameravue-fe/docs/FRONTEND_PLAN.md`
      returns zero matches
- [x] `grep -c "\.\./\.\./\.\./README.md" apps/kameravue-be/docs/README.md apps/kameravue-fe/docs/README.md apps/kameravue-fe/docs/FRONTEND_PLAN.md`
      shows `1` in each file

**Dependencies:**

- Requires: Task 2.2 complete
- Blocks: Task 2.4

---

### Task 2.4: Edit root `README.md` and `specs/README.md`

**Steps:**

1. [x] Apply the root `README.md` line 390 edit
2. [x] Apply the 3 `specs/README.md` edits (lines 67-69)
3. [x] **COMMIT**: `docs: repoint readme and specs readme links to existing targets`

**Acceptance Criteria:**

- [x] `grep -n "project-structure.md" README.md` returns zero matches
- [x] `grep -n "\.\./tests/" specs/README.md` returns zero matches
- [x] `grep -n "apps/kameravue-fe-e2e\|apps/kameravue-be-e2e" specs/README.md`
      shows both targets present

**Dependencies:**

- Requires: Task 2.3 complete
- Blocks: Task 2.5

---

### Task 2.5: Open, merge, and verify PR-B1

**Steps:**

1. [x] Push branch `docs/fix-relative-path-depth-bug`
2. [x] `gh pr create` describing the 9-file depth-bug fix, citing
       Resolved Decision B1's per-link depth calculation, linking this
       plan
3. [x] Merge via `gh pr merge --rebase --delete-branch` once
       `kameravue-ci.yml` passes
4. [x] `git checkout main && git pull origin main`
5. [x] Re-run Tasks 2.2-2.4's verification commands against `main` — all
       must pass identically
6. [x] Mark Tasks 2.1-2.5 `[x]` in this checklist and commit the update

**Acceptance Criteria:**

- [x] PR merged to `main`
- [x] All Phase 2 verification commands pass on `main`

### Phase 2 Gate

- [x] PR merged to `main`
- [x] Zero remaining `frontend/README\|backend/README\|frontend/docs\|backend/docs`
      references in any of the 9 files on `main`
- [x] `git diff` against the pre-Phase-2 commit touches exactly the 9
      files listed in `technical-design.md`'s PR-B1 section

Safe to stop here — every link affected by the directory-depth bug now
resolves.

---

## Phase 3: PR-B2 — Fix Missing `tests/` Prefix on E2E Spec-File Links (2 files)

### Task 3.1: Re-verify every fact before editing

**Steps:**

1. [x] Create branch `docs/fix-e2e-spec-file-link-paths`
2. [x] Re-confirm all 23 spec-file line numbers (16 + 7) and all 8
       related-doc line numbers (4 + 4) via `grep -n`
3. [x] `find . -iname "*registration-with-tracker*"` — re-confirm zero
       results (file still doesn't exist)
4. [x] Re-confirm all 23 target spec files exist — 15 fe-e2e files
       directly under `apps/kameravue-fe-e2e/tests/`, but all 7 be-e2e
       files are one level deeper, under `apps/kameravue-be-e2e/tests/api/`
       (see correction note on Task 3.3)
5. [x] Re-confirm `apps/kameravue-be-e2e/README.md`,
       `apps/kameravue-fe-e2e/README.md`, and `specs/README.md` exist
       (the 3 cross-link targets)

**Acceptance Criteria:**

- [x] All line numbers confirmed unchanged from `technical-design.md`
- [x] `find . -iname "*registration-with-tracker*"` returns zero results
- [x] All 23 spec files confirmed present (15 at `tests/`, 7 at
      `tests/api/`)

**Dependencies:**

- Requires: Phase 2 Gate passed

---

### Task 3.2: Edit `apps/kameravue-fe-e2e/README.md`

**Steps:**

1. [x] Add the `tests/` prefix to all 15 spec-file links (lines 65, 74,
       88, 96, 147, 157, 167, 175, 184, 193, 204, 214, 223, 233, 238)
2. [x] Remove the `registration-with-tracker.spec.ts` entry entirely
       (lines 82-87 inclusive)
3. [x] Fix the 4 related-documentation links (lines 483, 484, 485, 538)
4. [x] **COMMIT**: `docs: fix spec file links and related docs in frontend e2e readme`

**Acceptance Criteria:**

- [x] All 15 target spec-file links now carry a `tests/` prefix
      (confirmed present among the 20 total `tests/.*\.spec\.ts`
      matches — the other 5 are pre-existing, already-correct CLI
      example lines)
- [x] `grep -n "registration-with-tracker" apps/kameravue-fe-e2e/README.md`
      returns zero matches
- [x] `grep -n "\.\./api/README\|\.\./gherkin/README\|^.*\]\(\.\./README\.md\)"
apps/kameravue-fe-e2e/README.md` returns zero matches

**Dependencies:**

- Requires: Task 3.1 complete
- Blocks: Task 3.3

---

### Task 3.3: Edit `apps/kameravue-be-e2e/README.md`

> **Correction recorded during implementation (2026-12-17)**: the plan
> assumed be-e2e spec files sit directly under `tests/`, matching the
> fe-e2e layout. They actually sit one level deeper, under
> `tests/api/` (confirmed via `find apps/kameravue-be-e2e -iname
"*.spec.ts"`). The prefix added below is `tests/api/`, not `tests/`.

**Steps:**

1. [x] Add the `tests/api/` prefix (not `tests/`) to all 7 spec-file
       links (lines 52, 62, 73, 86, 97, 108, 118)
2. [x] Fix the 4 related-documentation links (lines 478, 479, 480, 533)
3. [x] **COMMIT**: `docs: fix spec file links and related docs in backend e2e readme`

**Acceptance Criteria:**

- [x] `grep -c "tests/api/.*\.api\.spec\.ts" apps/kameravue-be-e2e/README.md`
      shows `9` (7 target edits + 2 pre-existing, already-correct CLI
      example lines)
- [x] `grep -n "\.\./e2e/README\|\.\./gherkin/README\|^.*\]\(\.\./README\.md\)"
apps/kameravue-be-e2e/README.md` returns zero matches
- [x] `grep -n "docs/how-to/api-testing.md" apps/kameravue-be-e2e/README.md`
      still matches (confirms this already-correct link was left
      untouched)

**Dependencies:**

- Requires: Task 3.2 complete
- Blocks: Task 3.4

---

### Task 3.4: Open, merge, and verify PR-B2

**Steps:**

1. [x] Push branch `docs/fix-e2e-spec-file-link-paths`
2. [x] `gh pr create` describing the 31-link `tests/`/`tests/api/`-prefix
       fix across both E2E READMEs, citing Resolved Decision B4 for the
       removed entry, linking this plan
3. [x] Merge via `gh pr merge --rebase --delete-branch` once
       `kameravue-ci.yml` passes
4. [x] `git checkout main && git pull origin main`
5. [x] Re-run Tasks 3.2-3.3's verification commands against `main` — all
       pass
6. [x] Mark Tasks 3.1-3.4 `[x]` in this checklist and commit the update

**Acceptance Criteria:**

- [x] PR merged to `main`
- [x] All Phase 3 verification commands pass on `main`

### Phase 3 Gate

- [ ] PR merged to `main`
- [ ] All 3 counted implementation PRs (PR-A, PR-B1, PR-B2) are merged
      to `main`
- [ ] `git diff` against the pre-Phase-3 commit touches exactly
      `apps/kameravue-fe-e2e/README.md` and `apps/kameravue-be-e2e/README.md`

Safe to stop here — all 3 implementation PRs are merged; every link this
plan's scope covers now resolves.

---

## Phase 4: Knowledge Capture and Archival `[PR]` (not counted in the 3-PR total)

### Task 4.1: Record Knowledge Capture outcome

**Steps:**

1. [ ] Review the delivery: the durable artifacts are the 3 merged
       documentation PRs (already in their permanent home on `main`);
       no separate write-up is needed beyond this plan's own
       `README.md`/`requirements.md`, which already record the deferred
       items (Part C, `apps/kameravue-be/README.md:235`) as
       explicitly-not-silently-dropped follow-ups
2. [ ] Update this plan's own `README.md` status line

**Dependencies:**

- Requires: Phase 3 Gate passed

---

### Task 4.2: Archive this plan to `plans/done/`

**Steps:**

1. [ ] Update this plan's own `README.md` status to `✅ COMPLETED` with
       a completion date
2. [ ] `git mv plans/in-progress/2026-12-16__fix-broken-links-domain-and-paths/ plans/done/2026-12-16__fix-broken-links-domain-and-paths/`
3. [ ] Add this plan's own leaf to `plans/README.md`'s "Done (Archived)"
       tree (re-run `ls plans/done/ | wc -l` first to confirm no drift,
       then add the one new entry, flipping the previous last entry's
       `└──` to `├──`)
4. [ ] Update `plans/README.md`'s Quick Stats `**Completed Projects**`
       count by +1, with a new bullet for this plan
5. [ ] **COMMIT**: `docs(plan): mark fix-broken-links-domain-and-paths completed`
6. [ ] Push and merge via PR (archival PR, not counted in the 3-PR
       total), using `gh pr merge --rebase --delete-branch`

**Acceptance Criteria:**

- [ ] `test -d plans/done/2026-12-16__fix-broken-links-domain-and-paths`
      succeeds
- [ ] `test -d plans/in-progress/2026-12-16__fix-broken-links-domain-and-paths`
      fails
- [ ] `plans/README.md`'s Done tree and Quick Stats both include this
      plan's entry

**Dependencies:**

- Requires: Task 4.1 complete

### Phase 4 Gate

- [ ] Plan folder moved to `plans/done/` via `git mv`
- [ ] `plans/README.md` reflects this plan's own completion
- [ ] Archival PR merged to `main`

Safe to stop here — plan is fully executed, verified, and archived.

---

## Testing Requirements

- [ ] `kameravue-ci.yml` passes on all 3 implementation PRs plus the
      Phase 0 and archival PRs (markdown-only changes; no
      frontend/backend lint, test, or build target is expected to be
      affected, but CI must still be green before merge)
- [ ] Manual: `curl -s -o /dev/null -w "%{http_code}\n" https://kameravue.vercel.app/`
      returns `200` at PR-A verification time

## Documentation Tasks

- [ ] No `docs/` files other than `docs/reference/README.md`'s existing
      content being _linked to_ (not edited) are touched by this plan
- [ ] No new documentation files are created — this plan only edits
      existing content and removes one stale entry

## Validation Steps

- [ ] All `grep`/`test` verification commands in
      `technical-design.md`'s "Verification Method" section pass on
      `main` after all 3 PRs merge
- [ ] `npx markdownlint-cli2 "ROADMAP.md" "SECURITY.md" "deployment/README.md" "deployment/deployment-guide.md" "apps/kameravue-be/README.md" "apps/kameravue-fe/README.md" "apps/kameravue-be/docs/README.md" "apps/kameravue-fe/docs/README.md" "apps/kameravue-fe/docs/FRONTEND_PLAN.md" "README.md" "specs/README.md" "apps/kameravue-fe-e2e/README.md" "apps/kameravue-be-e2e/README.md"`
      reports zero new violations after all edits

## Quality Gates

- [ ] Every implementation PR passes `kameravue-ci.yml` before merge
- [ ] No `--no-verify` or skipped hooks used in any commit
- [ ] No direct pushes to `main` — every PR phase goes through a branch + PR
- [ ] Every merge uses `gh pr merge --rebase --delete-branch` (not
      squash), per this repo's documented convention in `AGENTS.md`
- [ ] No mention of "phishing," "Hostinger," or "Namecheap" in any
      public-facing file touched by PR-A, per Resolved Decision A3
- [ ] `deployment/deployment-guide.md`'s nginx/certbot/CORS code blocks
      remain byte-for-byte unchanged outside the 2 lines explicitly
      fixed, per Resolved Decision A4

## Commit Summary (planned)

| Commit # | Type | Scope            | Message                                                                      |
| -------- | ---- | ---------------- | ---------------------------------------------------------------------------- |
| 1        | docs | plan             | `docs(plan): add fix-broken-links-domain-and-paths implementation plan`      |
| 2        | docs | roadmap/security | `docs: repoint ROADMAP and SECURITY links to kameravue.vercel.app`           |
| 3        | docs | deployment       | `docs: repoint deployment/README.md to vercel.app and drop dead domain row`  |
| 4        | docs | deployment       | `docs: annotate deployment-guide.md historical setup and fix live test urls` |
| 5        | docs | app readmes      | `docs: fix relative path depth in app-root readmes`                          |
| 6        | docs | app docs         | `docs: fix relative path depth in nested docs readmes and frontend plan`     |
| 7        | docs | readme/specs     | `docs: repoint readme and specs readme links to existing targets`            |
| 8        | docs | fe-e2e           | `docs: fix spec file links and related docs in frontend e2e readme`          |
| 9        | docs | be-e2e           | `docs: fix spec file links and related docs in backend e2e readme`           |
| 10       | docs | plan             | `docs(plan): mark fix-broken-links-domain-and-paths completed`               |

## PR Summary

| PR       | Branch                                        | Content                                                             | Counted in the 3-PR estimate? | Status      |
| -------- | --------------------------------------------- | ------------------------------------------------------------------- | ----------------------------- | ----------- |
| Setup    | `docs/fix-broken-links-domain-and-paths-plan` | This plan's 4 documents                                             | No — standard plan-setup PR   | Not started |
| PR-A     | `docs/finish-kameravue-domain-migration`      | 4 files: domain migration completion                                | Yes                           | Not started |
| PR-B1    | `docs/fix-relative-path-depth-bug`            | 9 files: relative-path depth bug + 2 trivial related-target fixes   | Yes                           | Not started |
| PR-B2    | `docs/fix-e2e-spec-file-link-paths`           | 2 files: 23 `tests/`-prefix fixes + 8 related-doc fixes + 1 removal | Yes                           | Not started |
| Archival | (its own small PR)                            | Mark plan complete, `git mv` to `plans/done/`                       | No — standard archival PR     | Not started |

## Progress Tracking

**Overall Progress**: 0/19 tasks completed (0%)

| Phase                                          | Tasks Completed | Tasks Total | Status      |
| ---------------------------------------------- | --------------- | ----------- | ----------- |
| Phase 0: Plan Setup                            | 0               | 1           | Not started |
| Phase 1: PR-A — Domain Migration               | 0               | 5           | Not started |
| Phase 2: PR-B1 — Relative-Path Depth Bug       | 0               | 5           | Not started |
| Phase 3: PR-B2 — E2E Spec-File `tests/` Prefix | 0               | 4           | Not started |
| Phase 4: Knowledge Capture/Archival            | 0               | 2           | Not started |

**Last Updated**: 2026-12-16 (plan created, not yet implemented)
