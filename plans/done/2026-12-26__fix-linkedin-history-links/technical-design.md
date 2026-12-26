# Fix LinkedIn History Links - Technical Design

## Architecture Overview

This is a documentation-only, text-substitution change. No application
code, API, or database is touched. The "architecture" is the mapping from
each broken link to its remediation pattern.

```mermaid
flowchart TD
    A["Broken link in docs/linkedin/History/**/*.md"] --> B{Does the target exist anywhere in the repo at the right scope?}
    B -- "Yes, at a real path (possibly a depth-fixed one)" --> C["Redirect: point the link at the real path, keep link text unchanged"]
    B -- "No, never written, or only a wrong-scope general page exists" --> D["Convert to plain-text (🔜 planned) marker, remove hyperlink syntax"]
    C --> E["npx markdownlint-cli2 passes with 0 new violations"]
    D --> E
```

**Remediation patterns** (both established and merged in
`plans/done/2026-12-21__fix-broken-links-part-c3/`, reused in
`plans/done/2026-12-25__fix-journal-links/`):

1. **Redirect** — `[text](<old-broken-path>)` →
   `[text](<new-real-path>)`. The link text is preserved exactly; only
   the path changes.
2. **`(🔜 planned)` marker** — `[text](<dead-path>)` → `text (🔜 planned)`.
   The hyperlink syntax is fully removed; the descriptive text is kept so
   the reader still knows what was being referenced.

## Files to Edit

**Both files already exist** — confirmed via `sed -n` at plan-authoring
time:

- `docs/linkedin/History/2024/week-5-8.md`
- `docs/linkedin/History/2025/week-21-24.md`

No file is created or deleted by this plan.

## Redirect Target — Existence Confirmed

| Target path          | Confirmed via                                                                             | Result |
| -------------------- | ----------------------------------------------------------------------------------------- | ------ |
| `docs/test-reports/` | `(cd docs/linkedin/History/2025 && test -d ../../../test-reports)` succeeds from that dir | exists |

The current link (`../../test-reports/`, one `../` short) fails the same
check: `(cd docs/linkedin/History/2025 && test -d ../../test-reports)`
fails. `docs/linkedin/History/2025/` is 3 path segments under `docs/`
(`linkedin/History/2025/`), so reaching `docs/test-reports/` requires
exactly `../../../`, not `../../`.

## Marker-Conversion Targets — Confirmed Missing

| Target path                                                                    | Confirmed via                                          | Result                                                                                                                                                         |
| ------------------------------------------------------------------------------ | ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `docs/linkedin/archive/` (any form, including dated file inside it)            | `find docs/linkedin -type d`                           | does not exist anywhere under `docs/linkedin`                                                                                                                  |
| `docs/linkedin/template/` (any form, including `linkedin-posting-template.md`) | `find docs/linkedin -iname "*template*"`               | does not exist anywhere under `docs/linkedin`                                                                                                                  |
| `docs/implementation-summaries/` (plural, directory)                           | `find docs -maxdepth 2 -iname "*implementation-summ*"` | does not exist — only the singular `docs/reference/implementation-summary.md` exists, which is the wrong scope (see Resolved Decision #2 in `requirements.md`) |

`[Repo-grounded]` — every path above was independently re-checked via
`find`/`test -d`/`sed -n` at plan-authoring time (2026-12-26), not copied
unverified from the originating brief.

---

## File 1: `docs/linkedin/History/2024/week-5-8.md` (1 edit)

### Edit group 1a: Consolidated Unit Testing Achievement link — `(🔜 planned)` marker (line 290)

The target does not exist anywhere in the repo (no `docs/linkedin/archive/`
directory) — converted to the marker rather than redirected.

| Before (line 290)                                                                                                                       | After                                                                                           |
| --------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `- [Consolidated Unit Testing Achievement](../archive/2025-11-09-unit-testing-achievement.md) - Includes English + Indonesian versions` | `- Consolidated Unit Testing Achievement (🔜 planned) - Includes English + Indonesian versions` |

---

## File 2: `docs/linkedin/History/2025/week-21-24.md` (4 edits)

### Edit group 2a: LinkedIn Posting Template link — `(🔜 planned)` marker (line 1126)

The target does not exist anywhere in the repo (no `docs/linkedin/template/`
directory).

| Before (line 1126)                                                                                             | After                                                                           |
| -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `- [LinkedIn Posting Template](../template/linkedin-posting-template.md) - Reusable template for future posts` | `- LinkedIn Posting Template (🔜 planned) - Reusable template for future posts` |

### Edit group 2b: Archive link — `(🔜 planned)` marker (line 1128)

Same non-existent `docs/linkedin/archive/` target as edit group 1a.

| Before (line 1128)                                            | After                                                       |
| ------------------------------------------------------------- | ----------------------------------------------------------- |
| `- [Archive](../archive/) - Consolidated multi-version posts` | `- Archive (🔜 planned) - Consolidated multi-version posts` |

### Edit group 2c: Implementation Summaries link — `(🔜 planned)` marker (line 1129)

The target directory does not exist. **Do not redirect** to the existing
`docs/reference/implementation-summary.md` — that file is a single,
general document, while this link's text says "Implementation
Summaries" (plural) and "Detailed technical breakdowns" (plural scope),
implying a planned directory of multiple per-topic summaries.
Redirecting to the mismatched singular doc would overclaim precision
(same reasoning already applied to the `(🔜 planned)` decision for "API
Reference - Profile Picture Endpoints" in
`plans/done/2026-12-25__fix-journal-links/`).

| Before (line 1129)                                                                              | After                                                                     |
| ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| `- [Implementation Summaries](../../implementation-summaries/) - Detailed technical breakdowns` | `- Implementation Summaries (🔜 planned) - Detailed technical breakdowns` |

### Edit group 2d: Test Reports link — redirect, depth fix (line 1130)

This is the one genuine relative-path depth bug in this plan, not a
missing target. Confirmed via
`(cd docs/linkedin/History/2025 && test -d ../../../test-reports)`
(succeeds) vs.
`(cd docs/linkedin/History/2025 && test -d ../../test-reports)` (fails).
`docs/linkedin/History/2025/` sits 3 levels under `docs/`, so reaching
`docs/test-reports/` needs exactly `../../../`, not `../../`.

| Before (line 1130)                                               | After                                                               |
| ---------------------------------------------------------------- | ------------------------------------------------------------------- |
| `- [Test Reports](../../test-reports/) - Test execution results` | `- [Test Reports](../../../test-reports/) - Test execution results` |

---

## Verification Method

Per-file, after all edits are applied:

```bash
# File 1 — confirm the dead pattern is gone
grep -n '\.\./archive/2025-11-09-unit-testing-achievement\.md' docs/linkedin/History/2024/week-5-8.md
# expect: no output (0 matches)

# File 1 — confirm the marker is present
grep -c 'Consolidated Unit Testing Achievement (🔜 planned)' docs/linkedin/History/2024/week-5-8.md
# expect: 1

# File 2 — confirm every dead pattern is gone
grep -n '\.\./template/linkedin-posting-template\.md\|\.\./archive/\|\.\./\.\./implementation-summaries/\|\.\./\.\./test-reports/' docs/linkedin/History/2025/week-21-24.md
# expect: no output (0 matches) — note the 4th pattern also catches the
# pre-fix depth-bug form; after the fix it must not match

# File 2 — confirm every new pattern is present the expected number of times
grep -c 'LinkedIn Posting Template (🔜 planned)' docs/linkedin/History/2025/week-21-24.md
# expect: 1
grep -c 'Archive (🔜 planned)' docs/linkedin/History/2025/week-21-24.md
# expect: 1
grep -c 'Implementation Summaries (🔜 planned)' docs/linkedin/History/2025/week-21-24.md
# expect: 1
grep -c '\.\./\.\./\.\./test-reports/' docs/linkedin/History/2025/week-21-24.md
# expect: 1

# Both files — lint
npx markdownlint-cli2 "docs/linkedin/History/2024/week-5-8.md" "docs/linkedin/History/2025/week-21-24.md"
# expect: 0 errors

# Repo-wide — confirm no other file was touched
git diff --name-only
# expect exactly: docs/linkedin/History/2024/week-5-8.md
#                 docs/linkedin/History/2025/week-21-24.md
```

## Out-of-Scope Verification (negative check)

```bash
git diff --name-only -- docs/journals/
# expect: no output — docs/journals/** must have zero diff (already fixed
# by plans/done/2026-12-25__fix-journal-links/)

find docs/linkedin/History -name "*.md" | xargs grep -l '🔜 planned' | sort
# expect exactly: docs/linkedin/History/2024/week-5-8.md
#                 docs/linkedin/History/2025/week-21-24.md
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
