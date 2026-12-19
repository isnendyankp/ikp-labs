# Checklist: Fix Broken Links (Part C1 and Part C2)

## Status Legend

- [ ] Not started
- [x] Completed

---

## Phase 0: Plan Setup `[PR]` (not counted in the 4-PR total)

### Task 0.1: Create and commit the plan documents, run post-write grill-me

**Steps:**

1. [ ] Create branch `docs/fix-broken-links-part-c1-c2-plan`
2. [ ] `git add plans/in-progress/2026-12-19__fix-broken-links-part-c1-c2/`
3. [ ] Run the post-write grill-me pass: re-read all 4 plan documents end to
       end, checking for ambiguity, contradictions, unsupported assumptions,
       and whether a developer unfamiliar with this codebase could execute
       every task without further research. Record the outcome as a one-line
       note appended to this task (e.g., "post-write grill-me: no
       contradictions found, all file paths independently verified").
4. [ ] **COMMIT**: `docs(plan): add fix-broken-links-part-c1-c2 implementation plan`
5. [ ] Push branch, open PR, merge via `gh pr merge --rebase --delete-branch`
       once `kameravue-ci.yml` passes
6. [ ] `git checkout main && git pull origin main`

**Acceptance Criteria:**

- [ ] All 4 plan documents exist under
      `plans/in-progress/2026-12-19__fix-broken-links-part-c1-c2/` on `main`
- [ ] Post-write grill-me outcome recorded (no open contradictions)
- [ ] PR merged to `main`

**Verification:**

```bash
test -d plans/in-progress/2026-12-19__fix-broken-links-part-c1-c2
ls plans/in-progress/2026-12-19__fix-broken-links-part-c1-c2/
# expect: README.md requirements.md technical-design.md checklist.md
```

### Phase 0 Gate

> All checks below must pass before starting Phase 1.

- [ ] `test -d plans/in-progress/2026-12-19__fix-broken-links-part-c1-c2`
      succeeds on `main`
- [ ] All 4 files present in that directory on `main`

Safe to stop here — plan is committed and on `main`, no implementation changes
yet. To resume: re-run the verification command above.

---

## Phase 1: PR-C1 — Fix 3 Miscategorized Files

### Task 1.1: Re-verify every fact before editing

**Goal**: Confirm nothing drifted between this plan being written and
implementation starting.

**Steps:**

1. [ ] Create branch `docs/fix-c1-miscategorized-links`
2. [ ] `grep -n "backend/ikp-labs-api\|com/registrationform/api\|Running com.registrationform" docs/explanation/unit-test-java-guide.md`
       — re-confirm all 7 occurrences (lines 222, 224, 230, 237, 372, 393, 806)
       match `technical-design.md`'s PR-C1 section exactly
3. [ ] `grep -n "playwright.config.ts\|tests/e2e/demo-video-recording.spec.ts\|tests/e2e/demo-screenshot-capture.spec.ts" docs/explanation/video-screenshot-guide.md`
       — re-confirm lines 261, 306, 321 still read as described, and lines
       554-555 are still the untouched C3 targets
4. [ ] `grep -n "tests/e2e/auth-flow.spec.ts" docs/how-to/implement-protected-routes.md`
       — re-confirm line 210 still reads as described
5. [ ] Re-confirm all 5 new link targets exist:
       `test -f apps/kameravue-be/ikp-labs-api/src/test/java/com/ikplabs/api/service/AuthServiceTest.java`,
       `test -d apps/kameravue-be/ikp-labs-api`,
       `test -f apps/kameravue-fe-e2e/playwright.config.ts`,
       `test -f apps/kameravue-fe-e2e/tests/demo-video-recording.spec.ts`,
       `test -f apps/kameravue-fe-e2e/tests/demo-screenshot-capture.spec.ts`,
       `test -f apps/kameravue-fe-e2e/tests/auth-flow.spec.ts`

**Acceptance Criteria:**

- [ ] All line numbers confirmed unchanged from `technical-design.md`
- [ ] All `test` commands exit `0`

**Dependencies:**

- Requires: Phase 0 Gate passed

---

### Task 1.2: Edit `docs/explanation/unit-test-java-guide.md` (6 edits)

**Steps:**

1. [ ] Apply the file-structure code-block edit (lines 222, 224, 230)
2. [ ] Apply the `AuthServiceTest.java` link edit (line 237)
3. [ ] Apply both "Running com.registrationform..." edits (lines 372, 393)
4. [ ] Apply the `cd backend/ikp-labs-api` edit (line 806)
5. [ ] **COMMIT**: `docs: update unit-test-java-guide to current Nx package and folder names`

**Acceptance Criteria:**

- [ ] `grep -n "backend/ikp-labs-api\|com/registrationform/api\|Running com.registrationform" docs/explanation/unit-test-java-guide.md`
      returns zero matches
- [ ] `grep -c "apps/kameravue-be/ikp-labs-api\|com/ikplabs/api\|com\.ikplabs\.api" docs/explanation/unit-test-java-guide.md`
      shows at least 7 matches

**Dependencies:**

- Requires: Task 1.1 complete
- Blocks: Task 1.3

---

### Task 1.3: Edit `docs/explanation/video-screenshot-guide.md` (3 edits)

**Steps:**

1. [ ] Apply the line 261 `playwright.config.ts` link edit
2. [ ] Apply the line 306 `demo-video-recording.spec.ts` link edit
3. [ ] Apply the line 321 `demo-screenshot-capture.spec.ts` link edit
4. [ ] **COMMIT**: `docs: fix e2e-test-file link paths in video-screenshot-guide`

**Acceptance Criteria:**

- [ ] `grep -c "apps/kameravue-fe-e2e" docs/explanation/video-screenshot-guide.md`
      shows `3`
- [ ] `grep -n "e2e-testing-guide.md\|mcp-playwright-setup.md" docs/explanation/video-screenshot-guide.md`
      still shows exactly 2 matches (lines 554-555, confirmed untouched)

**Dependencies:**

- Requires: Task 1.2 complete
- Blocks: Task 1.4

---

### Task 1.4: Edit `docs/how-to/implement-protected-routes.md` (1 edit)

**Steps:**

1. [ ] Apply the line 210 `auth-flow.spec.ts` link edit
2. [ ] **COMMIT**: `docs: fix e2e auth-flow test link path in implement-protected-routes`

**Acceptance Criteria:**

- [ ] `grep -n "apps/kameravue-fe-e2e/tests/auth-flow.spec.ts" docs/how-to/implement-protected-routes.md`
      matches once
- [ ] `grep -n "\]\(\.\./\.\./tests/e2e/auth-flow\.spec\.ts\)" docs/how-to/implement-protected-routes.md`
      returns zero matches

**Dependencies:**

- Requires: Task 1.3 complete
- Blocks: Task 1.5

---

### Task 1.5: Open, merge, and verify PR-C1

**Steps:**

1. [ ] Push branch `docs/fix-c1-miscategorized-links`
2. [ ] `gh pr create` describing the 3-file, 10-edit path/staleness fix, citing
       this plan and `requirements.md`'s Part C1 scope
3. [ ] Merge via `gh pr merge --rebase --delete-branch` once
       `kameravue-ci.yml` passes
4. [ ] `git checkout main && git pull origin main`
5. [ ] Re-run Tasks 1.2-1.4's verification commands against `main` — all must
       pass
6. [ ] Mark Tasks 1.1-1.5 `[x]` in this checklist and commit the update

**Acceptance Criteria:**

- [ ] PR merged to `main`
- [ ] All Phase 1 verification commands pass on `main`

### Phase 1 Gate

- [ ] PR merged to `main`
- [ ] All 3 Phase 1 verification command blocks pass on `main`
- [ ] `git diff` against the pre-Phase-1 commit touches only
      `docs/explanation/unit-test-java-guide.md`,
      `docs/explanation/video-screenshot-guide.md`,
      `docs/how-to/implement-protected-routes.md`

Safe to stop here — all 3 miscategorized files now resolve correctly; no new
docs exist yet. To resume: re-run the Phase 1 verification commands, then
proceed to Phase 2.

---

## Phase 2: PR-C2a — Write `docs/how-to/upload-photos.md`

### Task 2.1: Re-verify every fact before writing

**Steps:**

1. [ ] Create branch `docs/add-upload-photos-guide`
2. [ ] `grep -n "upload-photos.md" docs/how-to/sort-gallery-photos.md` —
       re-confirm line 203 still reads exactly as described and needs no edit
3. [ ] `test -f docs/how-to/upload-photos.md` — re-confirm it still does not
       exist
4. [ ] Re-read `apps/kameravue-fe/src/components/gallery/PhotoUploadForm.tsx`,
       `apps/kameravue-fe/src/components/gallery/FABUpload.tsx`,
       `apps/kameravue-fe/src/app/gallery/upload/page.tsx`, and
       `specs/gallery/photo-upload.feature` in full — re-confirm every
       grounding fact in `technical-design.md`'s PR-C2a section still matches
       (file types, size limit, default-privacy behavior, success/error UI)

**Acceptance Criteria:**

- [ ] `sort-gallery-photos.md:203` confirmed unchanged
- [ ] `test -f docs/how-to/upload-photos.md` fails (file does not exist yet)
- [ ] All grounding facts re-confirmed against current source

**Dependencies:**

- Requires: Phase 1 Gate passed

---

### Task 2.2: Write `docs/how-to/upload-photos.md`

**Steps:**

1. [ ] Write the doc following `technical-design.md`'s PR-C2a "Required content
       checklist" and grounding facts, using `docs/how-to/sort-gallery-photos.md`
       as the structural template (title, "What You'll Learn",
       "Prerequisites", "Step-by-Step Guide", "File Requirements"/"Validation
       Rules", "Troubleshooting" if useful, "Related Guides", "Next Steps")
2. [ ] Confirm the markdown-lint PostToolUse hook ran clean on save (no manual
       lint-fix step needed if the hook passes silently)
3. [ ] **COMMIT**: `docs: add upload-photos how-to guide`

**Acceptance Criteria:**

- [ ] `test -f docs/how-to/upload-photos.md` succeeds
- [ ] The doc mentions both entry points (FAB button and direct nav), the 5
      accepted file types, the 5MB limit, and the default-private behavior
- [ ] The doc includes one line distinguishing itself from
      `docs/how-to/upload-profile-picture.md`
- [ ] `npx markdownlint-cli2 "docs/how-to/upload-photos.md"` reports zero
      violations

**Dependencies:**

- Requires: Task 2.1 complete
- Blocks: Task 2.3

---

### Task 2.3: Open, merge, and verify PR-C2a

**Steps:**

1. [ ] Push branch `docs/add-upload-photos-guide`
2. [ ] `gh pr create` describing the new how-to doc, citing
       `sort-gallery-photos.md:203` as the previously-dead link this fixes by
       existing, linking this plan
3. [ ] Merge via `gh pr merge --rebase --delete-branch` once
       `kameravue-ci.yml` passes
4. [ ] `git checkout main && git pull origin main`
5. [ ] Re-run Task 2.2's verification commands against `main`, plus
       `grep -n "upload-photos.md" docs/how-to/sort-gallery-photos.md` to
       confirm the link now resolves
6. [ ] Mark Tasks 2.1-2.3 `[x]` in this checklist and commit the update

**Acceptance Criteria:**

- [ ] PR merged to `main`
- [ ] All Phase 2 verification commands pass on `main`

### Phase 2 Gate

- [ ] PR merged to `main`
- [ ] `docs/how-to/upload-photos.md` exists on `main` and passes
      `markdownlint-cli2`
- [ ] `sort-gallery-photos.md:203`'s link now resolves

Safe to stop here — the gallery photo-upload feature now has a real how-to
doc; `sort-gallery-photos.md:204` (likes/favorites) and
`protected-routes-architecture.md:283` (CORS) still 404. To resume: re-run the
Phase 2 verification commands, then proceed to Phase 3.

---

## Phase 3: PR-C2b — Write `docs/how-to/like-favorite-photos.md`

### Task 3.1: Re-verify every fact before writing

**Steps:**

1. [ ] Create branch `docs/add-like-favorite-photos-guide`
2. [ ] `grep -n "like-favorite-photos.md" docs/how-to/sort-gallery-photos.md`
       — re-confirm line 204 still reads exactly as described and needs no
       edit
3. [ ] `test -f docs/how-to/like-favorite-photos.md` — re-confirm it still
       does not exist
4. [ ] Re-read `apps/kameravue-fe/src/components/LikeButton.tsx`,
       `apps/kameravue-fe/src/components/FavoriteButton.tsx`,
       `apps/kameravue-fe/src/services/photoLikeService.ts`,
       `apps/kameravue-fe/src/services/photoFavoriteService.ts`,
       `apps/kameravue-fe/src/app/myprofile/liked-photos/page.tsx`,
       `apps/kameravue-fe/src/app/myprofile/favorited-photos/page.tsx`, and
       `apps/kameravue-fe/src/app/gallery/favorited/page.tsx` in full —
       re-confirm every grounding fact in `technical-design.md`'s PR-C2b
       section (business rules, endpoints, independence of the two features)
5. [ ] `grep -n -i "favorit" specs/gallery/photo-management.feature specs/gallery/photo-privacy.feature`
       — re-confirm zero matches (the spec-coverage gap still holds)

**Acceptance Criteria:**

- [ ] `sort-gallery-photos.md:204` confirmed unchanged
- [ ] `test -f docs/how-to/like-favorite-photos.md` fails (file does not exist
      yet)
- [ ] All grounding facts re-confirmed against current source
- [ ] Spec-coverage gap for favorites re-confirmed

**Dependencies:**

- Requires: Phase 2 Gate passed

---

### Task 3.2: Write `docs/how-to/like-favorite-photos.md`

**Steps:**

1. [ ] Write the doc following `technical-design.md`'s PR-C2b "Required
       content checklist" and grounding facts, covering both Likes and
       Favorites as clearly separated subsections plus a comparison, using
       `docs/how-to/sort-gallery-photos.md` as the structural template
2. [ ] Include the favorites spec-coverage-gap note as a transparency note, not
       an alarm
3. [ ] Confirm the markdown-lint PostToolUse hook ran clean on save
4. [ ] **COMMIT**: `docs: add like-favorite-photos how-to guide`

**Acceptance Criteria:**

- [ ] `test -f docs/how-to/like-favorite-photos.md` succeeds
- [ ] The doc states both business-rule differences: likes show a public count
      and block liking your own photo; favorites show no count and allow
      favoriting your own photo
- [ ] The doc names the favorites spec-coverage gap explicitly
- [ ] `npx markdownlint-cli2 "docs/how-to/like-favorite-photos.md"` reports
      zero violations

**Dependencies:**

- Requires: Task 3.1 complete
- Blocks: Task 3.3

---

### Task 3.3: Open, merge, and verify PR-C2b

**Steps:**

1. [ ] Push branch `docs/add-like-favorite-photos-guide`
2. [ ] `gh pr create` describing the new how-to doc, citing
       `sort-gallery-photos.md:204` as the previously-dead link this fixes by
       existing, linking this plan
3. [ ] Merge via `gh pr merge --rebase --delete-branch` once
       `kameravue-ci.yml` passes
4. [ ] `git checkout main && git pull origin main`
5. [ ] Re-run Task 3.2's verification commands against `main`, plus
       `grep -n "like-favorite-photos.md" docs/how-to/sort-gallery-photos.md`
       to confirm the link now resolves
6. [ ] Mark Tasks 3.1-3.3 `[x]` in this checklist and commit the update

**Acceptance Criteria:**

- [ ] PR merged to `main`
- [ ] All Phase 3 verification commands pass on `main`

### Phase 3 Gate

- [ ] PR merged to `main`
- [ ] `docs/how-to/like-favorite-photos.md` exists on `main` and passes
      `markdownlint-cli2`
- [ ] `sort-gallery-photos.md:204`'s link now resolves

Safe to stop here — both how-to docs from Part C2 now exist; only
`protected-routes-architecture.md:283` (CORS) still 404s. To resume: re-run the
Phase 3 verification commands, then proceed to Phase 4.

---

## Phase 4: PR-C2c — Write `docs/explanation/cors-configuration.md`

### Task 4.1: Re-verify every fact before writing

**Steps:**

1. [ ] Create branch `docs/add-cors-configuration-explanation`
2. [ ] `grep -n "cors-configuration.md" docs/explanation/protected-routes-architecture.md`
       — re-confirm line 283 still reads exactly as described and needs no
       edit
3. [ ] `test -f docs/explanation/cors-configuration.md` — re-confirm it still
       does not exist
4. [ ] Re-read
       `apps/kameravue-be/ikp-labs-api/src/main/java/com/ikplabs/api/config/CorsConfig.java`
       in full — re-confirm the allowed-origins list, methods, headers,
       exposed headers, `allowCredentials`, and `maxAge` values all still
       match `technical-design.md`'s PR-C2c grounding facts exactly

**Acceptance Criteria:**

- [ ] `protected-routes-architecture.md:283` confirmed unchanged
- [ ] `test -f docs/explanation/cors-configuration.md` fails (file does not
      exist yet)
- [ ] All grounding facts re-confirmed against current `CorsConfig.java`

**Dependencies:**

- Requires: Phase 3 Gate passed

---

### Task 4.2: Write `docs/explanation/cors-configuration.md`

**Steps:**

1. [ ] Write the doc following `technical-design.md`'s PR-C2c "Required
       content checklist" and grounding facts, using
       `docs/explanation/protected-routes-architecture.md`'s section shape as
       the structural/tonal template (explanation register, not how-to)
2. [ ] Include the preflight-request diagram and the
       wildcard-vs-credentials security explanation
3. [ ] Include the dead-domain trade-off note, cross-referencing
       `plans/done/2026-12-16__fix-broken-links-domain-and-paths/`
4. [ ] Confirm the markdown-lint PostToolUse hook ran clean on save
5. [ ] **COMMIT**: `docs: add cors-configuration explanation doc`

**Acceptance Criteria:**

- [ ] `test -f docs/explanation/cors-configuration.md` succeeds
- [ ] The doc explains why `allowCredentials(true)` requires an explicit
      origin allowlist instead of a wildcard
- [ ] The doc does not modify `CorsConfig.java` in the same PR
- [ ] `npx markdownlint-cli2 "docs/explanation/cors-configuration.md"` reports
      zero violations

**Dependencies:**

- Requires: Task 4.1 complete
- Blocks: Task 4.3

---

### Task 4.3: Open, merge, and verify PR-C2c

**Steps:**

1. [ ] Push branch `docs/add-cors-configuration-explanation`
2. [ ] `gh pr create` describing the new explanation doc, citing
       `protected-routes-architecture.md:283` as the previously-dead link this
       fixes by existing, linking this plan
3. [ ] Merge via `gh pr merge --rebase --delete-branch` once
       `kameravue-ci.yml` passes
4. [ ] `git checkout main && git pull origin main`
5. [ ] Re-run Task 4.2's verification commands against `main`, plus
       `grep -n "cors-configuration.md" docs/explanation/protected-routes-architecture.md`
       to confirm the link now resolves
6. [ ] Mark Tasks 4.1-4.3 `[x]` in this checklist and commit the update

**Acceptance Criteria:**

- [ ] PR merged to `main`
- [ ] All Phase 4 verification commands pass on `main`

### Phase 4 Gate

- [ ] PR merged to `main`
- [ ] `docs/explanation/cors-configuration.md` exists on `main` and passes
      `markdownlint-cli2`
- [ ] `protected-routes-architecture.md:283`'s link now resolves
- [ ] All 4 counted implementation PRs (PR-C1, PR-C2a, PR-C2b, PR-C2c) are
      merged to `main`

Safe to stop here — all 4 implementation PRs are merged; every link this
plan's scope covers now resolves, and all 3 new docs exist. To resume: re-run
all 4 phases' verification commands, then proceed to Phase 5.

---

## Phase 5: Knowledge Capture and Archival `[PR]` (not counted in the 4-PR total)

### Task 5.1: Record Knowledge Capture outcome

**Steps:**

1. [ ] Review the delivery: the durable artifacts are the 4 merged PRs
       (already in their permanent home on `main`); check whether the
       C1/C2/C3 triage reasoning (audit output ≠ a single uniform bucket) is
       worth a short addition to a governance doc or whether this plan's own
       `README.md` is sufficient record of it. If nothing further is worth
       routing, record `No generalizable learnings` in this plan's
       `README.md`
2. [ ] Update this plan's own `README.md` status line

**Dependencies:**

- Requires: Phase 4 Gate passed

---

### Task 5.2: Archive this plan to `plans/done/`

**Steps:**

1. [ ] Update this plan's own `README.md` status to `✅ COMPLETED` with a
       completion date
2. [ ] `git mv plans/in-progress/2026-12-19__fix-broken-links-part-c1-c2/ plans/done/2026-12-19__fix-broken-links-part-c1-c2/`
3. [ ] Add this plan's own leaf to `plans/README.md`'s "Done (Archived)" tree
       (re-run `ls plans/done/ | wc -l` first to confirm no drift, then add
       the one new entry, flipping the previous last entry's `└──` to `├──`)
4. [ ] Update `plans/README.md`'s Quick Stats `**Completed Projects**` count
       by +1, with a new bullet for this plan
5. [ ] **COMMIT**: `docs(plan): mark fix-broken-links-part-c1-c2 completed`
6. [ ] Push and merge via PR (archival PR, not counted in the 4-PR total),
       using `gh pr merge --rebase --delete-branch`

**Acceptance Criteria:**

- [ ] `test -d plans/done/2026-12-19__fix-broken-links-part-c1-c2` succeeds
- [ ] `test -d plans/in-progress/2026-12-19__fix-broken-links-part-c1-c2` fails
- [ ] `plans/README.md`'s Done tree and Quick Stats both include this plan's
      entry

**Dependencies:**

- Requires: Task 5.1 complete

### Phase 5 Gate

- [ ] Plan folder moved to `plans/done/` via `git mv`
- [ ] `plans/README.md` reflects this plan's own completion
- [ ] Archival PR merged to `main`

Safe to stop here — plan is fully executed, verified, and archived.

---

## Testing Requirements

- [ ] `kameravue-ci.yml` passes on all 4 implementation PRs plus the Phase 0
      and archival PRs (markdown-only changes; no frontend/backend lint,
      test, or build target is expected to be affected, but CI must still be
      green before merge)
- [ ] No automated test suite covers documentation content directly — all
      verification is via `grep`/`test`/`markdownlint-cli2` as specified per
      phase

## Documentation Tasks

- [ ] `docs/how-to/upload-photos.md` created
- [ ] `docs/how-to/like-favorite-photos.md` created
- [ ] `docs/explanation/cors-configuration.md` created
- [ ] No existing `docs/` file other than the 3 C1 targets is edited
- [ ] `docs/how-to/upload-profile-picture.md` is not edited (only referenced
      from the new `upload-photos.md`)
- [ ] None of the 11 C3 target files or their source files are touched

## Validation Steps

- [ ] All `grep`/`test` verification commands in `technical-design.md`'s
      "Verification Method" section pass on `main` after all 4 PRs merge
- [ ] `npx markdownlint-cli2 "docs/explanation/unit-test-java-guide.md" "docs/explanation/video-screenshot-guide.md" "docs/how-to/implement-protected-routes.md" "docs/how-to/upload-photos.md" "docs/how-to/like-favorite-photos.md" "docs/explanation/cors-configuration.md"`
      reports zero new violations after all edits/additions

## Quality Gates

- [ ] Every implementation PR passes `kameravue-ci.yml` before merge
- [ ] No `--no-verify` or skipped hooks used in any commit
- [ ] No direct pushes to `main` — every PR phase goes through a branch + PR
- [ ] Every merge uses `gh pr merge --rebase --delete-branch` (not squash),
      per this repo's documented convention in `AGENTS.md`
- [ ] No invented UI copy, error strings, endpoint paths, or business rules in
      either new how-to doc or the new explanation doc — every claim traces to
      a cited source file or spec file
- [ ] `CorsConfig.java` is not modified by PR-C2c

## Commit Summary (planned)

| Commit # | Type | Scope            | Message                                                                    |
| -------- | ---- | ---------------- | -------------------------------------------------------------------------- |
| 1        | docs | plan             | `docs(plan): add fix-broken-links-part-c1-c2 implementation plan`          |
| 2        | docs | unit-test-guide  | `docs: update unit-test-java-guide to current Nx package and folder names` |
| 3        | docs | video-guide      | `docs: fix e2e-test-file link paths in video-screenshot-guide`             |
| 4        | docs | protected-routes | `docs: fix e2e auth-flow test link path in implement-protected-routes`     |
| 5        | docs | upload-photos    | `docs: add upload-photos how-to guide`                                     |
| 6        | docs | like-favorite    | `docs: add like-favorite-photos how-to guide`                              |
| 7        | docs | cors             | `docs: add cors-configuration explanation doc`                             |
| 8        | docs | plan             | `docs(plan): mark fix-broken-links-part-c1-c2 completed`                   |

## PR Summary

| PR       | Branch                                    | Content                                             | Counted in the 4-PR estimate? | Status      |
| -------- | ----------------------------------------- | --------------------------------------------------- | ----------------------------- | ----------- |
| Setup    | `docs/fix-broken-links-part-c1-c2-plan`   | This plan's 4 documents                             | No — standard plan-setup PR   | Not started |
| PR-C1    | `docs/fix-c1-miscategorized-links`        | 3 files: path/staleness fixes                       | Yes                           | Not started |
| PR-C2a   | `docs/add-upload-photos-guide`            | 1 new doc: `docs/how-to/upload-photos.md`           | Yes                           | Not started |
| PR-C2b   | `docs/add-like-favorite-photos-guide`     | 1 new doc: `docs/how-to/like-favorite-photos.md`    | Yes                           | Not started |
| PR-C2c   | `docs/add-cors-configuration-explanation` | 1 new doc: `docs/explanation/cors-configuration.md` | Yes                           | Not started |
| Archival | (its own small PR)                        | Mark plan complete, `git mv` to `plans/done/`       | No — standard archival PR     | Not started |

## Progress Tracking

**Overall Progress**: 0/17 tasks completed (0%)

| Phase                                 | Tasks Completed | Tasks Total | Status      |
| ------------------------------------- | --------------- | ----------- | ----------- |
| Phase 0: Plan Setup                   | 0               | 1           | Not started |
| Phase 1: PR-C1 — Miscategorized Links | 0               | 5           | Not started |
| Phase 2: PR-C2a — Upload Photos Guide | 0               | 3           | Not started |
| Phase 3: PR-C2b — Like/Favorite Guide | 0               | 3           | Not started |
| Phase 4: PR-C2c — CORS Explanation    | 0               | 3           | Not started |
| Phase 5: Knowledge Capture/Archival   | 0               | 2           | Not started |

**Last Updated**: 2026-12-19 (plan created, not yet implemented)
