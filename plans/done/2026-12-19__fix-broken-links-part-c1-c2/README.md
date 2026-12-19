# Fix Broken Links: Part C1 (Miscategorized Paths) and Part C2 (Retroactive Docs)

**Status**: ✅ **COMPLETED**
**Created**: 2026-12-19, **Completed**: 2026-12-19

## Outcome

All 4 implementation PRs merged to `main`: PR-C1 (#382), PR-C2a (#383), PR-C2b
(#384), PR-C2c (#385). Plan-setup PR #381 and this archival PR close out the
lifecycle. No scope corrections were needed during implementation — every
grounding fact in `technical-design.md` held unchanged through to merge, and
all `grep`/`test` verification commands passed on the first try on `main`
after each PR.

## Summary

This is a follow-up to `plans/done/2026-12-16__fix-broken-links-domain-and-paths/`,
which fixed Part A (dead-domain links) and Part B (relative-path depth bugs) from
`generated-reports/link-audit-2026-12-12-1323.md`. That audit also flagged a third
bucket — "Part C" — of ~36 forward-reference links in `docs/**` pointing to pages
that were never written. Closer inspection (this plan's own pre-write research)
found Part C actually splits into three sub-groups of very different nature:

- **C1** — the audit miscategorized these: the target files **already exist**, just
  at the wrong relative path (the same bug class as the already-fixed Part B,
  simply missed by the audit's bucketing). 3 files, 1 PR.
- **C2** — links to doc pages that genuinely don't exist yet, but whose underlying
  feature is already fully built and shipped — so writing the doc is retroactive
  documentation of real functionality, not speculative writing. 3 new docs, 3 PRs
  (one doc per PR, per this plan's explicit user preference for smaller, easier-to-
  rollback PRs).
- **C3** — links to doc pages that are genuinely aspirational, with no corresponding
  built feature. **Out of scope for this plan**, deferred to a separate future plan
  that will apply an "ose-public"-style 🔜 Coming-Soon status-marker convention
  instead of linking to a nonexistent page. See `requirements.md`'s Non-Scope
  section for the full 11-file C3 list (for awareness only — nothing in that list is
  touched here).

This plan covers **only C1 + C2**: 4 implementation PRs total (PR-C1, PR-C2a,
PR-C2b, PR-C2c), plus the standard Phase 0 (plan-setup) PR and a final archival PR,
per this repo's established plan-lifecycle convention (precedent:
`plans/done/2026-12-16__fix-broken-links-domain-and-paths/`,
`plans/done/2026-12-09__backfill-plans-readme-done-index/`).

## Scope at a Glance

| Part | What                                                                                     | Files/Docs | PR     |
| ---- | ---------------------------------------------------------------------------------------- | ---------- | ------ |
| C1   | Fix 3 files the audit miscategorized as "missing" — targets exist, paths/names are stale | 3          | PR-C1  |
| C2a  | Write `docs/how-to/upload-photos.md` (gallery photo upload, already shipped)             | 1 new doc  | PR-C2a |
| C2b  | Write `docs/how-to/like-favorite-photos.md` (likes + favorites, already shipped)         | 1 new doc  | PR-C2b |
| C2c  | Write `docs/explanation/cors-configuration.md` (CORS config, already shipped)            | 1 new doc  | PR-C2c |

4 implementation PRs total, plus the standard Phase 0 (plan-setup) PR and a final
archival PR/step — neither counted in the "4 PR" total.

## Why Now

The prior plan explicitly deferred all of Part C as a single ~36-link bucket. On
inspection, lumping C1 (a trivial path fix, already-proven-safe pattern from Part B)
and C2 (writing real documentation for real shipped features) together with C3
(genuinely aspirational pages) would have meant either fixing nothing or writing
speculative docs for unbuilt features. Splitting the bucket lets C1 and C2 ship
tonight while C3 waits for its own plan and convention (the 🔜 Coming-Soon marker).

## Documents

- [requirements.md](requirements.md) — Scope, non-scope (including the full C3
  list), resolved decisions, user stories, success criteria
- [technical-design.md](technical-design.md) — Exact before/after text for every
  C1 edit; structural outline and grounding facts for every C2 doc; architecture
  diagrams
- [checklist.md](checklist.md) — Phase-by-phase atomic task checklist

## Grill-Me Outcome

A pre-write grill-me pass was run against this plan's orchestrating brief. Every
scope boundary, PR split, merge strategy, and content-direction question was
already resolved in the brief itself and independently re-verified against the live
repository (all `grep -n`/`test -f` checks in `requirements.md` and
`technical-design.md` were re-run fresh at plan-authoring time, not copied from the
brief). No genuine fork remained open — the two judgment calls below were decided
autonomously as plan-authoring defaults, not escalated, since neither changes scope
or outcome:

- **Commit granularity within PR-C1**: 1 commit per file (3 commits in 1 PR),
  matching this repo's established pattern of one commit per logical file-group
  change (see the precedent plan's PR-B1/PR-B2 commit history).
- **Phase ordering for C2a/b/c**: sequential phases with gates, even though the 3
  new docs are logically independent and could ship in any order or in parallel.
  Chosen for a clean, single-threaded execution trail matching the precedent
  plan's style, not because of a real dependency.

A post-write grill-me pass (re-reading all 4 documents end to end, checking for
ambiguity, contradictions, and whether a developer unfamiliar with this codebase
could execute it without further research) is recorded as completed in
`checklist.md`'s Phase 0 notes.

## Related Documentation

- [Link Audit Report](../../../generated-reports/link-audit-2026-12-12-1323.md)
- [Prior Plan: Fix Broken Links (Domain Migration and Relative-Path Bugs)](../../done/2026-12-16__fix-broken-links-domain-and-paths/README.md)
- [Plans Index](../../README.md)
