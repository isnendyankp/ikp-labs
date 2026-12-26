# Fix LinkedIn History Links - Requirements

## Scope Definition

### In-Scope ✅

Exactly 2 files, 5 edits, fixing every broken link found in
`generated-reports/link-audit-2026-12-25-1004.md`'s
`docs/linkedin/History/**` bucket (the one bucket not already fixed by
`plans/done/2026-12-25__fix-journal-links/`):

1. **`docs/linkedin/History/2024/week-5-8.md`** (1 edit)
   - Line 290: a link to a consolidated unit-testing achievement post,
     currently pointing at `../archive/2025-11-09-unit-testing-achievement.md`
     (no `archive/` directory exists anywhere under `docs/linkedin`) —
     convert to the plain-text `(🔜 planned)` marker
2. **`docs/linkedin/History/2025/week-21-24.md`** (4 edits)
   - Line 1126: a link to a LinkedIn posting template, currently pointing
     at `../template/linkedin-posting-template.md` (no `template/`
     directory exists anywhere under `docs/linkedin`) — convert to the
     `(🔜 planned)` marker
   - Line 1128: a link to an archive directory, currently pointing at
     `../archive/` (same non-existent `archive/` as edit 1 above) —
     convert to the `(🔜 planned)` marker
   - Line 1129: a link to "Implementation Summaries" (plural), currently
     pointing at `../../implementation-summaries/` (no such directory
     exists; only the singular, general
     `docs/reference/implementation-summary.md` exists, which is the
     wrong scope for a link whose text promises plural "Detailed
     technical breakdowns") — convert to the `(🔜 planned)` marker, do
     **not** redirect to the mismatched singular file
   - Line 1130: a link to Test Reports, currently pointing at
     `../../test-reports/` — a genuine relative-path depth bug (one
     `../` short); redirect to `../../../test-reports/`, which correctly
     resolves to `docs/test-reports/`

All 5 edits, their exact before/after text, and their verification
commands are specified in `technical-design.md`.

**1 implementation PR** covers both files. Plus the standard Phase 0
(plan-setup) PR, a Phase 1 checklist-sync PR, and a final archival PR,
per this repo's established plan-lifecycle convention (mirroring
`plans/done/2026-12-25__fix-journal-links/` exactly) — none of the three
counted in the "1 PR" total.

Every markdown edit must pass `npx markdownlint-cli2` with zero new
violations.

Merge strategy: `gh pr merge --rebase --delete-branch` (not squash) for
every PR in this plan, per `AGENTS.md`'s established convention.

### Non-Scope ❌

- **Any file under `docs/linkedin/History/**` other than the 2 named
  above\*\* — no other LinkedIn history post file is touched by this plan.
- **`docs/journals/**`** — already fixed by
`plans/done/2026-12-25\_\_fix-journal-links/`; not touched here.
- **Deleting `docs/linkedin/History/` or any of its content** — the
  directory's existence and purpose (per `docs/linkedin/README.md`:
  "Track weekly technical progress for recruiters... demonstrate
  consistent growth to recruiters, and maintain portfolio visibility")
  are explicitly preserved. This plan only repairs link syntax; no
  LinkedIn post prose, claims, or content is rewritten.
- **Any file not explicitly named above** — no other `docs/**` file, no
  `apps/**` source file, is touched by this plan.
- **Writing new documentation** — every `(🔜 planned)` marker conversion
  removes a dead link; none creates a new page, including not creating
  `docs/linkedin/archive/`, `docs/linkedin/template/`, or
  `docs/implementation-summaries/`.
- **Redirecting the "Implementation Summaries" link (line 1129) to
  `docs/reference/implementation-summary.md`** — that page is a single,
  general document; the link's own text ("Implementation Summaries",
  plural, "Detailed technical breakdowns") implies a planned directory of
  multiple per-topic summaries that doesn't exist yet. Redirecting there
  would overclaim precision, matching the reasoning already applied to
  the `(🔜 planned)` decision for "API Reference - Profile Picture
  Endpoints" in `plans/done/2026-12-25__fix-journal-links/`.
- **Modifying the 4 prior completed plans** in `plans/done/` — they are
  read-only precedent/reference for this plan, never edited.
- **A fresh link audit** — the audit this plan's scope is drawn from
  (`generated-reports/link-audit-2026-12-25-1004.md`) was already run and
  its findings independently re-verified at plan-authoring time; this
  plan does not re-run `docs-link-checker`.

## Resolved Decisions

| #   | Decision                                            | Resolution                                                                                                                                          | Rationale                                                                                                                                                                                                                      |
| --- | --------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | PR count for the implementation work                | 1 PR covering both files                                                                                                                            | 5 edits across 2 files in the same bucket is small enough that splitting further would be artificial — matches the precedent of the single implementation PR in `plans/done/2026-12-25__fix-journal-links/` (2 files/20 edits) |
| 2   | "Implementation Summaries" link (file 2, line 1129) | Convert to `(🔜 planned)` marker, do not redirect to `docs/reference/implementation-summary.md`                                                     | That page is a single, general document; the link's plural text implies a directory of multiple per-topic summaries that doesn't exist — redirecting would overclaim precision                                                 |
| 3   | "Test Reports" link (file 2, line 1130)             | Redirect to `../../../test-reports/` — **not** a `(🔜 planned)` marker                                                                              | `docs/test-reports/` genuinely exists; the current link is a relative-path depth bug, one `../` short, confirmed via `cd`-relative `test -d` checks                                                                            |
| 4   | Non-counted PR lifecycle structure                  | 3 non-counted PRs: plan-setup, a standalone Phase 1 checklist-sync PR, and archival (mirroring `plans/done/2026-12-25__fix-journal-links/` exactly) | The orchestrating brief named only 2 non-counted PRs; escalated to the orchestrating agent as a genuine fork (grill-me question), who selected this option to match the most recent and most directly on-point precedent       |
| 5   | Commit granularity                                  | 1 commit per file (2 commits total in the implementation PR)                                                                                        | Matches `plans/done/2026-12-25__fix-journal-links/`'s and PR-C1/PR-C3a's established precedent of 1 commit per file                                                                                                            |
| 6   | Checklist-sync commits                              | Each phase's checklist-completion update is its own small follow-up PR, not folded into the implementation PR                                       | Matches this repo's actual observed practice (see `git log`: standalone commits like "docs(plan): mark round-5 phase 2 pr4 checklist complete")                                                                                |
| 7   | Series closure                                      | This plan is explicitly the closing plan of the 5-plan broken-link-remediation series started by the 2026-12-12 audit                               | After this plan's implementation PR merges, no known broken links remain anywhere in the repo's documentation — recorded explicitly in `README.md`                                                                             |

No genuine open fork remained for the orchestrating agent to decide beyond
these — every scope boundary, edit, and target path was already resolved
in the originating brief and independently re-verified fresh at
plan-authoring time (see `README.md`'s "Grill-Me Outcome" section for the
specific `sed -n`/`find -type d`/`test -d` commands re-run).

## User Stories

### User Story 1: Recruiter or developer follows a LinkedIn post's cross-reference to a consolidated achievement post

As a recruiter or developer reading `week-5-8.md` in the LinkedIn history
archive
I want a clear, honest signal when a referenced consolidated post was
never written, instead of a dead hyperlink
So that I don't waste time clicking a link that 404s

**Acceptance Criteria:**

```gherkin
Scenario: Reader reaches the consolidated achievement citation in week-5-8.md
  Given the reader is viewing week-5-8.md on GitHub
  When they reach the "Consolidated Unit Testing Achievement" line
  Then it reads as plain text with a "(🔜 planned)" marker, not a hyperlink
```

### User Story 2: Recruiter or developer follows week-21-24.md's related-resources links

As a recruiter or developer reading `week-21-24.md`
I want every "Related Resources" link to either resolve to a real page or
clearly mark itself as not yet written
So that I never click a link that 404s and always know what exists today

**Acceptance Criteria:**

```gherkin
Scenario: Reader reaches the LinkedIn Posting Template, Archive, and Implementation Summaries lines
  Given the reader is viewing week-21-24.md on GitHub
  When they reach the "LinkedIn Posting Template", "Archive", or "Implementation Summaries" lines
  Then each reads as plain text with a "(🔜 planned)" marker, not a hyperlink
```

### User Story 3: Developer follows week-21-24.md's Test Reports link

As a developer reading `week-21-24.md`
I want the "Test Reports" link to resolve to the real `docs/test-reports/`
directory
So that I can find the actual test execution results referenced in the
post

**Acceptance Criteria:**

```gherkin
Scenario: Developer clicks the Test Reports citation link
  Given the developer is viewing week-21-24.md on GitHub
  When they click the "Test Reports" link
  Then the link resolves to the existing docs/test-reports/ directory
```

## Success Criteria

- [ ] All 5 specified edits applied exactly as documented in
      `technical-design.md`
- [ ] `grep -n "\.\./archive/2025-11-09-unit-testing-achievement\.md" docs/linkedin/History/2024/week-5-8.md`
      returns 0 matches
- [ ] `grep -n "\.\./template/linkedin-posting-template\.md\|\.\./archive/\|\.\./\.\./implementation-summaries/\|\.\./\.\./test-reports/" docs/linkedin/History/2025/week-21-24.md`
      returns 0 matches for the first three patterns, and the fourth
      pattern (`../../test-reports/`) also returns 0 matches after the
      depth fix
- [ ] `grep -c "\.\./\.\./\.\./test-reports/" docs/linkedin/History/2025/week-21-24.md`
      shows 1
- [ ] `npx markdownlint-cli2` reports 0 new violations on both edited
      files
- [ ] No file outside the 2 named files is touched anywhere in this
      plan's git history
- [ ] The implementation PR, checklist-sync PR, and archival PR all merge
      to `main` via `gh pr merge --rebase --delete-branch`
- [ ] After this plan's implementation PR merges, zero known broken links
      remain anywhere in the repo's documentation, closing out the entire
      5-plan broken-link-remediation series
