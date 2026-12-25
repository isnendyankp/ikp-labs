# Fix Journal Links - Requirements

## Scope Definition

### In-Scope ✅

Exactly 2 files, 20 edits, fixing every broken link found in
`generated-reports/link-audit-2026-12-25-1004.md`'s `docs/journals/**`
bucket:

1. **`docs/journals/2025-11/e2e-tests-final-results.md`** (18 edits)
   - 14 links to `profile-picture.spec.ts` with `#L<n>`/`#L<n>-L<m>`
     anchors, each currently pointing at the dead path
     `../tests/e2e/profile-picture.spec.ts` — redirect all 14 to
     `../../../apps/kameravue-fe-e2e/tests/profile-picture.spec.ts`
     (same anchors, unchanged)
   - 1 link to the `tests/fixtures/` directory, currently pointing at
     `../tests/fixtures/` — redirect to
     `../../../apps/kameravue-fe-e2e/fixtures/`
   - 1 link to a how-to guide, currently pointing at
     `../docs/how-to/profile-picture-upload.md` (wrong path depth **and**
     reversed filename word order) — redirect to
     `../../how-to/upload-profile-picture.md`
   - 1 link to an API reference page, currently pointing at
     `../docs/reference/api/profile-picture-endpoints.md` (target does not
     exist anywhere in the repo) — convert to the plain-text
     `(🔜 planned)` marker
   - 1 link to an implementation plan, currently pointing at
     `../plan-profile-picture-e2e-tests.md` — redirect to
     `../../../plans/done/2024-11-04__profile-picture-e2e/README.md`
2. **`docs/journals/2025-11/profile-picture-e2e-tests-implementation.md`**
   (2 edits)
   - 1 link to the same implementation plan as above, currently pointing
     at `../plans/profile-picture-e2e-test-plan.md` — redirect to
     `../../../plans/done/2024-11-04__profile-picture-e2e/README.md`
   - 1 link to the test fixtures README, currently pointing at
     `../../tests/fixtures/README.md` — redirect to
     `../../../apps/kameravue-fe-e2e/fixtures/README.md`

All 20 edits, their exact before/after text, and their verification
commands are specified in `technical-design.md`.

**1 implementation PR** covers both files. Plus the standard Phase 0
(plan-setup) PR and a final archival PR, per this repo's established
plan-lifecycle convention — neither counted in the "1 PR" total.

Every markdown edit must pass `npx markdownlint-cli2` with zero new
violations.

Merge strategy: `gh pr merge --rebase --delete-branch` (not squash) for
every PR in this plan, per `AGENTS.md`'s established convention.

### Non-Scope ❌

- **`docs/linkedin/History/**`\*\* — the 5 broken links in this directory
  are explicitly deferred to a separate future plan ("Part 2"), matching
  how Part C3 was itself deferred from the C1/C2 plan. Not touched by this
  plan in any way.
- **Deleting `docs/journals/` or any of its content** — the directory's
  existence and purpose (capturing "the 'when' and 'what happened' of
  development," per `docs/journals/README.md`) are explicitly preserved.
  This plan only repairs link syntax; no journal prose, claims, or content
  is rewritten.
- **Any file not explicitly named above** — no other journal file, no
  other `docs/**` file, no `apps/**` source file, is touched by this plan.
- **Writing new documentation** — the `(🔜 planned)` marker conversion
  removes a dead link; it does not create any new page, including not
  creating `docs/reference/api/profile-picture-endpoints.md`.
- **Rewriting the general API reference page**
  (`docs/reference/api-endpoints.md`) to add profile-picture-specific
  content — redirecting the dead API reference link there would overclaim
  precision (that page isn't specifically about profile-picture
  endpoints), so the link is converted to a `(🔜 planned)` marker instead.
- **Modifying the 3 prior completed plans** in `plans/done/` — they are
  read-only precedent/reference for this plan, never edited.
- **A fresh link audit** — the audit this plan's scope is drawn from
  (`generated-reports/link-audit-2026-12-25-1004.md`) was already run and
  its findings independently re-verified at plan-authoring time; this plan
  does not re-run `docs-link-checker`.

## Resolved Decisions

| #   | Decision                                                   | Resolution                                                                                                    | Rationale                                                                                                                                                                                                                            |
| --- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | PR count for the implementation work                       | 1 PR covering both files                                                                                      | 20 edits across 2 files in the same bucket is small enough that splitting further would be artificial — matches the precedent of PR-C3a (4 files/11 edits bundled) in `plans/done/2026-12-21__fix-broken-links-part-c3/`             |
| 2   | API reference link (file 1, original line 268)             | Convert to `(🔜 planned)` marker, do not redirect to `docs/reference/api-endpoints.md`                        | That page is a general API reference, not specifically about profile-picture endpoints — redirecting there would overclaim precision                                                                                                 |
| 3   | `tests/fixtures/README.md` link (file 2, original line 20) | Redirect to `apps/kameravue-fe-e2e/fixtures/README.md` — **not** a `(🔜 planned)` marker                      | The original audit report's claim that this target "never existed" is wrong; `test -f apps/kameravue-fe-e2e/fixtures/README.md` succeeds and the file opens with `# Test Fixtures`, specifically about profile-picture test fixtures |
| 4   | `docs/linkedin/History/**`'s 5 broken links                | Explicitly out of scope, deferred to a future "Part 2" plan                                                   | Matches this series' established precedent of deferring heterogeneous buckets (Part C3 was itself deferred from C1/C2); keeps this plan's diff small and single-purpose                                                              |
| 5   | Commit granularity                                         | 1 commit per file (2 commits total in the implementation PR)                                                  | Matches PR-C1/PR-C3a's established precedent of 1 commit per file                                                                                                                                                                    |
| 6   | Checklist-sync commits                                     | Each phase's checklist-completion update is its own small follow-up PR, not folded into the implementation PR | Matches this repo's actual observed practice (see `git log`: standalone commits like "docs(plan): mark round-5 phase 2 pr4 checklist complete")                                                                                      |

No genuine open fork remained for the orchestrating agent to decide beyond
these — every scope boundary, edit, and target path was already resolved
in the originating brief and independently re-verified fresh at
plan-authoring time (see README.md's "Grill-Me Outcome" section for the
specific `grep -n`/`test -f`/`sed -n` commands re-run).

## User Stories

### User Story 1: Developer follows a journal's test-file citation

As a developer reading `e2e-tests-final-results.md` to understand what a
specific E2E test asserts
I want the journal's `profile-picture.spec.ts:<line>` links to open the
real, current test file at the cited line
So that I can verify the journal's claims against the actual test code

**Acceptance Criteria:**

```gherkin
Scenario: Developer clicks a test-file citation link in the journal
  Given the developer is viewing e2e-tests-final-results.md on GitHub
  When they click a "[profile-picture.spec.ts:165](...)" link
  Then the link resolves to apps/kameravue-fe-e2e/tests/profile-picture.spec.ts at line 165
```

### User Story 2: Developer follows a journal's fixture-directory citation

As a developer reading either journal file
I want the journal's `tests/fixtures/` links to open the real fixtures
location
So that I can find the actual test fixture files referenced in the
journal

**Acceptance Criteria:**

```gherkin
Scenario: Developer clicks a fixtures-directory citation link
  Given the developer is viewing either journal file on GitHub
  When they click a "tests/fixtures/" link
  Then the link resolves to an existing path under apps/kameravue-fe-e2e/fixtures/
```

### User Story 3: Developer follows a journal's cross-reference to the implementation plan

As a developer reading either journal file
I want the journal's references to "the implementation plan" to resolve to
the real archived plan
So that I can read the original plan that produced the work described in
the journal

**Acceptance Criteria:**

```gherkin
Scenario: Developer clicks the implementation-plan citation link
  Given the developer is viewing either journal file on GitHub
  When they click the "Implementation Plan" or "profile-picture-e2e-test-plan.md" link
  Then the link resolves to plans/done/2024-11-04__profile-picture-e2e/README.md
```

### User Story 4: Developer encounters a link to content that was never written

As a developer reading `e2e-tests-final-results.md`
I want a clear, honest signal when a referenced document was never written,
instead of a dead hyperlink
So that I don't waste time clicking a link that 404s

**Acceptance Criteria:**

```gherkin
Scenario: Developer reaches the API reference citation in the journal
  Given the developer is viewing e2e-tests-final-results.md on GitHub
  When they reach the "API Reference - Profile Picture Endpoints" line
  Then it reads as plain text with a "(🔜 planned)" marker, not a hyperlink
```

## Success Criteria

- [ ] All 20 specified edits applied exactly as documented in
      `technical-design.md`
- [ ] `grep -rn "../tests/e2e/profile-picture.spec.ts\|../docs/how-to/profile-picture-upload.md\|../docs/reference/api/profile-picture-endpoints.md\|../plan-profile-picture-e2e-tests.md\|../plans/profile-picture-e2e-test-plan.md" docs/journals/2025-11/` returns 0 matches
- [ ] `grep -n "../tests/fixtures/" docs/journals/2025-11/e2e-tests-final-results.md` returns 0 matches
- [ ] `grep -n "../../tests/fixtures/README.md" docs/journals/2025-11/profile-picture-e2e-tests-implementation.md` returns 0 matches
- [ ] `npx markdownlint-cli2` reports 0 new violations on both edited files
- [ ] `docs/linkedin/History/**` has zero diff (untouched)
- [ ] No file outside the 2 named files is touched anywhere in this plan's
      git history
- [ ] The implementation PR and the archival PR both merge to `main` via
      `gh pr merge --rebase --delete-branch`
