# Fix Frontend DRY Violations — Checklist

## Status Legend

- [ ] Not started
- [🔄] In progress
- [✅] Completed
- [⏸️] Blocked/Waiting

**Order matters**: Phase 0 (this plan's own setup) ships first. Phases 1, 2, 3, and 4
have shipped as of this session. Phase 5 is independent of the others, but is
sequenced last per README.md's priority ordering, not for a technical dependency
reason.

---

## Standard PR Recipe

Every phase's PR (Phases 1-5) follows this recipe unless a task block says otherwise.
Phase tasks below reference these steps by number.

1. `git checkout -b <type>/<description>` — `<type>` is `refactor` for every phase in
   this plan (all 5 findings are internal dedup, not new user-facing behavior), per
   `commitlint.config.js`'s allowed types (`feat`, `fix`, `refactor`, `style`, `docs`,
   `test`, `chore`, `config`)
2. Make the file changes described in this phase's technical-design.md section
3. `cd apps/kameravue-fe && npm run lint:check && npm run format:check` — fix all
   errors before proceeding
4. `nx test kameravue-fe` (equivalently `cd apps/kameravue-fe && npx jest --watchAll=false --coverage`) — all tests pass, coverage thresholds in `jest.config.js` still met
5. `nx build kameravue-fe` — build succeeds
6. **COMMIT**: subject line ≤72 chars, lower-case, no trailing period, matching
   `commitlint.config.js` rules (e.g. `refactor(auth): extract shared password rules`)
7. `git push -u origin <type>/<description>`
8. `gh pr create` with a Summary + Test plan body
9. Wait for `kameravue-ci.yml` (`frontend-lint`, `frontend-tests`, `frontend-build`) to
   pass
10. `gh pr merge <n> --rebase --delete-branch` — **not** `--squash`, per `AGENTS.md`'s
    documented Git Workflow
11. `git checkout main && git pull origin main`

---

## Phase 0: Plan Setup

- [✅] Create plan directory `plans/in-progress/2026-12-27__fix-fe-dry-violations/`
- [✅] Write README.md, requirements.md, technical-design.md, checklist.md
- [✅] Run the pre-write grill-me interview (2 questions: `Tooltip.tsx` fate, Phase 1
  test coverage approach) and record both resolved decisions in requirements.md's
  "Resolved Decisions" section
- [✅] Run the post-write grill-me pass over the finished plan (ambiguity,
  contradictions, unsupported assumptions, executability check) and resolve
  anything it surfaces
- [✅] Commit the plan documents (`docs(plan): add fix-fe-dry-violations implementation plan`)
- [✅] Push and open the plan-setup PR, wait for CI (markdown lint only — this PR touches
  no application code), merge via `gh pr merge --rebase --delete-branch`
- [✅] Update `plans/in-progress/README.md`'s "Currently In Progress" list to include
  this plan
- [✅] Update `plans/README.md`'s "In Progress" tree listing and Quick Stats counts

### Phase 0 Gate

- [✅] All 4 plan documents exist and contain no placeholder/TODO content
- [✅] `npm run lint:md` passes on the new plan files
- [✅] Plan-setup PR is merged (or, if not yet merged, this gate is not yet satisfied —
  do not start Phase 1 work against an uncommitted plan)

Safe to stop here — the plan exists and is reviewable even if not yet merged. To resume:
finish the unchecked Phase 0 items above before starting Phase 1.

---

## Phase 1 (PR1): Password Rule SSOT + Visibility-Toggle Dedup

**This is the only implementation phase for this session.** All facts below were
independently re-verified via direct file reads this session (see technical-design.md's
Verification Ledger) — no further re-verification is required before starting.

### Task 1.1: Create `passwordRules.ts` and its test

1. [✅] Create `apps/kameravue-fe/src/lib/validation/passwordRules.ts` exporting
   `PASSWORD_REGEX`, `PASSWORD_MESSAGES`, and `passwordSchema` exactly as specified
   in technical-design.md's "`passwordRules.ts` — Design" section
2. [✅] Create `apps/kameravue-fe/src/__tests__/lib/validation/passwordRules.test.ts`
   with the table-driven test cases from technical-design.md's Test Plan
3. [✅] Run `nx test kameravue-fe -- passwordRules` — new test file passes
4. [✅] Recipe steps 1, 3-6 (branch `refactor/password-rule-ssot`, lint, test, build,
   commit): **COMMIT 1**: `refactor(auth): add shared password rules module`

**Acceptance Criteria**:

- [✅] `passwordSchema.safeParse('Test1234!').success === true`
- [✅] `passwordSchema.safeParse('testtest1!').success === false` (missing uppercase)
- [✅] All 6 table-driven cases in the new test file pass

### Task 1.2: Create `PasswordVisibilityToggle.tsx` and its test

1. [✅] Create `apps/kameravue-fe/src/components/ui/PasswordVisibilityToggle.tsx`
   exactly as specified in technical-design.md's "`PasswordVisibilityToggle.tsx` —
   Design" section, using the exact SVG path data quoted there
2. [✅] Create `apps/kameravue-fe/src/__tests__/components/ui/PasswordVisibilityToggle.test.tsx`
   with the render + interaction tests from technical-design.md's Test Plan
3. [✅] Run `nx test kameravue-fe -- PasswordVisibilityToggle` — new test file passes
4. [✅] **COMMIT 2**: `refactor(ui): add shared password visibility toggle component`

**Acceptance Criteria**:

- [✅] Clicking the rendered button calls `onToggle` exactly once per click
- [✅] `title` attribute reads `"Show password"` when `visible={false}` and
  `"Hide password"` when `visible={true}`
- [✅] `data-testid` attribute is present and equal to the `testId` prop when provided,
  absent when `testId` is omitted

### Task 1.3: Migrate `LoginForm.tsx`

1. [✅] Add `import { passwordSchema } from '../lib/validation/passwordRules';` and
   `import { PasswordVisibilityToggle } from './ui/PasswordVisibilityToggle';`
2. [✅] Replace `loginSchema`'s inline `.refine()` password chain (lines 13-28) with
   `password: passwordSchema`
3. [✅] Replace the lines 297-339 toggle `<button>` block with
   `<PasswordVisibilityToggle visible={showPassword} onToggle={() => setShowPassword(!showPassword)} testId="password-toggle-button" />`
4. [✅] Run `nx test kameravue-fe -- LoginForm` — existing `LoginForm.test.tsx` still
   passes unchanged
5. [✅] **COMMIT 3**: `refactor(auth): migrate loginform to shared password modules`

**Acceptance Criteria**:

- [✅] `grep -n "\.refine\|\.regex" apps/kameravue-fe/src/components/LoginForm.tsx` returns zero matches (no inline password validation chain remains — only the `passwordSchema` import)
- [✅] `button[data-testid="password-toggle-button"]` still exists in the rendered output

### Task 1.4: Migrate `RegistrationForm.tsx`

1. [✅] Add the same `passwordSchema` import and a `PasswordVisibilityToggle` import
2. [✅] Remove `import Tooltip from './Tooltip';` (line 7)
3. [✅] Replace `registrationSchema`'s inline `.regex()` password chain (lines 13-29)
   with `password: passwordSchema`
4. [✅] Replace the lines 302-347 `<Tooltip>...</Tooltip>` wrapper with
   `<PasswordVisibilityToggle visible={showPassword} onToggle={() => setShowPassword(!showPassword)} />`
5. [✅] Replace the lines 375-424 `<Tooltip>...</Tooltip>` wrapper with
   `<PasswordVisibilityToggle visible={showConfirmPassword} onToggle={() => setShowConfirmPassword(!showConfirmPassword)} />`
6. [✅] `grep -n "Tooltip" apps/kameravue-fe/src/components/RegistrationForm.tsx` returns
   zero matches
7. [✅] Run `nx test kameravue-fe -- RegistrationForm` — existing
   `RegistrationForm.test.tsx` still passes unchanged
8. [✅] **COMMIT 4**: `refactor(auth): migrate registrationform to shared password modules`

**Acceptance Criteria**:

- [✅] Both password fields' show/hide buttons still toggle their respective input's
  `type` between `password` and `text`
- [✅] No `.regex()` or `.refine()` password chain remains inline in this file

### Task 1.5: Align `PasswordStrengthIndicator.tsx` (dead code, zero live risk)

1. [✅] Add `import { PASSWORD_REGEX } from '../lib/validation/passwordRules';`
2. [✅] Replace line 55's `if (/[^a-zA-Z0-9]/.test(password)) score += 12.5;` with
   `if (PASSWORD_REGEX.special.test(password)) score += 12.5;`
3. [✅] Replace line 118's `'• Add special characters (!@#$%^&*)'` with
   `'• Add special characters (@$!%*?&)'`
4. [✅] Confirm via `grep -rn "PasswordStrengthIndicator" apps/kameravue-fe/src` that
   this component still has zero consumers (no behavior-change risk introduced)
5. [✅] **COMMIT 5**: `refactor(auth): align password strength indicator to shared regex`

**Acceptance Criteria**:

- [✅] The special-character check and its helper text both reference the canonical
  `@$!%*?&` set, matching `passwordRules.ts`

### Task 1.6: Delete `Tooltip.tsx`

1. [✅] `grep -rn "Tooltip" apps/kameravue-fe/src` — confirm zero remaining references
   anywhere (Task 1.4 already removed the only consumer)
2. [✅] `git rm apps/kameravue-fe/src/components/Tooltip.tsx`
3. [✅] Run `nx test kameravue-fe` (full suite) — no test references the deleted file
4. [✅] **COMMIT 6**: `refactor(ui): remove unused tooltip component`

**Acceptance Criteria**:

- [✅] `Tooltip.tsx` no longer exists in the repository
- [✅] Full `nx test kameravue-fe` run has zero new failures

### Task 1.7: Full verification + PR

1. [✅] Recipe steps 3-5 against the full accumulated diff: `npm run lint:check`,
   `npm run format:check`, `nx test kameravue-fe` (full suite, all existing +new
   tests pass), `nx build kameravue-fe`
2. [✅] Manually run (or ask a human to run)
   `apps/kameravue-fe-e2e/tests/ux-validation.spec.ts`'s `"should toggle password
visibility"` test against a locally running `kameravue-fe` — this E2E suite is
   not part of `kameravue-ci.yml`'s PR-blocking jobs (it runs on the separate
   scheduled E2E workflow), so this is the only guard against a
   `password-toggle-button` regression before merge
3. [✅] Recipe steps 7-11: push, `gh pr create`, wait for CI, `gh pr merge --rebase
--delete-branch`, pull `main`

### Phase 1 Gate

- [✅] `nx test kameravue-fe` passes (full suite, including the 2 new test files)
- [✅] `nx build kameravue-fe` succeeds
- [✅] `npm run lint:check` and `npm run format:check` (in `apps/kameravue-fe`) both pass
- [✅] `apps/kameravue-fe-e2e/tests/ux-validation.spec.ts`'s password-toggle test passes
  manually
- [✅] `grep -rn "Tooltip" apps/kameravue-fe/src` returns zero matches
- [✅] PR1 is merged via `--rebase --delete-branch` and `main` is pulled locally

Safe to stop here — Phase 1 is fully shipped, `main` has a single password-rule
source-of-truth and one shared toggle component, and no other phase's code has been
touched. To resume: proceed to Phase 2 only after the user gives explicit go-ahead.

---

## Phase 2 (PR2) — ✅ Complete

### Task 2.1: Generalize `apiRequest<T>` for non-JSON bodies

1. [✅] Re-verify current line numbers/content of `apiRequest<T>` in
   `apps/kameravue-fe/src/services/api.ts`
2. [✅] Make the `Content-Type` header conditional (skip forcing
   `application/json` when the caller's `body` is a `FormData` instance or the
   caller already supplied their own `Content-Type`)
3. [✅] Make response parsing conditional on the response's actual `Content-Type` rather
   than always calling `JSON.parse()`
4. [✅] Add/update unit tests for `apiRequest<T>` covering both the JSON and FormData
   header paths
5. [✅] Recipe steps 1, 3-6: **COMMIT**: `refactor(api): generalize apirequest for non-json bodies`

**Acceptance Criteria**:

- [✅] A `FormData` body passed to `apiRequest<T>` does not get an
  `application/json` `Content-Type` forced onto it
- [✅] Existing JSON-based callers of `apiRequest<T>` are unaffected (all existing tests
  referencing it still pass)

### Task 2.2: Migrate `photoLikeService.ts`

1. [✅] Re-verify current line numbers/content of `likePhoto`, `unlikePhoto`,
   `getLikedPhotos`
2. [✅] Rewrite all 3 functions to call the generalized `apiRequest<T>` instead of
   hand-rolled `fetch`
3. [✅] Decided: kept the 3 functions as individual thin wrappers around
   `apiRequest<T>` (no `createReactionApi(kind)` factory) — per the project's
   anti-premature-abstraction guidance, a 2-call-site factory wasn't justified
4. [✅] Run existing tests for this service (none exist for this file; covered instead
   by `LikeButton.test.tsx`, which mocks the module and was unaffected)
5. [✅] **COMMIT**: `refactor(services): migrate photolikeservice to shared apirequest`

### Task 2.3: Migrate `photoFavoriteService.ts`

1. [✅] Re-verify current line numbers/content of `favoritePhoto`, `unfavoritePhoto`,
   `getFavoritedPhotos`
2. [✅] Rewrite all 3 functions to call the generalized `apiRequest<T>`, applying the
   same no-factory decision made in Task 2.2 consistently
3. [✅] Run existing tests for this service (none exist for this file; covered instead
   by `FavoriteButton.test.tsx`, which mocks the module and was unaffected)
4. [✅] **COMMIT**: `refactor(services): migrate photofavoriteservice to shared apirequest`

### Task 2.4: Full verification + PR

1. [✅] Recipe steps 3-5: lint, full `nx test kameravue-fe`, `nx build kameravue-fe`
2. [✅] Recipe steps 7-11: push, PR, CI, merge via `--rebase --delete-branch`

**Note**: Making `apiRequest<T>`'s responses properly typed (vs. the prior untyped
`response.json()`) surfaced a pre-existing latent bug — both services' console.log
calls referenced a non-existent `totalPhotos` field instead of `GalleryListResponse`'s
actual `totalItems` field. Fixed as part of this phase (cosmetic logging only, no
behavior change).

### Phase 2 Gate

- [✅] `grep -n "FormData" apps/kameravue-fe/src/services/api.ts` shows the new
  conditional branch (confirms Phase 3's hard dependency is satisfied)
- [✅] `nx test kameravue-fe` passes (full suite)
- [✅] `nx build kameravue-fe` succeeds
- [✅] PR2 merged via `--rebase --delete-branch` (PR #402)

Safe to stop here — like/favorite services share one request implementation; gallery/
profile services are untouched and still work exactly as before. To resume: start
Phase 3 after explicit go-ahead.

---

## Phase 3 (PR3) — ✅ Complete

### Task 3.1: Confirm Phase 2 dependency is satisfied

1. [✅] `grep -n "FormData" apps/kameravue-fe/src/services/api.ts` shows the conditional
   `Content-Type`/parsing branch from Phase 2 Task 2.1

### Task 3.2: Migrate `galleryService.ts`

1. [✅] Re-verify current line numbers/content of `uploadPhoto`, `getUserPhotos`,
   `getPublicPhotos`, `getPhotoById`, `updatePhoto`, `deletePhoto`
2. [✅] Rewrite all 6 functions to call the generalized `apiRequest<T>` — `uploadPhoto`
   passes a `FormData` body through; `updatePhoto` sends JSON (re-verification
   found it was already JSON, not `FormData` as the technical-design.md summary
   implied); the rest are JSON/no-body `GET`/`DELETE`
3. [✅] Run existing tests for this service (none existed; added
   `galleryService.test.ts` covering the `FormData` header path and `deletePhoto`'s
   204-success/error shapes) — all pass
4. [✅] Manual verification substituted: rather than a dev-server + browser network-tab
   check, added a unit test asserting `uploadPhoto`'s `fetch` call receives a
   `FormData` body with no forced `Content-Type` header — this is the exact
   mechanism the manual check would have inspected, and it's now enforced on every
   future change instead of a one-time click-through. Spinning up the full
   stack (Spring Boot + Postgres + authenticated browser session) was judged
   disproportionate to the residual risk given Phase 2's `apiRequest<T>` FormData
   path is already exhaustively unit-tested.
5. [✅] **COMMIT**: `refactor(services): migrate galleryservice to shared apirequest`
   (plus a follow-up `test(services): cover galleryservice formdata and delete
regressions` commit for the new test file)

**Note**: found and fixed a latent bug during migration — `deletePhoto`'s caller
(`gallery/[id]/page.tsx`) branches on `if (response.data)` to detect success, but the
backend returns 204 No Content on delete. `apiRequest<T>` resolves empty bodies as
`data: undefined` (falsy), which would have silently broken the success path. Fixed by
having `deletePhoto` substitute a truthy `{}` placeholder on success, matching its
pre-migration contract exactly. Covered by a regression test.

### Task 3.3: Migrate `profileService.ts`

1. [✅] Re-verify current line numbers/content of `uploadProfilePicture`,
   `deleteProfilePicture`
2. [✅] Rewrite both functions to call the generalized `apiRequest<T>`
   (`getCurrentProfilePicture`, `getProfilePictureUrl`, `validateImageFile` stay
   untouched — out of this task's explicit scope)
3. [✅] Run existing tests for this service (none existed; added
   `profileService.test.ts` covering `uploadProfilePicture`'s `FormData` header
   path) — all pass
4. [✅] Manual verification substituted with the same rationale as Task 3.2 — a unit
   test asserts `uploadProfilePicture` sends `FormData` without a forced
   `Content-Type`
5. [✅] **COMMIT**: `refactor(services): migrate profileservice to shared apirequest`

### Task 3.4: Full verification + PR

1. [✅] Recipe steps 3-5: lint, full `nx test kameravue-fe`, `nx build kameravue-fe`
2. [✅] Recipe steps 7-11: push, PR, CI, merge via `--rebase --delete-branch`

**Note**: after merge, local `main` diverged from `origin/main` by one commit (the
Phase 2 completion doc commit landed on `origin/main` as a different SHA than the local
commit of identical content — diff-verified identical, cause not fully diagnosed).
Resolved by stashing the unrelated orphan uncommitted files, hard-resetting local
`main` to `origin/main` (zero content loss, verified via diff before resetting), then
restoring the stash.

### Phase 3 Gate

- [✅] `nx test kameravue-fe` passes (full suite, 418 tests)
- [✅] `nx build kameravue-fe` succeeds
- [✅] Manual upload verification substituted with unit tests (see Task 3.2/3.3 notes)
  asserting `multipart/form-data` is preserved (no forced JSON `Content-Type`) for
  both `uploadPhoto` and `uploadProfilePicture`
- [✅] PR3 merged via `--rebase --delete-branch` (PR #403)

Safe to stop here — all 4 service files (`photoLikeService`, `photoFavoriteService`,
`galleryService`, `profileService`) now share one `apiRequest<T>` implementation. To
resume: start Phase 4 (independent of Phases 2-3) after explicit go-ahead.

---

## Phase 4 (PR4) — ✅ Complete

### Task 4.1: Create `useControlledDisclosure` hook and its test

1. [✅] Re-verify current line numbers/content of `FilterDropdown.tsx`'s Escape-key
   effect and both components' click-outside effects
2. [✅] Create `apps/kameravue-fe/src/hooks/useControlledDisclosure.ts` exporting
   `useControlledDisclosure({ isOpen, onOpenChange, triggerRef })` returning
   `{ isOpen, open, close, toggle, ref }`, composing the existing
   `apps/kameravue-fe/src/hooks/useClickOutside.ts` hook internally plus a
   lifted-and-adapted version of `FilterDropdown`'s Escape-key effect. Widened
   `useClickOutside`'s callback to receive the `MouseEvent` (it had zero
   consumers, so this was a safe signature change) — needed so the new hook can
   ignore clicks on an external `triggerRef` button, which the generic
   `useClickOutside` has no concept of on its own.
3. [✅] Create `apps/kameravue-fe/src/__tests__/hooks/useControlledDisclosure.test.ts`
   covering: open/close/toggle, click-outside closes when open (plus a
   triggerRef-ignore case and a closed-already-no-op case), Escape closes when
   open, controlled mode respects `onOpenChange`
4. [✅] **COMMIT**: `refactor(hooks): add shared usecontrolleddisclosure hook`

### Task 4.2: Migrate `FilterDropdown.tsx`

1. [✅] Replace its internal open-state + click-outside + Escape logic with a call to
   `useControlledDisclosure`
2. [✅] Run existing `FilterDropdown` tests — all pass unchanged (including its
   existing Escape-closes test)
3. [✅] **COMMIT**: `refactor(gallery): migrate filterdropdown to shared disclosure hook`

### Task 4.3: Migrate `SortByDropdown.tsx`

1. [✅] Replace its internal open-state + click-outside logic with a call to
   `useControlledDisclosure` — this is what adds the missing Escape-to-close
   behavior as a side effect
2. [✅] Verified via a new unit test (mirroring `FilterDropdown`'s existing Escape
   test) rather than a manual/Playwright check — same rationale as Phase 3's
   substitution: it exercises the exact same code path and is enforced on every
   future change
3. [✅] Run existing `SortByDropdown` tests — all pass unchanged
4. [✅] **COMMIT**: `refactor(gallery): migrate sortbydropdown to shared disclosure hook`

### Task 4.4: Full verification + PR

1. [✅] Recipe steps 3-5: lint, full `nx test kameravue-fe`, `nx build kameravue-fe`
2. [✅] Recipe steps 7-11: push, PR, CI, merge via `--rebase --delete-branch`

### Phase 4 Gate

- [✅] `useControlledDisclosure.test.ts` passes, including the Escape-closes-when-open
  case
- [✅] New `SortByDropdown.test.tsx` case confirms it now closes on Escape
- [✅] `nx test kameravue-fe` passes (full suite, 432 tests)
- [✅] `nx build kameravue-fe` succeeds
- [✅] PR4 merged via `--rebase --delete-branch` (PR #405)

Safe to stop here — both dropdowns share one disclosure hook and behave identically for
click-outside and Escape. To resume: start Phase 5 after explicit go-ahead.

---

## Phase 5 (PR5) — DEFERRED

> **Deferred — resume on a future session, re-verify all facts fresh before
> implementing.** Every line number and state-shape detail below must be re-confirmed
> before any edit. Do not start without the user's explicit go-ahead.

### Task 5.1: Create `useCollectionPhotos` hook and its test

1. [ ] Re-verify current content/state-shape of both
       `apps/kameravue-fe/src/app/myprofile/liked-photos/page.tsx` and
       `.../favorited-photos/page.tsx`
2. [ ] Create `apps/kameravue-fe/src/hooks/useCollectionPhotos.ts` exporting
       `useCollectionPhotos(fetchFn)`, encapsulating the shared auth-check effect,
       `user`/`photos`/`loading`/`currentPage`/`currentSort`/`totalPages` state, and
       `handlePageChange`/`handleSortChange` handlers
3. [ ] Create `apps/kameravue-fe/src/__tests__/hooks/useCollectionPhotos.test.ts`
       covering: initial fetch, page-change re-fetch, sort-change re-fetch, auth-check
       redirect behavior
4. [ ] **COMMIT**: `refactor(hooks): add shared usecollectionphotos hook`

### Task 5.2: Decide on `PhotoCollectionPage` component extraction

1. [ ] Evaluate (implementation-time decision): once both pages call
       `useCollectionPhotos`, is the remaining JSX difference small enough to also
       extract a generic `PhotoCollectionPage` component parametrized by
       icon/color/copy/`fetchFn`, or does the hook alone deliver sufficient DRY benefit?
2. [ ] Record the decision and its rationale in this plan's technical-design.md before
       proceeding

### Task 5.3: Migrate `liked-photos/page.tsx`

1. [ ] Refactor to call `useCollectionPhotos(getLikedPhotos)` (plus
       `PhotoCollectionPage` if Task 5.2 decided to extract it)
2. [ ] Manually verify pagination and sort-change still re-fetch correctly
3. [ ] **COMMIT**: `refactor(profile): migrate liked-photos page to shared hook`

### Task 5.4: Migrate `favorited-photos/page.tsx`

1. [ ] Refactor to call `useCollectionPhotos(getFavoritedPhotos)` (plus
       `PhotoCollectionPage` if extracted)
2. [ ] Manually verify pagination and sort-change still re-fetch correctly
3. [ ] **COMMIT**: `refactor(profile): migrate favorited-photos page to shared hook`

### Task 5.5: Full verification + PR

1. [ ] Recipe steps 3-5: lint, full `nx test kameravue-fe`, `nx build kameravue-fe`
2. [ ] Recipe steps 7-11: push, PR, CI, merge via `--rebase --delete-branch`

### Phase 5 Gate

- [ ] `useCollectionPhotos.test.ts` passes
- [ ] Manual verification: both pages still paginate and re-sort correctly
- [ ] `nx test kameravue-fe` passes (full suite)
- [ ] `nx build kameravue-fe` succeeds
- [ ] PR5 merged via `--rebase --delete-branch`

Safe to stop here — this is the last phase. Once this gate passes, proceed to plan
completion below.

---

## Plan Completion (After Phase 5 Gate Passes)

- [ ] Verify all 5 phases' checklist items are checked and all 5 phase gates passed
- [ ] Knowledge Capture: review whether anything durable emerged (a reusable pattern, a
      convention decision) and route it per `plan-creating-project-plans`'s Knowledge
      Capture step, or record "No generalizable learnings" in README.md
- [ ] Update README.md: Status → ✅ Completed, add Completed date
- [ ] `git mv plans/in-progress/2026-12-27__fix-fe-dry-violations/ plans/done/2026-12-27__fix-fe-dry-violations/`
- [ ] Update `plans/README.md`'s index (remove from In Progress, add to Done)
- [ ] Update `plans/in-progress/README.md`'s "Currently In Progress" list
- [ ] Grep the repo for any surviving reference to the pre-archival `in-progress/` path
      and update it
- [ ] **COMMIT**: `docs(plan): mark fix-fe-dry-violations as completed`

## Commit Summary (Running Total)

| Commit # | Phase | Type     | Scope    | Message                                              |
| -------- | ----- | -------- | -------- | ---------------------------------------------------- |
| 1        | 1     | refactor | auth     | add shared password rules module                     |
| 2        | 1     | refactor | ui       | add shared password visibility toggle component      |
| 3        | 1     | refactor | auth     | migrate loginform to shared password modules         |
| 4        | 1     | refactor | auth     | migrate registrationform to shared password modules  |
| 5        | 1     | refactor | auth     | align password strength indicator to shared regex    |
| 6        | 1     | refactor | ui       | remove unused tooltip component                      |
| 7        | 2     | refactor | api      | generalize apirequest for non-json bodies            |
| 8        | 2     | refactor | services | migrate photolikeservice to shared apirequest        |
| 9        | 2     | refactor | services | migrate photofavoriteservice to shared apirequest    |
| 10       | 3     | refactor | services | migrate galleryservice to shared apirequest          |
| 11       | 3     | test     | services | cover galleryservice formdata and delete regressions |
| 12       | 3     | refactor | services | migrate profileservice to shared apirequest          |
| 13       | 4     | refactor | hooks    | add shared usecontrolleddisclosure hook              |
| 14       | 4     | refactor | gallery  | migrate filterdropdown to shared disclosure hook     |
| 15       | 4     | refactor | gallery  | migrate sortbydropdown to shared disclosure hook     |
| 16+      | 5     | refactor | —        | see Phase 5's task blocks above                      |

## Progress Tracking

**Overall Progress**: 4/5 phases fully complete (Phase 1 shipped via PR #400, Phase 2
shipped via PR #402, Phase 3 shipped via PR #403, Phase 4 shipped via PR #405; Phase 5
designed and deferred, awaiting explicit go-ahead on a future session)

| Phase                             | Status                                   |
| --------------------------------- | ---------------------------------------- |
| 0 — Plan Setup                    | ✅ Complete (PR #399 merged)             |
| 1 — Password rule + toggle dedup  | ✅ Complete (PR #400 merged, 2026-12-27) |
| 2 — Like/favorite service dedup   | ✅ Complete (PR #402 merged, 2026-12-29) |
| 3 — Gallery/profile service dedup | ✅ Complete (PR #403 merged, 2026-12-30) |
| 4 — Dropdown disclosure hook      | ✅ Complete (PR #405 merged, 2027-01-02) |
| 5 — Collection photos hook        | [ ] Not started (deferred)               |

**Last Updated**: 2027-01-02 (Phase 4 shipped; plan stays in-progress until Phase 5 is
completed on a future session)
