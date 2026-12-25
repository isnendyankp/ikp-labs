# Fix Journal Links - Technical Design

## Architecture Overview

This is a documentation-only, text-substitution change. No application
code, API, or database is touched. The "architecture" is the mapping from
each broken link to its remediation pattern.

```mermaid
flowchart TD
    A["Broken link in docs/journals/2025-11/*.md"] --> B{Does the target file exist anywhere in the repo?}
    B -- "Yes, at a different path" --> C["Redirect: point the link at the real path, keep anchor/text unchanged"]
    B -- "No, never written, no suitable general page" --> D["Convert to plain-text (🔜 planned) marker, remove hyperlink syntax"]
    C --> E["npx markdownlint-cli2 passes with 0 new violations"]
    D --> E
```

**Remediation patterns** (both established and merged in
`plans/done/2026-12-21__fix-broken-links-part-c3/`):

1. **Redirect** — `[text](<old-broken-path>#anchor)` →
   `[text](<new-real-path>#anchor)`. The link text and any anchor are
   preserved exactly; only the path changes.
2. **`(🔜 planned)` marker** — `[text](<dead-path>)` → `text (🔜 planned)`.
   The hyperlink syntax is fully removed; the descriptive text is kept so
   the reader still knows what was being referenced.

## Files to Edit

**Both files already exist** — confirmed via `test -f` at
plan-authoring time:

- `docs/journals/2025-11/e2e-tests-final-results.md`
- `docs/journals/2025-11/profile-picture-e2e-tests-implementation.md`

No file is created or deleted by this plan.

## Redirect Targets — Existence Confirmed

| Target path                                            | Confirmed via                                   | Result |
| ------------------------------------------------------ | ----------------------------------------------- | ------ |
| `apps/kameravue-fe-e2e/tests/profile-picture.spec.ts`  | `test -f`                                       | exists |
| `apps/kameravue-fe-e2e/fixtures/`                      | `test -d`                                       | exists |
| `docs/how-to/upload-profile-picture.md`                | `test -f`                                       | exists |
| `plans/done/2024-11-04__profile-picture-e2e/README.md` | `test -f`                                       | exists |
| `apps/kameravue-fe-e2e/fixtures/README.md`             | `test -f`, content opens with `# Test Fixtures` | exists |

## Marker-Conversion Target — Confirmed Missing

| Target path                                       | Confirmed via | Result                              |
| ------------------------------------------------- | ------------- | ----------------------------------- |
| `docs/reference/api/profile-picture-endpoints.md` | `test -f`     | does not exist anywhere in the repo |

`[Repo-grounded]` — every path above was independently re-checked via
`test -f`/`test -d` at plan-authoring time (2026-12-25), not copied from
the originating brief.

---

## File 1: `docs/journals/2025-11/e2e-tests-final-results.md` (18 edits)

### Edit group 1a: 14 identical-pattern `profile-picture.spec.ts` redirects

All 14 occurrences of the literal substring
`../tests/e2e/profile-picture.spec.ts` are replaced with
`../../../apps/kameravue-fe-e2e/tests/profile-picture.spec.ts`. The
`#L<n>` or `#L<n>-L<m>` anchor immediately following is preserved
character-for-character on every line — only the path segment before the
anchor changes.

`grep -c '\.\./tests/e2e/profile-picture\.spec\.ts' docs/journals/2025-11/e2e-tests-final-results.md`
returned exactly **14** at plan-authoring time, confirming the
find-and-replace-all substring is safe (it appears nowhere else in the
file in a different context).

| Line | Before                                                                                                  | After                                                                                                                           |
| ---- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| 20   | `[profile-picture.spec.ts:165](../tests/e2e/profile-picture.spec.ts#L165)`                              | `[profile-picture.spec.ts:165](../../../apps/kameravue-fe-e2e/tests/profile-picture.spec.ts#L165)`                              |
| 26   | `[profile-picture.spec.ts:191](../tests/e2e/profile-picture.spec.ts#L191)`                              | `[profile-picture.spec.ts:191](../../../apps/kameravue-fe-e2e/tests/profile-picture.spec.ts#L191)`                              |
| 32   | `[profile-picture.spec.ts:214](../tests/e2e/profile-picture.spec.ts#L214)`                              | `[profile-picture.spec.ts:214](../../../apps/kameravue-fe-e2e/tests/profile-picture.spec.ts#L214)`                              |
| 38   | `[profile-picture.spec.ts:243](../tests/e2e/profile-picture.spec.ts#L243)`                              | `[profile-picture.spec.ts:243](../../../apps/kameravue-fe-e2e/tests/profile-picture.spec.ts#L243)`                              |
| 44   | `[profile-picture.spec.ts:291](../tests/e2e/profile-picture.spec.ts#L291)`                              | `[profile-picture.spec.ts:291](../../../apps/kameravue-fe-e2e/tests/profile-picture.spec.ts#L291)`                              |
| 50   | `[profile-picture.spec.ts:327](../tests/e2e/profile-picture.spec.ts#L327)`                              | `[profile-picture.spec.ts:327](../../../apps/kameravue-fe-e2e/tests/profile-picture.spec.ts#L327)`                              |
| 56   | `[profile-picture.spec.ts:353](../tests/e2e/profile-picture.spec.ts#L353)`                              | `[profile-picture.spec.ts:353](../../../apps/kameravue-fe-e2e/tests/profile-picture.spec.ts#L353)`                              |
| 62   | `[profile-picture.spec.ts:384](../tests/e2e/profile-picture.spec.ts#L384)`                              | `[profile-picture.spec.ts:384](../../../apps/kameravue-fe-e2e/tests/profile-picture.spec.ts#L384)`                              |
| 68   | `[profile-picture.spec.ts:415](../tests/e2e/profile-picture.spec.ts#L415)`                              | `[profile-picture.spec.ts:415](../../../apps/kameravue-fe-e2e/tests/profile-picture.spec.ts#L415)`                              |
| 74   | `[profile-picture.spec.ts:448](../tests/e2e/profile-picture.spec.ts#L448)`                              | `[profile-picture.spec.ts:448](../../../apps/kameravue-fe-e2e/tests/profile-picture.spec.ts#L448)`                              |
| 99   | `**uploadProfilePicture()** - [Lines 64-94](../tests/e2e/profile-picture.spec.ts#L64-L94)`              | `**uploadProfilePicture()** - [Lines 64-94](../../../apps/kameravue-fe-e2e/tests/profile-picture.spec.ts#L64-L94)`              |
| 106  | `**deleteProfilePicture()** - [Lines 96-112](../tests/e2e/profile-picture.spec.ts#L96-L112)`            | `**deleteProfilePicture()** - [Lines 96-112](../../../apps/kameravue-fe-e2e/tests/profile-picture.spec.ts#L96-L112)`            |
| 112  | `**verifyProfilePictureDisplayed()** - [Lines 114-123](../tests/e2e/profile-picture.spec.ts#L114-L123)` | `**verifyProfilePictureDisplayed()** - [Lines 114-123](../../../apps/kameravue-fe-e2e/tests/profile-picture.spec.ts#L114-L123)` |
| 118  | `**verifyAvatarFallback()** - [Lines 136-147](../tests/e2e/profile-picture.spec.ts#L136-L147)`          | `**verifyAvatarFallback()** - [Lines 136-147](../../../apps/kameravue-fe-e2e/tests/profile-picture.spec.ts#L136-L147)`          |

**Application method**: a single literal find-and-replace-all of
`../tests/e2e/profile-picture.spec.ts` →
`../../../apps/kameravue-fe-e2e/tests/profile-picture.spec.ts` across the
whole file handles all 14 safely in one pass, confirmed safe by the
`grep -c` count above.

### Edit group 1b: fixtures directory link (line 180)

| Before                                              | After                                                                     |
| --------------------------------------------------- | ------------------------------------------------------------------------- |
| `Located in [tests/fixtures/](../tests/fixtures/):` | `Located in [tests/fixtures/](../../../apps/kameravue-fe-e2e/fixtures/):` |

### Edit group 1c: how-to guide link (line 267)

The current link is wrong in **two** independent ways: an extra `docs/`
path segment, **and** the filename's words are in reversed order
(`profile-picture-upload` vs. the real file's `upload-profile-picture`).

| Before                                                                              | After                                                                             |
| ----------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `- [Profile Picture Upload How-To Guide](../docs/how-to/profile-picture-upload.md)` | `- [Profile Picture Upload How-To Guide](../../how-to/upload-profile-picture.md)` |

### Edit group 1d: API reference link — `(🔜 planned)` marker (line 268)

The target does not exist anywhere in the repo, and no general page is
specifically about profile-picture endpoints — converted to the marker
rather than redirected.

| Before                                                                                              | After                                                      |
| --------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| `- [API Reference - Profile Picture Endpoints](../docs/reference/api/profile-picture-endpoints.md)` | `- API Reference - Profile Picture Endpoints (🔜 planned)` |

### Edit group 1e: implementation plan link (line 269)

| Before                                                                                      | After                                                                                                                |
| ------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `- [Implementation Plan - Profile Picture E2E Tests](../plan-profile-picture-e2e-tests.md)` | `- [Implementation Plan - Profile Picture E2E Tests](../../../plans/done/2024-11-04__profile-picture-e2e/README.md)` |

---

## File 2: `docs/journals/2025-11/profile-picture-e2e-tests-implementation.md` (2 edits)

### Edit group 2a: implementation plan link (line 19)

Same real target as File 1's edit group 1e.

| Before                                                                                                         | After                                                                                                                              |
| -------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `- ✅ [profile-picture-e2e-test-plan.md](../plans/profile-picture-e2e-test-plan.md) - Comprehensive test plan` | `- ✅ [profile-picture-e2e-test-plan.md](../../../plans/done/2024-11-04__profile-picture-e2e/README.md) - Comprehensive test plan` |

### Edit group 2b: test fixtures README link (line 20)

**Correction to the original audit report**: the audit claimed this
target "never existed." Independently re-confirmed via
`test -f apps/kameravue-fe-e2e/fixtures/README.md` (from repo root) at
plan-authoring time — the file **does exist**, and its content opens with
`# Test Fixtures` / "This directory contains test files used for E2E
testing." / `## Profile Picture Test Images` — an exact match for what the
journal is citing, not just a generically-nearby file. This is a
redirect/path-fix, **not** a `(🔜 planned)` marker.

| Before                                                                                          | After                                                                                                              |
| ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `- ✅ [tests/fixtures/README.md](../../tests/fixtures/README.md) - Test fixtures documentation` | `- ✅ [tests/fixtures/README.md](../../../apps/kameravue-fe-e2e/fixtures/README.md) - Test fixtures documentation` |

---

## Verification Method

Per-file, after all edits are applied:

```bash
# File 1 — confirm every dead pattern is gone
grep -n '\.\./tests/e2e/profile-picture\.spec\.ts' docs/journals/2025-11/e2e-tests-final-results.md
# expect: no output (0 matches)

grep -n '\.\./tests/fixtures/\|\.\./docs/how-to/profile-picture-upload\.md\|\.\./docs/reference/api/profile-picture-endpoints\.md\|\.\./plan-profile-picture-e2e-tests\.md' docs/journals/2025-11/e2e-tests-final-results.md
# expect: no output (0 matches)

# File 1 — confirm every new pattern is present the expected number of times
grep -c '\.\./\.\./\.\./apps/kameravue-fe-e2e/tests/profile-picture\.spec\.ts' docs/journals/2025-11/e2e-tests-final-results.md
# expect: 14
grep -c '\.\./\.\./\.\./apps/kameravue-fe-e2e/fixtures/' docs/journals/2025-11/e2e-tests-final-results.md
# expect: 1
grep -c '\.\./\.\./how-to/upload-profile-picture\.md' docs/journals/2025-11/e2e-tests-final-results.md
# expect: 1
grep -c 'API Reference - Profile Picture Endpoints (🔜 planned)' docs/journals/2025-11/e2e-tests-final-results.md
# expect: 1
grep -c '\.\./\.\./\.\./plans/done/2024-11-04__profile-picture-e2e/README\.md' docs/journals/2025-11/e2e-tests-final-results.md
# expect: 1 (this file)

# File 2 — confirm every dead pattern is gone
grep -n '\.\./plans/profile-picture-e2e-test-plan\.md\|\.\./\.\./tests/fixtures/README\.md' docs/journals/2025-11/profile-picture-e2e-tests-implementation.md
# expect: no output (0 matches)

# File 2 — confirm every new pattern is present
grep -c '\.\./\.\./\.\./plans/done/2024-11-04__profile-picture-e2e/README\.md' docs/journals/2025-11/profile-picture-e2e-tests-implementation.md
# expect: 1
grep -c '\.\./\.\./\.\./apps/kameravue-fe-e2e/fixtures/README\.md' docs/journals/2025-11/profile-picture-e2e-tests-implementation.md
# expect: 1

# Both files — lint
npx markdownlint-cli2 "docs/journals/2025-11/e2e-tests-final-results.md" "docs/journals/2025-11/profile-picture-e2e-tests-implementation.md"
# expect: 0 errors

# Repo-wide — confirm no other file was touched
git diff --name-only
# expect exactly: docs/journals/2025-11/e2e-tests-final-results.md
#                 docs/journals/2025-11/profile-picture-e2e-tests-implementation.md
```

## Out-of-Scope Verification (negative check)

```bash
git diff --name-only -- docs/linkedin/
# expect: no output — docs/linkedin/History/** must have zero diff
```

## Security Considerations

None — this is a documentation-only text substitution. No code execution
path, authentication boundary, or user input handling is touched.

## Performance Considerations

None — markdown link text has no runtime performance impact.

## Rollback Plan

If an edit is found to be wrong after merge: revert the specific commit
(`git revert <sha>`) for the affected file only; the other file's commit
is independent and unaffected. No database or deployed-artifact rollback
is needed since this is a documentation-only change.
