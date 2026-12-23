# Fix Broken Links: Part C3 (Redirects, Path/Anchor Bugs, Planned-Marker Conversion)

**Status**: ✅ **COMPLETED**
**Created**: 2026-12-21, **Completed**: 2026-12-23

## Outcome

Both implementation PRs merged to `main`: PR-C3a (`#388`, Groups A+B+C) and
PR-C3b (`#390`, Group D). Plan-setup PR `#387`, 2 checklist-sync PRs
(`#389`, `#391`), and this archival PR close out the lifecycle.

On fresh re-verification during implementation, the original "Part C3"
bucket turned out far more heterogeneous than its single "forward-reference"
label suggested: 2 targets believed missing actually existed under different
names (Group A, redirect), 1 more relative-path depth bug matched the
already-known Part B/C1 pattern (Group B), 5 same-file anchors were broken
by a GFM emoji-heading quirk (Group C), and only 12 targets across 8 files
were genuinely never-written pages with no built feature behind them
(Group D) — converted to the `(🔜 planned)` marker convention, adapted from
the senior reference repo `github.com/wahidyankf/ose-public`.

With this plan's completion, every finding from the original
`generated-reports/link-audit-2026-12-12-1323.md` CRITICAL/HIGH forward-
reference bucket is now either fixed, redirected, or explicitly marked
planned — no dead links remain in that category. (MEDIUM false-positives and
LOW-severity findings in archived/historical content were explicitly out of
scope for this entire 3-plan series, per the project's established
historical-content-preservation precedent.)

## Summary

This is the third and final follow-up to a link-audit remediation series:

- `plans/done/2026-12-16__fix-broken-links-domain-and-paths/` fixed dead-domain
  links (Part A) and a relative-path depth bug (Part B).
- `plans/done/2026-12-19__fix-broken-links-part-c1-c2/` fixed 3 miscategorized
  path bugs (C1) and wrote 3 new docs for already-shipped features (C2), and
  explicitly deferred the remaining "Part C3" bucket (~11-13 links believed at
  the time to be purely aspirational forward-references) to its own future
  plan.

Fresh re-verification of that deferred C3 bucket (every target path
independently re-checked via `(cd <source-file-dir> && test -f
<relative-path>)` immediately before this plan was written) found it is **more
heterogeneous** than the prior plan assumed. It splits into four distinct
groups, only one of which is the "write a planned-marker" fix the prior plan
anticipated:

| Group | What                                                                                                                                                                          | Files | Edits |
| ----- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----- | ----- |
| A     | Two "missing" targets turned out to already exist under a different name/path — redirect the link, no new content                                                             | 2     | 4     |
| B     | Same relative-path-depth bug class as the already-fixed Part B/C1 — one file overshoots the repo root by one extra `../`                                                      | 1     | 2     |
| C     | Same-file anchor bug — a Daftar Isi (table of contents) links to anchors that don't match GitHub's emoji-heading slug algorithm                                               | 1     | 5     |
| D     | Genuinely-aspirational dead links with no built feature or equivalent — convert to the `(🔜 planned)` text marker, ose-public convention, instead of writing speculative docs | 8     | 17    |

Groups A, B, and C are all small, zero-new-content, "point at the
already-correct target" mechanical fixes — they are bundled into a single PR
(**PR-C3a**). Group D is the one actual behavior/convention change — removing
dead forward-reference links and replacing them with a plain-text "planned"
marker instead of a hyperlink to a nonexistent page — and ships in its own PR
(**PR-C3b**).

**2 implementation PRs total** (PR-C3a, PR-C3b), plus the standard Phase 0
(plan-setup) PR and a final archival PR, per this repo's established
plan-lifecycle convention (precedent: both prior plans in this series).

## Scope at a Glance

| PR     | What                                                                                                                       | Files touched | Line edits |
| ------ | -------------------------------------------------------------------------------------------------------------------------- | ------------- | ---------- |
| PR-C3a | Groups A + B + C: redirect 2 links to their real existing equivalents, fix a `../` depth bug, fix 5 same-file anchor links | 4             | 11         |
| PR-C3b | Group D: convert 17 dead forward-reference links across 8 files to the `(🔜 planned)` text-marker convention               | 8             | 17         |

2 implementation PRs total, plus the standard Phase 0 (plan-setup) PR and a
final archival PR/step — neither counted in the "2 PR" total.

## Why Now

The C1-C2 plan deferred the whole "Part C3" bucket as a single unit, assuming
every remaining link was a genuinely-aspirational forward-reference needing
the `(🔜 planned)` convention. Re-verifying each target individually (not
trusting the original audit's bucketing, per this plan's own brief) found 4 of
the links actually point at content that now exists under a different
name/path (Group A), 2 more are a known, already-fixed-elsewhere bug class
(`../` depth miscounts, Group B), and 5 are a same-file anchor-generation quirk
unrelated to cross-file linking at all (Group C). Splitting these out avoids
writing unnecessary `(🔜 planned)` markers for links that should instead point
at real, already-written pages, and avoids missing the two mechanically
distinct bug classes (Groups B and C) that the "planned marker" fix would not
have addressed.

## Documents

- [requirements.md](requirements.md) — Scope, non-scope, resolved decisions,
  user stories, success criteria
- [technical-design.md](technical-design.md) — Exact before/after text for
  every edit in every group, the `(🔜 planned)` marker convention
  specification, and verification method
- [checklist.md](checklist.md) — Phase-by-phase atomic task checklist

## Grill-Me Outcome

A pre-write grill-me pass was run against this plan's orchestrating brief.
Every scope boundary, group categorization, PR split, and merge strategy was
already resolved in the brief itself and independently re-verified against the
live repository at plan-authoring time (every `grep -n`/`test -f` check in
`requirements.md` and `technical-design.md` was re-run fresh, not copied from
the brief). This re-verification confirmed, with zero drift:

- Group C's 5th Daftar Isi heading (`## 📝 Pelajaran yang Didapat`, line 258)
  follows the same emoji-leaves-leading-dash pattern as the first 4 confirmed
  headings — the brief's one open "re-confirm before editing" flag is
  resolved, no exception found.
- None of the 11 touched files' line numbers had drifted from the brief,
  including `docs/tutorials/getting-started.md` (lines 353, 360, 364), which
  the brief specifically flagged as at risk of having shifted.
- All 4 Group A redirect targets (`docs/how-to/run-e2e-tests.md`,
  `docs/tutorials/mcp-playwright-setup.md`) and the 2 Group B corrected targets
  resolve via `test -f`.
- All 12 distinct Group D targets independently re-confirmed as missing via
  `test -f`/`test -d` at plan-authoring time.
- All 11 files this plan touches currently pass `markdownlint-cli2` with 0
  violations (baseline confirmed before any edit).

No genuine fork remained open for you to decide — the items below were
resolved autonomously as plan-authoring defaults, matching this series'
established precedent (`plans/done/2026-12-19__fix-broken-links-part-c1-c2/`),
since none of them changes scope or outcome:

- **One count correction in the brief**: the brief's Group D summary line said
  "7 source files" but its own enumerated per-file edit list names 8 distinct
  file paths (`feature-roadmap-recommendations.md`,
  `test-plan-checklist-strategy.md`, `run-automated-tests.md`,
  `use-claude-validators.md`, `api-endpoints.md`, `getting-started.md`,
  `testing-guide.md`, `run-e2e-tests.md`). The "~17 link instances" and "12
  distinct missing targets" counts in the same brief line are both verified
  accurate. This plan uses **8 files** throughout; the edit list itself (the
  ground truth) is unchanged.
- **Commit granularity**: 1 commit per file, matching PR-C1's established
  precedent in the prior plan (4 commits in PR-C3a for 4 files; 8 commits in
  PR-C3b for 8 files).
- **Phase ordering**: PR-C3a before PR-C3b, sequential with gates — chosen for
  a clean, single-threaded execution trail matching the precedent plan's
  style, not because of a real dependency between the two PRs.
- **Checklist-sync commits**: following this repo's actual observed practice
  (see `git log`: standalone commits like "docs(plan): mark round-5 phase 2
  pr4 checklist complete"), each phase's checklist-completion update is its
  own small follow-up PR rather than folded into the implementation PR —
  neither counted in the "2 PR" total.

A post-write grill-me pass (re-reading all 4 documents end to end, checking
for ambiguity, contradictions, and whether a developer unfamiliar with this
codebase could execute it without further research) is recorded as completed
in `checklist.md`'s Phase 0 notes.

## Related Documentation

- `plans/done/2026-12-16__fix-broken-links-domain-and-paths/` — Part A/B
  precedent
- `plans/done/2026-12-19__fix-broken-links-part-c1-c2/` — Part C1/C2
  precedent; its `README.md` "Why Now" section documents the deferral of this
  plan's scope and the user's prior decision to use the ose-public `(🔜
planned)` convention for genuinely-aspirational links
- `AGENTS.md` — merge convention (`gh pr merge --rebase --delete-branch`)
