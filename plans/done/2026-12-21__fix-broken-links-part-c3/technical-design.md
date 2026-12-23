# Fix Broken Links: Part C3 - Technical Design

## Architecture Overview

This plan performs text-only edits to 11 existing Markdown files (4 in
PR-C3a, 8 in PR-C3b — `test-plan-checklist-strategy.md` is touched in both
PRs, at different, non-overlapping line ranges, so the file count sums to 11
unique files touched overall, not 12). No code, no new files, no CI
configuration changes. Each group fixes a distinct class of problem:

```mermaid
flowchart TD
    A["Group A: 2 files, 4 links<br/>Target exists under a different name/path"] --> A1["Redirect the link<br/>[text](old-path) → [text](new-real-path)"]
    B["Group B: 1 file, 2 links<br/>Wrong ../ depth count"] --> B1["Remove one extra ../ level"]
    C["Group C: 1 file, 5 links<br/>Same-file anchor doesn't match<br/>GitHub's emoji-heading slug"] --> C1["Add the missing leading - to the anchor"]
    D["Group D: 8 files, 17 links<br/>Target genuinely does not exist,<br/>no built feature"] --> D1["Replace [text](path) with<br/>plain text + (🔜 planned) marker"]

    A1 --> PRA["PR-C3a: Groups A+B+C bundled<br/>(all mechanical, zero new content)"]
    B1 --> PRA
    C1 --> PRA
    D1 --> PRB["PR-C3b: Group D alone<br/>(the one convention/behavior change)"]
```

**Why bundle A+B+C but not D**: Groups A, B, and C are all "point the existing
link syntax at the thing that was always meant, using information that
already exists in the repo" — no judgment call, no new convention, fully
mechanical. Group D is a genuine content/convention decision (delink + append
a status marker) and is kept isolated in its own PR so it can be reviewed and,
if ever reverted, rolled back independently of the mechanical fixes.

## The `(🔜 planned)` Marker Convention

Source: `repo-governance/conventions/formatting/emoji/emoji-vocabulary-document-status-and-process-markers.md`
in the `wahidyankf/ose-public` reference repository, which defines `🔜` as the
"Coming Soon / Planned" status marker for future/roadmap content, used as
plain text rather than as a hyperlink to a page that doesn't exist yet.

**Rule applied in this plan**: wherever a line contains `[link text](path)`
and `path` resolves to a file confirmed not to exist (Group D only), replace
it with:

```text
link text (🔜 planned)
```

- No link brackets, no `.md` path remaining anywhere in the edited line.
- If the line has trailing descriptive text after the original link (e.g.
  `- [Link Text](path.md) - Some description`), that trailing text is kept
  unchanged; only the `[text](path)` portion is delinked and the marker
  appended immediately after the delinked text, before the existing trailing
  text's leading `-`.
- `docs/tutorials/testing-guide.md:442` already had hand-written
  `(coming soon)` wording appended to its link. That manual wording is
  replaced by the standardized `(🔜 planned)` marker — not kept alongside it —
  so the whole repo converges on one phrase for "page not written yet."
- This is the first use of the `🔜` marker anywhere in `docs/` (confirmed via
  `grep -rn "🔜" docs/` returning zero hits before this plan) — this plan
  establishes the convention in this repo, it does not extend an existing
  usage.

## Per-Group Edits

### Group A — Redirect to a real existing equivalent

**Verified targets** (both exist, confirmed via `test -f` from each source
file's own directory):

- `docs/how-to/run-e2e-tests.md` — a complete how-to for running Playwright
  E2E tests (covers "general E2E testing")
- `docs/tutorials/mcp-playwright-setup.md` — "MCP Playwright Setup Guide", an
  Indonesian-language walkthrough of installing/configuring the MCP
  Playwright server (covers exactly "MCP Playwright Setup")

**File: `docs/explanation/video-screenshot-guide.md`**

| Line | Before                                                       | After                                                            |
| ---- | ------------------------------------------------------------ | ---------------------------------------------------------------- |
| 552  | `- [E2E Testing Guide](./e2e-testing-guide.md)`              | `- [E2E Testing Guide](../how-to/run-e2e-tests.md)`              |
| 553  | `- [MCP Playwright Setup](../setup/mcp-playwright-setup.md)` | `- [MCP Playwright Setup](../tutorials/mcp-playwright-setup.md)` |

**File: `docs/explanation/README-VIDEO-SCREENSHOT.md`**

| Line | Before                                                                             | After                                                                                  |
| ---- | ---------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 395  | `**[MCP Playwright Setup](../setup/mcp-playwright-setup.md)** - MCP configuration` | `**[MCP Playwright Setup](../tutorials/mcp-playwright-setup.md)** - MCP configuration` |
| 396  | `**[E2E Testing Guide](./e2e-testing-guide.md)** - General E2E testing`            | `**[E2E Testing Guide](../how-to/run-e2e-tests.md)** - General E2E testing`            |

### Group B — Relative-path depth bug

`docs/explanation/test-plan-checklist-strategy.md` sits at
`docs/explanation/` — 1 level under `docs/`, which is 1 level under repo
root. Reaching another `docs/` subtree (`docs/how-to/...`) needs exactly 1
`../`; reaching a root-level file needs exactly 2 `../`. Lines 488 and 491
each had one extra `../` level.

**File: `docs/explanation/test-plan-checklist-strategy.md`**

| Line | Before                                                                             | After                                                                           |
| ---- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| 488  | `- **How-to:** [Run Automated Tests](../../how-to/testing/run-automated-tests.md)` | `- **How-to:** [Run Automated Tests](../how-to/testing/run-automated-tests.md)` |
| 491  | `- **Project:** [Main README](../../../README.md)`                                 | `- **Project:** [Main README](../../README.md)`                                 |

Lines 489 and 490 in this same file are Group D (different bug class — a
genuinely missing target, not a depth miscount) and are edited only in
PR-C3b, never in this PR.

### Group C — Same-file anchor bug

GitHub's heading-to-anchor slug algorithm strips emoji characters but leaves
the space that followed the emoji, which becomes a leading `-` in the
generated slug. Confirmed headings in
`docs/explanation/repository-test-explanation-pemula.md`:

| Line | Heading                        | Actual GitHub slug         |
| ---- | ------------------------------ | -------------------------- |
| 25   | `## 🤔 Apa yang Terjadi?`      | `#-apa-yang-terjadi`       |
| 55   | `## 🐛 Kenapa Ada Trouble?`    | `#-kenapa-ada-trouble`     |
| 113  | `## 🔧 Solusi yang Dicoba`     | `#-solusi-yang-dicoba`     |
| 217  | `## ✅ Solusi Final`           | `#-solusi-final`           |
| 258  | `## 📝 Pelajaran yang Didapat` | `#-pelajaran-yang-didapat` |

The 5th heading (line 258, `📝`) was re-confirmed at plan-authoring time to
follow the identical pattern as the first 4 — the brief's one open
verification item is resolved, no exception found.

**File: `docs/explanation/repository-test-explanation-pemula.md`**

| Line | Before                                                 | After                                                   |
| ---- | ------------------------------------------------------ | ------------------------------------------------------- |
| 17   | `1. [Apa yang Terjadi?](#apa-yang-terjadi)`            | `1. [Apa yang Terjadi?](#-apa-yang-terjadi)`            |
| 18   | `2. [Kenapa Ada Trouble?](#kenapa-ada-trouble)`        | `2. [Kenapa Ada Trouble?](#-kenapa-ada-trouble)`        |
| 19   | `3. [Solusi yang Dicoba](#solusi-yang-dicoba)`         | `3. [Solusi yang Dicoba](#-solusi-yang-dicoba)`         |
| 20   | `4. [Solusi Final](#solusi-final)`                     | `4. [Solusi Final](#-solusi-final)`                     |
| 21   | `5. [Pelajaran yang Didapat](#pelajaran-yang-didapat)` | `5. [Pelajaran yang Didapat](#-pelajaran-yang-didapat)` |

Note: `MD051` (link-fragment validation) is disabled in this repo's
`.markdownlint-cli2.jsonc` ("can produce false positives when headings are
auto-generated or contain special characters"), so `markdownlint-cli2` will
not itself flag this bug or confirm the fix — verification for this group
relies on the heading-to-slug mapping table above, not the lint gate.

### Group D — Convert dead forward-references to the planned-marker convention

All 12 distinct targets below were independently re-confirmed missing via
`test -f`/`test -d` at plan-authoring time, with no equivalent content found
under another name (unlike Group A).

**File: `docs/explanation/feature-roadmap-recommendations.md`**

| Line | Before                                                           | After                                                       |
| ---- | ---------------------------------------------------------------- | ----------------------------------------------------------- |
| 1808 | `- [Testing Documentation](/docs/testing/) - Testing strategies` | `- Testing Documentation (🔜 planned) - Testing strategies` |

**File: `docs/explanation/test-plan-checklist-strategy.md`** (lines 489-490
only — 488 and 491 are Group B, already fixed in PR-C3a, not re-touched here)

| Line | Before                                                                                       | After                                                       |
| ---- | -------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| 489  | `- **Reference:** [Test Plan Tracker API](../../reference/testing/test-plan-tracker-api.md)` | `- **Reference:** Test Plan Tracker API (🔜 planned)`       |
| 490  | `- **Tutorial:** [Getting Started with Testing](../../tutorials/testing/getting-started.md)` | `- **Tutorial:** Getting Started with Testing (🔜 planned)` |

**File: `docs/how-to/testing/run-automated-tests.md`** (6 edits across two
line ranges in the same file)

| Line | Before                                                                                                         | After                                                                    |
| ---- | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 358  | `- **Learn to write tests:** [How to Write New Tests](./write-new-tests.md)`                                   | `- **Learn to write tests:** How to Write New Tests (🔜 planned)`        |
| 359  | `- **Debug failures:** [How to Debug Failed Tests](./debug-failed-tests.md)`                                   | `- **Debug failures:** How to Debug Failed Tests (🔜 planned)`           |
| 360  | `- **Understand strategy:** [Test Plan Strategy Explanation](../../explanation/testing/test-plan-strategy.md)` | `- **Understand strategy:** Test Plan Strategy Explanation (🔜 planned)` |
| 361  | `- **API Reference:** [Test Plan Tracker API](../../reference/testing/test-plan-tracker-api.md)`               | `- **API Reference:** Test Plan Tracker API (🔜 planned)`                |
| 381  | `- [Test Plan Tracker API Reference](../../reference/testing/test-plan-tracker-api.md)`                        | `- Test Plan Tracker API Reference (🔜 planned)`                         |
| 382  | `- [Test Strategy Explanation](../../explanation/testing/test-plan-strategy.md)`                               | `- Test Strategy Explanation (🔜 planned)`                               |

Note: `test-plan-tracker-api.md` is referenced at both line 361 and line 381
(2 instances, same target); `test-plan-strategy.md` is referenced at both
line 360 and line 382 (2 instances, same target). Both duplicate-target lines
are converted independently — neither is skipped as "already handled."

**File: `docs/how-to/use-claude-validators.md`**

| Line | Before                                                                                                  | After                                                                        |
| ---- | ------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| 678  | `- [Diátaxis Framework](../explanation/diataxis-framework.md) - Understanding documentation categories` | `- Diátaxis Framework (🔜 planned) - Understanding documentation categories` |

**File: `docs/reference/api-endpoints.md`**

| Line | Before                                                                        | After                                                     |
| ---- | ----------------------------------------------------------------------------- | --------------------------------------------------------- |
| 659  | `- [How to Add API Endpoint](../how-to/add-api-endpoint.md) - Extend the API` | `- How to Add API Endpoint (🔜 planned) - Extend the API` |

**File: `docs/tutorials/getting-started.md`**

| Line | Before                                                                                             | After                                                                                |
| ---- | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| 353  | `- [Your First Registration Tutorial](./first-registration.md) - Deep dive into registration flow` | `- Your First Registration Tutorial (🔜 planned) - Deep dive into registration flow` |
| 360  | `- [Project Architecture](../explanation/architecture.md) - System design overview`                | `- Project Architecture (🔜 planned) - System design overview`                       |
| 364  | `- [Add New API Endpoint](../how-to/add-api-endpoint.md) - Add backend features`                   | `- Add New API Endpoint (🔜 planned) - Add backend features`                         |

**File: `docs/tutorials/testing-guide.md`**

| Line | Before                                                                             | After                                                    |
| ---- | ---------------------------------------------------------------------------------- | -------------------------------------------------------- |
| 442  | `**Next Tutorial**: [Writing Advanced Tests](./advanced-testing.md) (coming soon)` | `**Next Tutorial**: Writing Advanced Tests (🔜 planned)` |

**File: `docs/how-to/run-e2e-tests.md`**

| Line | Before                                                                           | After                                                                |
| ---- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| 303  | `- [Add New API Endpoint](./add-api-endpoint.md) - Extend backend functionality` | `- Add New API Endpoint (🔜 planned) - Extend backend functionality` |
| 304  | `- [Setup Database](./setup-database.md) - Configure PostgreSQL`                 | `- Setup Database (🔜 planned) - Configure PostgreSQL`               |

**`add-api-endpoint.md` is referenced from 3 different files** —
`api-endpoints.md:659`, `getting-started.md:364`, `run-e2e-tests.md:303` — all
3 are converted in this plan; none is skipped, since this is one missing
target with 3 forward-references pointing at it.

### Group D distinct-target inventory (for traceability)

| #   | Target (never existed)                            | Referenced from                                                                                   |
| --- | ------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 1   | `docs/testing/`                                   | `feature-roadmap-recommendations.md:1808`                                                         |
| 2   | `docs/reference/testing/test-plan-tracker-api.md` | `test-plan-checklist-strategy.md:489`, `run-automated-tests.md:361`, `run-automated-tests.md:381` |
| 3   | `docs/tutorials/testing/getting-started.md`       | `test-plan-checklist-strategy.md:490`                                                             |
| 4   | `docs/how-to/testing/write-new-tests.md`          | `run-automated-tests.md:358`                                                                      |
| 5   | `docs/how-to/testing/debug-failed-tests.md`       | `run-automated-tests.md:359`                                                                      |
| 6   | `docs/explanation/testing/test-plan-strategy.md`  | `run-automated-tests.md:360`, `run-automated-tests.md:382`                                        |
| 7   | `docs/explanation/diataxis-framework.md`          | `use-claude-validators.md:678`                                                                    |
| 8   | `docs/how-to/add-api-endpoint.md`                 | `api-endpoints.md:659`, `getting-started.md:364`, `run-e2e-tests.md:303`                          |
| 9   | `docs/tutorials/first-registration.md`            | `getting-started.md:353`                                                                          |
| 10  | `docs/explanation/architecture.md`                | `getting-started.md:360`                                                                          |
| 11  | `docs/tutorials/advanced-testing.md`              | `testing-guide.md:442`                                                                            |
| 12  | `docs/how-to/setup-database.md`                   | `run-e2e-tests.md:304`                                                                            |

12 distinct targets, 17 link instances, 8 source files — matches the brief's
verified `~17 link instances, 12 distinct missing targets` exactly (the
brief's own "7 source files" summary count is the one corrected figure, per
`requirements.md`'s Resolved Decisions table).

## Verification Method

Every phase's implementation tasks follow this loop per file, per
`checklist.md`:

1. **Re-verify immediately before editing**: `grep -n <marker-text>
<file>` to confirm the line number and exact current text still match this
   document, and `test -f <target>` for the before/after targets involved.
2. **Edit**: apply the exact before→after text from the tables above (the
   repo's `format-lint-markdown.sh` PostToolUse hook auto-runs `prettier
--write` and `markdownlint-cli2 --fix` on every Edit/Write to a `.md`
   file).
3. **Lint**: `npx markdownlint-cli2 "<file>"` — must report 0 errors (baseline
   confirmed 0 errors on all 11 files before this plan's edits).
4. **Confirm the fix**: `grep -n` for the old (broken) text — must return 0
   matches; `grep -n` for the new text — must match.

## Testing Strategy

No unit, integration, or E2E test suite covers Markdown link content in this
repository. Verification is exclusively `grep`/`test`/`markdownlint-cli2`
command output, as specified per task in `checklist.md`. `kameravue-ci.yml`
must still pass on every PR (markdown-only changes are not expected to affect
any frontend/backend lint, test, or build target, but CI must be green before
merge per this repo's branch-protection rule).

## Security Considerations

None — this plan makes no code, dependency, configuration, or CI changes.

## Rollback Plan

Each PR is a single, independently revertable unit (`git revert` on the merge
commit) since PR-C3a and PR-C3b touch disjoint concerns (PR-C3a: zero new
content; PR-C3b: text-only delinking). No database, build, or deployment
rollback is applicable.
