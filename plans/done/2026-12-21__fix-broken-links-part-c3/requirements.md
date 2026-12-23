# Fix Broken Links: Part C3 - Requirements

## Scope

### In-Scope ✅

**Group A — Redirect to a real existing equivalent (2 files, 4 links):**

- `docs/explanation/video-screenshot-guide.md:552` — redirect
  `[E2E Testing Guide](./e2e-testing-guide.md)` to
  `[E2E Testing Guide](../how-to/run-e2e-tests.md)`
- `docs/explanation/video-screenshot-guide.md:553` — redirect
  `[MCP Playwright Setup](../setup/mcp-playwright-setup.md)` to
  `[MCP Playwright Setup](../tutorials/mcp-playwright-setup.md)`
- `docs/explanation/README-VIDEO-SCREENSHOT.md:395` — redirect
  `[MCP Playwright Setup](../setup/mcp-playwright-setup.md)` to
  `[MCP Playwright Setup](../tutorials/mcp-playwright-setup.md)`
- `docs/explanation/README-VIDEO-SCREENSHOT.md:396` — redirect
  `[E2E Testing Guide](./e2e-testing-guide.md)` to
  `[E2E Testing Guide](../how-to/run-e2e-tests.md)`

**Group B — Relative-path depth bug (1 file, 2 links):**

- `docs/explanation/test-plan-checklist-strategy.md:488` — fix
  `../../how-to/testing/run-automated-tests.md` to
  `../how-to/testing/run-automated-tests.md`
- `docs/explanation/test-plan-checklist-strategy.md:491` — fix
  `../../../README.md` to `../../README.md`

**Group C — Same-file anchor bug (1 file, 5 links):**

- `docs/explanation/repository-test-explanation-pemula.md` lines 17-21 — add a
  leading `-` to each of the 5 Daftar Isi anchor links so they match GitHub's
  actual emoji-heading-to-slug output:
  - Line 17: `#apa-yang-terjadi` → `#-apa-yang-terjadi`
  - Line 18: `#kenapa-ada-trouble` → `#-kenapa-ada-trouble`
  - Line 19: `#solusi-yang-dicoba` → `#-solusi-yang-dicoba`
  - Line 20: `#solusi-final` → `#-solusi-final`
  - Line 21: `#pelajaran-yang-didapat` → `#-pelajaran-yang-didapat`

**Group D — Convert dead forward-references to the `(🔜 planned)` marker (8
files, 17 link instances, 12 distinct missing targets):**

- `docs/explanation/feature-roadmap-recommendations.md:1808` (1 link)
- `docs/explanation/test-plan-checklist-strategy.md:489-490` (2 links — same
  file as Group B, different lines; both groups' edits land in this file but
  are independently verified and applied in their own PR)
- `docs/how-to/testing/run-automated-tests.md:358-361,381-382` (6 links)
- `docs/how-to/use-claude-validators.md:678` (1 link)
- `docs/reference/api-endpoints.md:659` (1 link)
- `docs/tutorials/getting-started.md:353,360,364` (3 links)
- `docs/tutorials/testing-guide.md:442` (1 link, also replaces the file's
  existing manual "(coming soon)" wording with the standardized marker)
- `docs/how-to/run-e2e-tests.md:303-304` (2 links)

Exact before/after text for every edit in all 4 groups is in
`technical-design.md`.

**Process work in scope:**

- Re-verifying every line number and target path immediately before editing
  each file (not trusting this plan's own line numbers blindly, since time
  passes between plan authoring and implementation)
- Running `markdownlint-cli2` on every touched file after editing and
  confirming 0 new violations
- One PR per group-bundle (PR-C3a for A+B+C, PR-C3b for D), merged via
  `gh pr merge --rebase --delete-branch`
- Standard Phase 0 (plan-setup) PR and final archival PR (not counted in the
  2-PR implementation total)

### Non-Scope ❌

- **Writing any new documentation content.** Group A is a redirect (link-only
  edit to an already-written page). Groups B and C are mechanical path/anchor
  corrections. Group D removes link syntax and appends a marker — it does not
  author new prose, and it does not pre-write the eventually-real pages for
  any of the 12 Group D targets.
- **Creating the 12 missing Group D target pages.** `docs/testing/`,
  `reference/testing/test-plan-tracker-api.md`,
  `tutorials/testing/getting-started.md`, `how-to/testing/write-new-tests.md`,
  `how-to/testing/debug-failed-tests.md`,
  `explanation/testing/test-plan-strategy.md`,
  `explanation/diataxis-framework.md`, `how-to/add-api-endpoint.md`,
  `tutorials/first-registration.md`, `explanation/architecture.md`,
  `tutorials/advanced-testing.md`, and `how-to/setup-database.md` all remain
  unwritten after this plan. Writing any of them is future work, re-opening
  the respective Group D line(s) to add back a real `[text](path)` link once
  the page exists — exactly the ose-public "planned → shipped" lifecycle this
  convention exists to support.
- **Touching any line not explicitly listed above.** In particular, lines 489
  and 490 of `test-plan-checklist-strategy.md` are the only Group D lines in
  that file; lines 488 and 491 are the only Group B lines in that file. No
  other line in that file is touched by this plan.
- **Any file or link not named in this plan.** The original audit's full link
  list is not being re-run; this plan only acts on the 4 groups above.
- **Retroactively documenting any other already-shipped feature.** That was
  Part C2's scope (`plans/done/2026-12-19__fix-broken-links-part-c1-c2/`),
  already completed. Nothing in this plan writes a new how-to or explanation
  doc for a shipped-but-undocumented feature.
- **Changing the markdownlint configuration** (`.markdownlint-cli2.jsonc`).
  The existing config (including `MD051` link-fragments being disabled) is
  used as-is; this plan does not enable, disable, or tune any rule.
- **Applying the `(🔜 planned)` convention to any file outside the 8 Group D
  files named above**, even if other dead forward-references exist elsewhere
  in the repo. Any such links are out of scope and were not part of this
  plan's brief.

## Resolved Decisions

(See `README.md`'s "Grill-Me Outcome" section for the full reasoning. Recorded
here as the implementation-facing summary.)

| Decision           | Resolution                                                                                                                                                                                                                                |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PR split           | Exactly 2 implementation PRs: PR-C3a (Groups A+B+C), PR-C3b (Group D)                                                                                                                                                                     |
| Group D file count | 8 files (brief's "7" was a summary-line count error; its own enumerated edit list, the `(🔜 planned)` marker text, the ~17 link-instance count, and the 12-distinct-target count are all independently confirmed accurate and used as-is) |
| Commit granularity | 1 commit per file: 4 commits in PR-C3a, 8 commits in PR-C3b                                                                                                                                                                               |
| Marker text        | Exactly `(🔜 planned)` appended after the delinked text, no exceptions, including the `testing-guide.md:442` line that already had manual "(coming soon)" wording                                                                         |
| Merge strategy     | `gh pr merge --rebase --delete-branch` (not squash), per `AGENTS.md`                                                                                                                                                                      |
| Lint gate          | `markdownlint-cli2` must report 0 new violations on every touched file after every edit                                                                                                                                                   |

## User Stories

### User Story: Redirect Group A links to their real existing equivalents

As a documentation reader following a link from `video-screenshot-guide.md` or
`README-VIDEO-SCREENSHOT.md`
I want the "E2E Testing Guide" and "MCP Playwright Setup" links to resolve
So that I land on the real, already-written page instead of a 404

**Acceptance Criteria:**

```gherkin
Scenario: Reader clicks the E2E Testing Guide link in video-screenshot-guide.md
  Given docs/explanation/video-screenshot-guide.md line 552 now links to ../how-to/run-e2e-tests.md
  When the reader follows that link from GitHub's rendered markdown view
  Then the link resolves to the existing run-e2e-tests.md how-to page

Scenario: Reader clicks the MCP Playwright Setup link in README-VIDEO-SCREENSHOT.md
  Given docs/explanation/README-VIDEO-SCREENSHOT.md line 395 now links to ../tutorials/mcp-playwright-setup.md
  When the reader follows that link from GitHub's rendered markdown view
  Then the link resolves to the existing mcp-playwright-setup.md tutorial page
```

### User Story: Fix the relative-path depth bug in test-plan-checklist-strategy.md

As a documentation reader following the "Run Automated Tests" or "Main README"
links from `test-plan-checklist-strategy.md`
I want the links' `../` depth to match the file's actual position
(`docs/explanation/`, one level under `docs/`, which is one level under repo
root)
So that the links resolve instead of pointing outside the repository

**Acceptance Criteria:**

```gherkin
Scenario: Reader clicks the Run Automated Tests link
  Given docs/explanation/test-plan-checklist-strategy.md line 488 now reads ../how-to/testing/run-automated-tests.md
  When the reader follows that link
  Then the link resolves to the existing run-automated-tests.md how-to page

Scenario: Reader clicks the Main README link
  Given docs/explanation/test-plan-checklist-strategy.md line 491 now reads ../../README.md
  When the reader follows that link
  Then the link resolves to the repository's root README.md
```

### User Story: Fix the same-file anchor bug in repository-test-explanation-pemula.md

As a reader of `repository-test-explanation-pemula.md`'s Daftar Isi
(table of contents)
I want each ToC entry's anchor to match the heading's actual GitHub-generated
slug (which keeps a leading `-` where an emoji was stripped from the heading
text)
So that clicking a ToC entry jumps to the correct section instead of doing
nothing

**Acceptance Criteria:**

```gherkin
Scenario: Reader clicks a Daftar Isi entry
  Given docs/explanation/repository-test-explanation-pemula.md line 17 now links to #-apa-yang-terjadi
  When the reader follows that link on GitHub's rendered markdown view
  Then the link jumps to the "🤔 Apa yang Terjadi?" heading
```

### User Story: Convert Group D dead forward-references to the planned-marker convention

As a documentation reader encountering a forward-reference to a page that
hasn't been written yet
I want the reference to read as plain text with a `(🔜 planned)` marker
instead of a clickable link that 404s
So that I immediately understand the content doesn't exist yet, without
following a dead link first

**Acceptance Criteria:**

```gherkin
Scenario: Reader encounters a Group D forward-reference
  Given docs/reference/api-endpoints.md line 659 now reads "How to Add API Endpoint (🔜 planned) - Extend the API"
  When the reader views the rendered page
  Then no clickable link is present for "How to Add API Endpoint", and the (🔜 planned) marker is visible immediately after the text

Scenario: A previously-dead link referenced from 3 different files is converted everywhere
  Given add-api-endpoint.md is referenced from api-endpoints.md:659, getting-started.md:364, and run-e2e-tests.md:303
  When this plan's Group D edits are applied
  Then all 3 references read "Add New API Endpoint (🔜 planned)" / "How to Add API Endpoint (🔜 planned)" with no remaining [text](path) syntax pointing at add-api-endpoint.md
```

## Success Criteria

- [ ] All 4 Group A edits applied; `test -f` confirms both new targets exist
      and `grep` confirms both old (broken) targets no longer appear in the 2
      touched files
- [ ] All 2 Group B edits applied; `grep -c "\.\./\.\./how-to\|\.\./\.\./\.\./README"`
      on `test-plan-checklist-strategy.md` returns 0
- [ ] All 5 Group C edits applied; each of the 5 anchor links in
      `repository-test-explanation-pemula.md` lines 17-21 carries a leading
      `-` matching its target heading's actual GitHub-generated slug
- [ ] All 17 Group D link instances across the 8 named files converted to
      plain text with a trailing `(🔜 planned)` marker; zero `[text](path)`
      syntax remains for any of the 12 distinct missing targets in any of the
      8 files
- [ ] `npx markdownlint-cli2` reports 0 violations across all 11 touched files
      after every edit
- [ ] PR-C3a and PR-C3b both merged to `main` via
      `gh pr merge --rebase --delete-branch`
- [ ] Plan moved from `plans/in-progress/` to `plans/done/` with `git mv`,
      `plans/README.md` index updated, archival commit present
