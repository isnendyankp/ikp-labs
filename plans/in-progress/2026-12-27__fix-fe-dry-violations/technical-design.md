# Fix Frontend DRY Violations — Technical Design

## Verification Ledger

Per `plan-creating-project-plans`'s anti-hallucination rule, every non-trivial claim
below is labeled. Phase 1 facts were re-verified via direct `Read`/`Grep`/`Bash` against
the current `main` at plan-authoring time. Phase 2-5 facts come from the task brief and
are explicitly **not** independently re-verified this session — each carries an
`[Unverified — re-check at implementation time]` label and must be re-confirmed with
fresh `grep -n`/`Read` before any edit.

| Claim                                                                                                                                                                                                                                   | Status                                                                                                                                                                                                                                                                                                                         |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `LoginForm.tsx` lines 13-28 = `loginSchema`; lines 297-339 = toggle button                                                                                                                                                              | `[Repo-grounded]` — read in full this session                                                                                                                                                                                                                                                                                  |
| `RegistrationForm.tsx` lines 13-29 = `registrationSchema`; lines 302-347 / 375-424 = the two `<Tooltip>`-wrapped toggle buttons; line 7 = `import Tooltip from './Tooltip'`                                                             | `[Repo-grounded]` — read in full this session                                                                                                                                                                                                                                                                                  |
| `Tooltip.tsx` has zero consumers outside `RegistrationForm.tsx`'s 2 usages, no dedicated test file                                                                                                                                      | `[Repo-grounded]` — `grep -rn "Tooltip" apps/kameravue-fe/src` and repo-wide `*.md` grep, this session                                                                                                                                                                                                                         |
| `password-toggle-button` is required by `apps/kameravue-fe-e2e/tests/ux-validation.spec.ts` lines 107-123                                                                                                                               | `[Repo-grounded]` — read in full this session                                                                                                                                                                                                                                                                                  |
| `PasswordStrengthIndicator.tsx` line 55 (special-char check) and line 118 (helper text) are the only 2 matches for `special char`/`special characters`; component has zero consumers anywhere in `apps/kameravue-fe/src`                | `[Repo-grounded]` — grep this session (brief said lines 117-119; actual helper-text line is 118, a single line — corrected here)                                                                                                                                                                                               |
| Zod version is `^4.1.3`                                                                                                                                                                                                                 | `[Repo-grounded]` — `apps/kameravue-fe/package.json` line 28                                                                                                                                                                                                                                                                   |
| Jest coverage thresholds are global 30% branches / 35% functions / 30% lines / 30% statements                                                                                                                                           | `[Repo-grounded]` — `apps/kameravue-fe/jest.config.js`                                                                                                                                                                                                                                                                         |
| `kameravue-ci.yml` runs `frontend-lint` → ESLint + Prettier, `frontend-tests` → `npx jest --watchAll=false --coverage`, `frontend-build` → `npx nx build kameravue-fe` (needs: `[frontend-lint, frontend-tests]`)                       | `[Repo-grounded]` — read in full this session                                                                                                                                                                                                                                                                                  |
| `apiRequest<T>` in `api.ts` **already accepts an arbitrary `RequestInit`** (not JSON-only as the original finding brief characterized)                                                                                                  | `[Repo-grounded] — correction`. It unconditionally sets `'Content-Type': 'application/json'` via `DEFAULT_HEADERS` merged under caller headers, and unconditionally `JSON.parse()`s the response body — those two behaviors, not a missing `RequestInit` parameter, are what block routing `FormData` uploads through it today |
| `galleryService.ts`/`profileService.ts` already use a shared `createFormDataHeaders()` helper from `apiClient.ts` for their multipart calls, hand-rolling `fetch` directly rather than going through `apiRequest<T>`                    | `[Repo-grounded]` — grep this session                                                                                                                                                                                                                                                                                          |
| `SortByDropdown.tsx` has no Escape-key handler; `FilterDropdown.tsx` does (lines 108-127)                                                                                                                                               | `[Repo-grounded]` — grep this session, confirms the brief's drift claim                                                                                                                                                                                                                                                        |
| A generic `useClickOutside(ref, callback)` hook already exists at `apps/kameravue-fe/src/hooks/useClickOutside.ts`, unused by either `FilterDropdown` or `SortByDropdown` (both hand-roll their own click-outside `useEffect`)          | `[Repo-grounded]` — read this session; not in the original brief, flagged as an extra Phase 4 implementation-time option                                                                                                                                                                                                       |
| Test file conventions: UI primitives under `apps/kameravue-fe/src/__tests__/components/ui/*.test.tsx`; lib modules under `apps/kameravue-fe/src/__tests__/lib/*.test.ts`; hooks under `apps/kameravue-fe/src/__tests__/hooks/*.test.ts` | `[Repo-grounded]` — `find apps/kameravue-fe/src/__tests__` this session                                                                                                                                                                                                                                                        |
| Phase 2/3/4/5 exact line numbers, function boundaries, and any other specifics quoted in their sections below                                                                                                                           | `[Unverified — re-check at implementation time]` unless otherwise labeled                                                                                                                                                                                                                                                      |

---

## Architecture Overview

All 5 findings live entirely in `apps/kameravue-fe`. No backend service, database
schema, or API contract changes. The shared theme: several frontend files independently
re-implement the same logic, and in 2 of the 5 cases (password rule, Escape-key handler)
that duplication has already produced observable drift.

```mermaid
%% Frontend-only DRY remediation map
flowchart TD
    subgraph P1["Phase 1 — Password rule + toggle"]
        direction TB
        LF[LoginForm.tsx] --> PR[passwordRules.ts new]
        RF[RegistrationForm.tsx] --> PR
        LF --> PVT[PasswordVisibilityToggle.tsx new]
        RF --> PVT
        PSI[PasswordStrengthIndicator.tsx dead code] --> PR
    end

    subgraph P23["Phases 2-3 — Service layer #40;deferred#41;"]
        direction TB
        PLS[photoLikeService.ts] --> AR[apiRequest#60;T#62; generalized]
        PFS[photoFavoriteService.ts] --> AR
        GS[galleryService.ts] --> AR
        PS[profileService.ts] --> AR
    end

    subgraph P4["Phase 4 — Dropdown hook #40;deferred#41;"]
        direction TB
        FD[FilterDropdown.tsx] --> UCD[useControlledDisclosure new]
        SBD[SortByDropdown.tsx] --> UCD
    end

    subgraph P5["Phase 5 — Collection pages hook #40;deferred#41;"]
        direction TB
        LP[liked-photos/page.tsx] --> UCP[useCollectionPhotos new]
        FP[favorited-photos/page.tsx] --> UCP
    end

    style PR fill:#0173B2,color:#FFFFFF
    style PVT fill:#0173B2,color:#FFFFFF
    style AR fill:#808080,color:#FFFFFF
    style UCD fill:#808080,color:#FFFFFF
    style UCP fill:#808080,color:#FFFFFF
```

_Figure 1: Five independent duplication findings, each resolved by extracting one new
shared module. Blue boxes (Phase 1) are fully specified and ready to implement this
session; gray boxes (Phases 2-5) are designed but deferred._

**Text equivalent:**

| Phase | Duplicated across                                                        | New shared module                                  | Status                   |
| ----- | ------------------------------------------------------------------------ | -------------------------------------------------- | ------------------------ |
| 1     | `LoginForm.tsx`, `RegistrationForm.tsx`, `PasswordStrengthIndicator.tsx` | `passwordRules.ts`, `PasswordVisibilityToggle.tsx` | Implemented this session |
| 2     | `photoLikeService.ts`, `photoFavoriteService.ts`                         | generalized `apiRequest<T>` in `api.ts`            | Deferred                 |
| 3     | `galleryService.ts`, `profileService.ts`                                 | same generalized `apiRequest<T>`                   | Deferred                 |
| 4     | `FilterDropdown.tsx`, `SortByDropdown.tsx`                               | `useControlledDisclosure` hook                     | Deferred                 |
| 5     | `liked-photos/page.tsx`, `favorited-photos/page.tsx`                     | `useCollectionPhotos` hook                         | Deferred                 |

---

## Phase 1 — Password Rule SSOT + Visibility-Toggle Dedup (Ready to Implement This Session)

### Implementation Approach

Extract the password complexity rule into one Zod schema fragment, and the show/hide
toggle button into one shared component. Both existing forms import from the new
modules instead of each defining their own copy. The `PasswordStrengthIndicator`
dead-code component is also aligned to the same regex set for consistency, since it
costs nothing (zero live consumers) and prevents a 3rd silently-different rule from
existing if the component is ever wired up.

### Code Structure

**New files:**

- `apps/kameravue-fe/src/lib/validation/passwordRules.ts`
- `apps/kameravue-fe/src/components/ui/PasswordVisibilityToggle.tsx`
- `apps/kameravue-fe/src/__tests__/lib/validation/passwordRules.test.ts`
- `apps/kameravue-fe/src/__tests__/components/ui/PasswordVisibilityToggle.test.tsx`

**Modified files:**

- `apps/kameravue-fe/src/components/LoginForm.tsx`
- `apps/kameravue-fe/src/components/RegistrationForm.tsx`
- `apps/kameravue-fe/src/components/PasswordStrengthIndicator.tsx`

**Deleted files:**

- `apps/kameravue-fe/src/components/Tooltip.tsx` (zero remaining consumers after this
  phase — see Resolved Decision #2 in requirements.md)

### `passwordRules.ts` — Design

```typescript
import { z } from 'zod';

export const PASSWORD_REGEX = {
  lowercase: /[a-z]/,
  uppercase: /[A-Z]/,
  digit: /[0-9]/,
  special: /[@$!%*?&]/,
};

export const PASSWORD_MESSAGES = {
  lowercase: 'One lowercase letter (a-z)',
  uppercase: 'One uppercase letter (A-Z)',
  digit: 'One number (0-9)',
  special: 'One special character (@$!%*?&)',
};

export const passwordSchema = z
  .string()
  .min(8, 'At least 8 characters')
  .refine((val) => PASSWORD_REGEX.lowercase.test(val), {
    message: PASSWORD_MESSAGES.lowercase,
  })
  .refine((val) => PASSWORD_REGEX.uppercase.test(val), {
    message: PASSWORD_MESSAGES.uppercase,
  })
  .refine((val) => PASSWORD_REGEX.digit.test(val), {
    message: PASSWORD_MESSAGES.digit,
  })
  .refine((val) => PASSWORD_REGEX.special.test(val), {
    message: PASSWORD_MESSAGES.special,
  });
```

`passwordSchema` uses the `.refine()` idiom (matching `LoginForm`'s pre-existing style)
rather than `RegistrationForm`'s `.regex()` idiom — both produce identical runtime
validation behavior and identical error messages; `.refine()` is kept because it is the
form already used in 1 of the 2 call sites and both idioms are functionally equivalent
for this rule set.

### `PasswordVisibilityToggle.tsx` — Design

```typescript
'use client';

interface PasswordVisibilityToggleProps {
  visible: boolean;
  onToggle: () => void;
  testId?: string;
}

export function PasswordVisibilityToggle({
  visible,
  onToggle,
  testId,
}: PasswordVisibilityToggleProps) {
  return (
    <button
      type="button"
      data-testid={testId}
      className="absolute inset-y-0 right-0 flex items-center px-2 text-gray-400 hover:text-gray-600"
      onClick={onToggle}
      title={visible ? 'Hide password' : 'Show password'}
    >
      {visible ? (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L6.187 6.187m7.032 7.032l3.71 3.71M9.878 9.878L6.187 6.187m0 0L3 3m18 18l-3-3"
          />
        </svg>
      ) : (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
          />
        </svg>
      )}
    </button>
  );
}
```

`testId` is optional and omitted (renders `data-testid={undefined}`, i.e. no attribute)
when not passed — matching the current state where only `LoginForm`'s single toggle
button has a `data-testid` and neither of `RegistrationForm`'s two buttons do.

### Consumer Changes

**`LoginForm.tsx`**: add `import { passwordSchema } from '../lib/validation/passwordRules';`
and `import { PasswordVisibilityToggle } from './ui/PasswordVisibilityToggle';`; replace
the inline `.refine()` chain in `loginSchema` with `password: passwordSchema`; replace
the lines 297-339 `<button>...</button>` block with
`<PasswordVisibilityToggle visible={showPassword} onToggle={() => setShowPassword(!showPassword)} testId="password-toggle-button" />`.

**`RegistrationForm.tsx`**: add the same `passwordSchema` import and a
`PasswordVisibilityToggle` import; remove `import Tooltip from './Tooltip';` (line 7);
replace the inline `.regex()` chain in `registrationSchema` with `password: passwordSchema`;
replace the lines 302-347 `<Tooltip>...</Tooltip>` wrapper with
`<PasswordVisibilityToggle visible={showPassword} onToggle={() => setShowPassword(!showPassword)} />`;
replace the lines 375-424 `<Tooltip>...</Tooltip>` wrapper with
`<PasswordVisibilityToggle visible={showConfirmPassword} onToggle={() => setShowConfirmPassword(!showConfirmPassword)} />`.

**`PasswordStrengthIndicator.tsx`** (dead code, zero live risk): add
`import { PASSWORD_REGEX } from '../lib/validation/passwordRules';`; replace line 55's
`if (/[^a-zA-Z0-9]/.test(password)) score += 12.5;` with
`if (PASSWORD_REGEX.special.test(password)) score += 12.5;`; replace line 118's
`'• Add special characters (!@#$%^&*)'` with `'• Add special characters (@$!%*?&)'`.

**`Tooltip.tsx`**: delete the file.

### Test Plan

**`passwordRules.test.ts`** — table-driven cases, one per rule plus a fully-valid and a
too-short case:

```typescript
import {
  passwordSchema,
  PASSWORD_REGEX,
  PASSWORD_MESSAGES,
} from '../../../lib/validation/passwordRules';

describe('passwordSchema', () => {
  it.each([
    ['Test1234!', true],
    ['short1!', false], // < 8 chars
    ['testtest1!', false], // missing uppercase
    ['TESTTEST1!', false], // missing lowercase
    ['TestTest!!', false], // missing digit
    ['TestTest12', false], // missing special char
  ])('validates "%s" as valid=%s', (password, expectedValid) => {
    const result = passwordSchema.safeParse(password);
    expect(result.success).toBe(expectedValid);
  });
});

describe('PASSWORD_REGEX', () => {
  it('matches the documented character classes', () => {
    expect(PASSWORD_REGEX.special.test('@$!%*?&')).toBe(true);
    expect(PASSWORD_REGEX.special.test('#')).toBe(false);
  });
});
```

**`PasswordVisibilityToggle.test.tsx`** — render + interaction:

```typescript
import { render, screen, fireEvent } from '@testing-library/react';
import { PasswordVisibilityToggle } from '../../../components/ui/PasswordVisibilityToggle';

describe('PasswordVisibilityToggle', () => {
  it('renders with the provided testId and calls onToggle on click', () => {
    const onToggle = jest.fn();
    render(<PasswordVisibilityToggle visible={false} onToggle={onToggle} testId="password-toggle-button" />);
    const button = screen.getByTestId('password-toggle-button');
    fireEvent.click(button);
    expect(onToggle).toHaveBeenCalledTimes(1);
  });

  it('shows the Hide password title when visible is true', () => {
    render(<PasswordVisibilityToggle visible={true} onToggle={() => {}} />);
    expect(screen.getByTitle('Hide password')).toBeInTheDocument();
  });
});
```

### Integration Points

- **This plan touches real application code**, unlike every prior plan in the
  broken-link-remediation series, which was markdown-only. `kameravue-ci.yml` actually
  runs `frontend-lint`, `frontend-tests`, and `frontend-build` against this plan's PRs —
  a markdown-lint-only mental model does not apply here.
- `nx test kameravue-fe` (equivalently `cd apps/kameravue-fe && npx jest --watchAll=false --coverage`,
  CI's exact invocation) must pass after every Phase 1 edit, not just a markdown check.
- Jest's global coverage thresholds (30% branches / 35% functions / 30% lines / 30%
  statements, `apps/kameravue-fe/jest.config.js`) are a floor, not a target — adding 2
  new, fully-tested files can only help this number, never hurt it.
- `apps/kameravue-fe-e2e/tests/ux-validation.spec.ts`'s `"should toggle password
visibility"` test is the one existing automated guard on the `password-toggle-button`
  `data-testid` contract; it is not run by `kameravue-ci.yml` (E2E runs on the separate
  `kameravue-scheduled-e2e.yml` schedule per that workflow's header comment), so it must
  be verified by manually running the relevant Playwright spec locally against the
  refactored `LoginForm`, since CI will not catch a regression here before merge.

---

## Phase 2 (Deferred) — `photoLikeService.ts` + `photoFavoriteService.ts` → `apiRequest<T>`

**`[Unverified — re-check at implementation time]` for all file/line specifics below
except where separately labeled `[Repo-grounded]`.**

### Current State

- `apps/kameravue-fe/src/services/api.ts` (225 lines total `[Repo-grounded]`) exports
  `async function apiRequest<T>(url: string, options: RequestInit = {}): Promise<ApiResponse<T>>`.
  It already accepts an arbitrary `RequestInit` `[Repo-grounded — correction to the
original finding brief]`. The actual generalization gap is narrower than "add
  `RequestInit` support": `apiRequest<T>` unconditionally merges
  `DEFAULT_HEADERS = { 'Content-Type': 'application/json', Accept: 'application/json' }`
  under the caller's headers, and unconditionally `JSON.parse()`s the response body.
  Both behaviors need to become conditional before a `FormData` caller (needed in Phase 3) can safely route through it without the browser's auto-set multipart boundary
  header being clobbered.
- `apps/kameravue-fe/src/services/photoLikeService.ts` (221 lines) exports `likePhoto`,
  `unlikePhoto`, `getLikedPhotos` — each hand-rolling its own `fetch` + try/catch +
  error-shape logic.
- `apps/kameravue-fe/src/services/photoFavoriteService.ts` (246 lines) exports
  `favoritePhoto`, `unfavoritePhoto`, `getFavoritedPhotos` — the same pattern, slightly
  differently worded error handling.

### Implementation Approach (to decide/re-verify at implementation time)

1. Generalize `apiRequest<T>` so it only sets a JSON `Content-Type` when the caller
   didn't already supply a `body` that is a `FormData` instance (or didn't already
   supply their own `Content-Type` header), and only attempts `JSON.parse()` when the
   response's own `Content-Type` indicates JSON.
2. Rewrite `likePhoto`/`unlikePhoto`/`getLikedPhotos` and
   `favoritePhoto`/`unfavoritePhoto`/`getFavoritedPhotos` to call `apiRequest<T>` instead
   of hand-rolling `fetch`.
3. **Open decision, not resolved now**: whether to additionally collapse the 2 files'
   6 near-identical functions into one `createReactionApi(kind: 'like' | 'favorite')`
   factory, or stop at "both files call the same `apiRequest<T>` helper" without a
   second layer of abstraction. Evaluate at implementation time against how similar the
   6 functions' bodies actually are once they're both routed through `apiRequest<T>`.

### Testing Requirements (to re-verify/expand at implementation time)

- Existing test files for these services (if any — locate via
  `find apps/kameravue-fe/src/__tests__ -iname "*photoLike*" -o -iname "*photoFavorite*"`)
  must continue passing unchanged in behavior (same `ApiResponse<T>` shape returned).
- `nx test kameravue-fe` and `kameravue-ci.yml`'s `frontend-tests`/`frontend-build` jobs
  must pass.

---

## Phase 3 (Deferred) — `galleryService.ts` + `profileService.ts` → Same `apiRequest<T>`

**`[Unverified — re-check at implementation time]` for all file/line specifics below
except where separately labeled `[Repo-grounded]`.**

### Current State

- `apps/kameravue-fe/src/services/galleryService.ts` (362 lines `[Repo-grounded]`)
  exports `uploadPhoto`, `getUserPhotos`, `getPublicPhotos`, `getPhotoById`,
  `updatePhoto`, `deletePhoto` (plus a non-API helper `getPhotoUrl`). `uploadPhoto` and
  several others already use a shared `createFormDataHeaders()` helper from
  `apps/kameravue-fe/src/lib/apiClient.ts` rather than `apiRequest<T>` directly
  `[Repo-grounded]`.
- `apps/kameravue-fe/src/services/profileService.ts` (255 lines `[Repo-grounded]`)
  exports `uploadProfilePicture`, `deleteProfilePicture` (plus non-API helpers
  `getCurrentProfilePicture`, `getProfilePictureUrl`, `validateImageFile`).
  `uploadProfilePicture` also uses `createFormDataHeaders()` `[Repo-grounded]`.

### Implementation Approach (to decide/re-verify at implementation time)

1. **Hard dependency on Phase 2**: confirm Phase 2 actually delivered the
   `FormData`-safe generalization of `apiRequest<T>` (conditional `Content-Type`,
   conditional `JSON.parse()`) before starting — this phase's entire rationale for
   sequencing after Phase 2 depends on that generalization existing.
   `grep -n "FormData" apps/kameravue-fe/src/services/api.ts` should show the new
   branch; if it doesn't, stop and finish that part of Phase 2 first rather than
   re-implementing it inline here.
2. Rewrite all 8 functions (6 in `galleryService.ts`, 2 in `profileService.ts`) to call
   `apiRequest<T>`, passing `FormData` bodies through for the upload functions and JSON
   bodies for the rest.

### Testing Requirements (to re-verify/expand at implementation time)

- Any existing tests for these 2 services must continue passing with identical
  `ApiResponse<T>` shapes.
- Manually verify (dev server + browser network tab, or a targeted Playwright run) that
  a profile-picture upload and a photo upload still send `multipart/form-data` with a
  browser-set boundary, not `application/json` — this is exactly the behavior Phase 2's
  generalization must preserve.

---

## Phase 4 (Deferred) — Shared `useControlledDisclosure` Hook

**`[Unverified — re-check at implementation time]` for all file/line specifics below
except where separately labeled `[Repo-grounded]`.**

### Current State

- `apps/kameravue-fe/src/components/FilterDropdown.tsx` (221 lines `[Repo-grounded]`)
  and `apps/kameravue-fe/src/components/SortByDropdown.tsx` (298 lines
  `[Repo-grounded]`) both accept optional `isOpen`/`onOpenChange` props for
  controlled-mode usage, falling back to internal `useState` when uncontrolled, and both
  hand-roll their own click-outside-to-close `useEffect`.
- **Confirmed drift** `[Repo-grounded]`: `FilterDropdown.tsx` has a second `useEffect`
  (lines 108-127) that closes the dropdown on `Escape`. `SortByDropdown.tsx` has no such
  effect — grepping it for `"Escape"` returns zero matches. A user who expects Escape to
  close the sort dropdown (because it closes the filter dropdown) currently cannot.
- **Additional finding beyond the original brief** `[Repo-grounded]`: a generic
  `useClickOutside(ref, callback)` hook already exists at
  `apps/kameravue-fe/src/hooks/useClickOutside.ts` and is currently unused by either
  dropdown — both reimplement the same `mousedown` + `ref.contains()` check inline
  instead of importing it. `useControlledDisclosure` is a good opportunity to compose
  this existing hook internally instead of writing a 3rd copy of the same click-outside
  logic.

### Implementation Approach (to decide/re-verify at implementation time)

1. Design `useControlledDisclosure({ isOpen, onOpenChange, triggerRef })` returning
   `{ isOpen, open, close, toggle, ref }`, internally composing the existing
   `useClickOutside` hook plus a new Escape-key `useEffect` (lifted from
   `FilterDropdown`'s current implementation, which already has the correct behavior).
2. Refactor both `FilterDropdown.tsx` and `SortByDropdown.tsx` to call the hook instead
   of hand-rolling open-state + click-outside + Escape logic. `SortByDropdown` gains
   Escape-to-close as a side effect of adopting the shared hook — no separate fix
   needed.
3. Suggested new file location, following the `useClickOutside.ts` precedent: `apps/kameravue-fe/src/hooks/useControlledDisclosure.ts`.

### Testing Requirements (to re-verify/expand at implementation time)

- New hook test at `apps/kameravue-fe/src/__tests__/hooks/useControlledDisclosure.test.ts`
  (following the `__tests__/hooks/` precedent), covering: open/close/toggle, click
  outside closes when open, Escape closes when open, controlled mode respects
  `onOpenChange` over internal state.
- A manual or Playwright check that `SortByDropdown` now closes on Escape — this is the
  regression-fix observable outcome; without it, the fix isn't actually verified.
- Existing `FilterDropdown`/`SortByDropdown` tests (if any — locate via
  `find apps/kameravue-fe/src/__tests__ -iname "*dropdown*"`) must continue passing.

---

## Phase 5 (Deferred) — Shared `useCollectionPhotos` Hook

**`[Unverified — re-check at implementation time]` for all file/line specifics below
except where separately labeled `[Repo-grounded]`.**

### Current State

- `apps/kameravue-fe/src/app/myprofile/liked-photos/page.tsx` (326 lines
  `[Repo-grounded]`) and `apps/kameravue-fe/src/app/myprofile/favorited-photos/page.tsx`
  (400 lines `[Repo-grounded]`) independently implement an auth-check effect, `user` /
  `photos` / `loading` / `currentPage` / `currentSort` / `totalPages` state, a
  `fetch*Photos` callback, and `handlePageChange` / `handleSortChange` handlers —
  differing mainly in which service function they call
  (`getLikedPhotos`/`getFavoritedPhotos`) and in banner/empty-state copy.

### Implementation Approach (to decide/re-verify at implementation time)

1. Extract `useCollectionPhotos(fetchFn)` encapsulating the shared state + fetch +
   page/sort-change handlers, parametrized by which service function to call.
2. **Open decision, not resolved now**: whether to also extract a generic
   `PhotoCollectionPage` component parametrized by icon/color/copy/`fetchFn` (collapsing
   both page files' JSX too), or whether the hook alone is sufficient DRY-wise and the 2
   page files keep their own separate JSX calling the shared hook. Evaluate once the
   hook extraction makes the remaining page-file differences visible.
3. Suggested new file location, following the `hooks/` precedent: `apps/kameravue-fe/src/hooks/useCollectionPhotos.ts`.

### Testing Requirements (to re-verify/expand at implementation time)

- New hook test at `apps/kameravue-fe/src/__tests__/hooks/useCollectionPhotos.test.ts`.
- Both `liked-photos` and `favorited-photos` pages must continue passing any existing
  tests, and manual verification that pagination and sort-change still trigger a
  re-fetch with correct parameters after extraction.

---

## Error Handling (Phases 2-3, Deferred)

| Error Type                                  | Current Behavior                                                                                | Target Behavior After Dedup                                                                  |
| ------------------------------------------- | ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Network failure                             | Each service file's own try/catch returns a similarly — but not identically — shaped `ApiError` | One `apiRequest<T>` implementation returns an identically-shaped `ApiError` for every caller |
| Non-2xx response                            | Each service file inspects `response.ok` independently                                          | Centralized in `apiRequest<T>`                                                               |
| Non-JSON response (future FormData callers) | N/A today                                                                                       | `apiRequest<T>` must not attempt `JSON.parse()` when the response isn't JSON                 |

## Security Considerations

No new security surface in any phase: Phase 1 changes only client-side validation
presentation (the backend remains the source of truth for password rules on the
register/login endpoints, unaffected by this plan); Phases 2-5 are internal refactors
of already-authenticated client code paths, not touching auth logic itself.
