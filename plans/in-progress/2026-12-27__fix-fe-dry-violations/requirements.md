# Fix Frontend DRY Violations — Requirements

## Scope

### In-Scope ✅

- **Phase 1 (ready to implement this session)**: Password complexity rule single-source-of-truth
  (`passwordSchema` / `PASSWORD_REGEX` in a new `apps/kameravue-fe/src/lib/validation/passwordRules.ts`)
  consumed by `LoginForm.tsx`, `RegistrationForm.tsx`, and (bonus, dead-code alignment)
  `PasswordStrengthIndicator.tsx`; a new shared `PasswordVisibilityToggle` component
  (`apps/kameravue-fe/src/components/ui/PasswordVisibilityToggle.tsx`) replacing the 3
  duplicated show/hide-password `<button>` + 2-SVG blocks across `LoginForm.tsx` (1
  button) and `RegistrationForm.tsx` (2 buttons); deletion of the now-fully-orphaned
  `Tooltip.tsx` component; new unit tests for both new files.
- **Phase 2 (written, deferred)**: Generalizing `apiRequest<T>` in
  `apps/kameravue-fe/src/services/api.ts`; rewriting `photoLikeService.ts` and
  `photoFavoriteService.ts`'s 6 functions to use it.
- **Phase 3 (written, deferred)**: Migrating `galleryService.ts` (6 functions) and
  `profileService.ts` (2 functions) onto the same generalized `apiRequest<T>`, including
  the `FormData` upload case.
- **Phase 4 (written, deferred)**: A shared `useControlledDisclosure` hook for
  `FilterDropdown.tsx` and `SortByDropdown.tsx`, fixing `SortByDropdown`'s missing
  Escape-key-to-close handler as a side effect.
- **Phase 5 (written, deferred)**: A shared `useCollectionPhotos` hook (and possibly a
  `PhotoCollectionPage` component — an implementation-time decision) for
  `myprofile/liked-photos/page.tsx` and `myprofile/favorited-photos/page.tsx`.
- Keeping every edited surface passing its existing test suite (unit + E2E) at the end
  of each phase.

### Non-Scope ❌

- **The backend DRY finding** (photo-response-enrichment duplication across
  `GalleryController.java`, `PhotoFavoriteController.java`, `PhotoLikeController.java`) —
  explicitly deferred to a separate future plan; no Java file is touched anywhere in this
  plan. If a future phase's investigation reveals an unexpected backend dependency, that
  phase's implementation must stop and flag it rather than touch backend code.
- **Any deploy action for any phase.** `kameravue-fe` auto-deploys via Vercel on merge to
  `main`; no manual-deploy checklist step is added anywhere in this plan.
- **Re-litigating the phase order.** The 5-phase priority order in README.md is already
  agreed with the user.
- **Implementing Phases 2-5 in this session.** They are fully specified below and in
  `technical-design.md` / `checklist.md`, but no code changes for them happen until the
  user gives explicit go-ahead on a future session.
- **Any password-rule change beyond consolidating the existing rule.** This plan does
  not change the minimum length, the character-class requirements, or the error message
  text — only removes the duplication between where that rule is expressed.
- **Google OAuth, forgot-password, or any other auth feature.** Out of scope; `LoginForm`
  and `RegistrationForm` are touched only for the password-rule and toggle-button dedup.
- **Rewiring `FilterDropdown`/`SortByDropdown`'s consumers** (e.g. the gallery page) in
  Phase 4 — only the two components' internal duplication is addressed.
- **Changing `liked-photos`/`favorited-photos` page UI/copy** in Phase 5 beyond what's
  needed to extract the shared hook/component — banner text, icons, and empty-state copy
  stay as they are unless the extraction mechanically requires passing them as props.

## Resolved Decisions

These were explicitly decided (either pre-specified in the task brief, or resolved via
the pre-write grill-me interview) and must not be re-litigated during implementation:

1. **`PasswordVisibilityToggle` uses the native `title` attribute for the hover hint, not
   a `<Tooltip>` wrapper.** `LoginForm.tsx` already used native `title`; `RegistrationForm.tsx`
   wrapped its two toggle buttons in `<Tooltip text="..." position="top">` for the same
   purpose. Unifying both forms onto the native `title` mechanism is a **deliberate,
   intentional part of this DRY fix** — not an accidental behavior change. The visual
   difference (native browser tooltip vs. the custom `Tooltip` component's styled
   popover) is accepted as the cost of de-duplicating.
2. **`Tooltip.tsx` is deleted entirely in Phase 1**, not just un-imported. Verified via
   `grep -rn "Tooltip" apps/kameravue-fe/src` that `RegistrationForm.tsx` (lines 7, 302, 375) is its only consumer anywhere in the codebase, and it has no dedicated test file.
   Phase 1 itself is what orphans the component, so leaving a dead, untested component
   behind would contradict this plan's own DRY intent. (Grill-me Q1, decided: delete.)
3. **Phase 1 ships 2 new dedicated unit test files**, not just reliance on the existing
   `LoginForm.test.tsx` / `RegistrationForm.test.tsx` suites:
   `apps/kameravue-fe/src/__tests__/lib/validation/passwordRules.test.ts` and
   `apps/kameravue-fe/src/__tests__/components/ui/PasswordVisibilityToggle.test.tsx`.
   Verified that neither existing form test currently asserts on password-rule messages,
   the `title` hover text, or the `password-toggle-button` `data-testid` — so a
   regression in the new shared code would not necessarily be caught by them today.
   (Grill-me Q2, decided: add dedicated tests, following the repo's existing
   `__tests__/lib/*.test.ts` and `__tests__/components/ui/*.test.tsx` precedent, e.g.
   `apiClient.test.ts` and `IconButton.test.tsx`.)
4. **The `data-testid="password-toggle-button"` attribute must survive the refactor
   unchanged.** Verified via `grep -rn "password-toggle-button" apps/kameravue-fe-e2e/tests/`
   that `apps/kameravue-fe-e2e/tests/ux-validation.spec.ts` (test `"should toggle password
visibility"`, lines 107-123) locates the login password toggle by this exact selector.
   `PasswordVisibilityToggle` accepts an optional `testId` prop so `LoginForm.tsx` can
   keep passing it; `RegistrationForm.tsx`'s two toggle buttons currently have no
   `data-testid` and none is added, since no E2E test references one.
5. **Phases 2-5's open implementation-time questions stay open.** For example: whether
   Phase 2 also introduces a `createReactionApi(kind: 'like' | 'favorite')` factory, and
   whether Phase 5 extracts a generic `PhotoCollectionPage` component or only the
   `useCollectionPhotos` hook. These are intentionally left as "decide at implementation
   time" per the task brief and are not resolved by this plan.
6. **Merge mechanics**: every PR in this plan merges via `gh pr merge --rebase
--delete-branch`, per `AGENTS.md`'s documented Git Workflow — not squash-merge (which
   some earlier plans in this repo used before that convention was written down).

## User Stories

### Phase 1 — Password rule SSOT + visibility-toggle dedup

#### Story 1.1 — Consistent password validation across forms

As a user signing up and later logging in
I want the password complexity rule to be identical on both the registration and login forms
So that a password accepted at registration is never rejected at login (or vice versa) due to the two forms encoding the rule differently

Acceptance Criteria:

```gherkin
Scenario: A password satisfying the shared rule is accepted on both forms
  Given the password "Test1234!" satisfies all 4 complexity rules and the 8-character minimum
  When the password is entered on the registration form and, separately, on the login form
  Then both forms accept it without a validation error

Scenario: A password missing one complexity rule is rejected identically on both forms
  Given the password "test1234!" is missing an uppercase letter
  When the password is entered on the registration form and, separately, on the login form
  Then both forms show the exact same error message "One uppercase letter (A-Z)"
```

#### Story 1.2 — Single implementation for the show/hide password control

As a developer maintaining `LoginForm` and `RegistrationForm`
I want one shared `PasswordVisibilityToggle` component instead of 3 duplicated button+SVG blocks
So that a future icon or accessibility fix only needs to be made once

Acceptance Criteria:

```gherkin
Scenario: Clicking the toggle on the login form reveals the password
  Given the login page is displayed with the password field hidden
  When the user clicks the password visibility toggle button
  Then the password input's type attribute changes from "password" to "text"

Scenario: The login E2E test's existing selector keeps working after the refactor
  Given the password-toggle-button data-testid is required by apps/kameravue-fe-e2e/tests/ux-validation.spec.ts
  When PasswordVisibilityToggle renders inside LoginForm with testId="password-toggle-button"
  Then button[data-testid="password-toggle-button"] still resolves to exactly one element
```

### Phase 2 (deferred) — `photoLikeService.ts` + `photoFavoriteService.ts` dedup

As a developer maintaining the like/favorite API clients
I want `likePhoto`/`unlikePhoto`/`getLikedPhotos` and `favoritePhoto`/`unfavoritePhoto`/`getFavoritedPhotos` to share one request implementation
So that error-handling behavior doesn't silently diverge between the two reaction types

Acceptance Criteria (to be re-verified and expanded at implementation time):

```gherkin
Scenario: Liking and favoriting a photo produce the same error shape on network failure
  Given the backend is unreachable
  When likePhoto(photoId) and favoritePhoto(photoId) are each called
  Then both return an ApiResponse with status 0 and an identically-shaped ApiError
```

### Phase 3 (deferred) — `galleryService.ts` + `profileService.ts` dedup

As a developer maintaining the gallery and profile API clients
I want upload/CRUD functions to route through the same generalized `apiRequest<T>` used by Phase 2
So that FormData uploads and JSON requests share one error-handling and auth-header implementation

Acceptance Criteria (to be re-verified and expanded at implementation time):

```gherkin
Scenario: A profile picture upload still sends multipart/form-data correctly after migration
  Given a valid image file is selected
  When uploadProfilePicture(file) is called after migrating to the generalized apiRequest<T>
  Then the request Content-Type header is browser-set multipart/form-data with a boundary, not application/json
```

### Phase 4 (deferred) — Shared `useControlledDisclosure` hook

As a user of the gallery filter and sort dropdowns
I want both dropdowns to close on Escape, not just the filter one
So that keyboard navigation behaves consistently across both controls

Acceptance Criteria (to be re-verified and expanded at implementation time):

```gherkin
Scenario: Pressing Escape closes the sort-by dropdown
  Given the SortByDropdown is open
  When the user presses the Escape key
  Then the dropdown closes, matching FilterDropdown's existing Escape behavior
```

### Phase 5 (deferred) — Shared `useCollectionPhotos` hook

As a developer maintaining the liked-photos and favorited-photos pages
I want the shared auth-check + fetch + pagination/sort state extracted into one hook
So that a bug fix in pagination or sorting only needs to be made once instead of twice

Acceptance Criteria (to be re-verified and expanded at implementation time):

```gherkin
Scenario: Changing the sort order on the liked-photos page still re-fetches correctly after extraction
  Given the user is on /myprofile/liked-photos with photos loaded
  When the user changes the sort-by option
  Then the page re-fetches liked photos with the new sort order via the shared useCollectionPhotos hook
```

## Success Criteria

- [Phase 1] `apps/kameravue-fe/src/lib/validation/passwordRules.ts` exists and is the
  sole place the 4-rule regex set and messages are defined; `LoginForm.tsx` and
  `RegistrationForm.tsx` both import `passwordSchema` from it; neither file defines its
  own `.refine()`/`.regex()` password chain anymore
- [Phase 1] `apps/kameravue-fe/src/components/ui/PasswordVisibilityToggle.tsx` exists;
  `LoginForm.tsx` and `RegistrationForm.tsx` together render exactly 3 usages of it (1 + 2) and contain zero remaining inline toggle-button SVG blocks
- [Phase 1] `Tooltip.tsx` no longer exists in the repository; `grep -rn "Tooltip"
apps/kameravue-fe/src` returns zero matches
- [Phase 1] `nx test kameravue-fe` passes, including the 2 new test files
- [Phase 1] `apps/kameravue-fe-e2e/tests/ux-validation.spec.ts`'s
  `"should toggle password visibility"` test still passes against the refactored
  `LoginForm`
- [Phases 2-5] Deferred — each phase's own success criteria are captured in its
  technical-design.md section and re-confirmed before that phase's implementation starts
- [Overall] No `.java` file appears in any diff produced by this plan
