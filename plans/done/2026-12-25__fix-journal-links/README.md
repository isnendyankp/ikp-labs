# Fix Journal Links

**Status**: ✅ **COMPLETED**
**Created**: 2026-12-25, **Completed**: 2026-12-25

## Outcome

The implementation PR (`#394`) merged to `main`, fixing all 20 links across
both journal files (19 redirects + 1 `(🔜 planned)` marker). Plan-setup PR
(`#393`), checklist-sync PR (`#395`), and this archival PR close out the
lifecycle.

One correction surfaced during implementation (already recorded in
`requirements.md`'s Resolved Decisions and carried through
`technical-design.md`): the original audit claimed `tests/fixtures/README.md`
"never existed," but independent re-verification found it does exist at
`apps/kameravue-fe-e2e/fixtures/README.md` — reclassified from a
`(🔜 planned)` marker to a redirect before any edit was applied.

`docs/linkedin/History/**` (5 broken links, 2 files — "Part 2") remains
deferred to a separate future plan, per this plan's explicitly stated scope
boundary.

## Summary

A fresh full-repo link audit
(`generated-reports/link-audit-2026-12-25-1004.md`) found 25 broken links,
all confined to 2 kinds of historical/archival content explicitly out of
scope for the 3 prior completed plans in this series:

- `plans/done/2026-12-16__fix-broken-links-domain-and-paths/`
- `plans/done/2026-12-19__fix-broken-links-part-c1-c2/`
- `plans/done/2026-12-21__fix-broken-links-part-c3/`

The 25 findings split into exactly 2 buckets:

| Bucket | Location                                                   | Broken links | Files | Scope of this plan                                    |
| ------ | ---------------------------------------------------------- | ------------ | ----- | ----------------------------------------------------- |
| 1      | `docs/journals/**` (dev journals)                          | 20           | 2     | **In scope — this plan**                              |
| 2      | `docs/linkedin/History/**` (recruiter-facing post archive) | 5            | 2     | **Out of scope — deferred to a future "Part 2" plan** |

Both `docs/journals/` and `docs/linkedin/History/` are explicitly **kept**
(not deleted). `docs/journals/README.md` states journals "capture the
'when' and 'what happened' of development"; `docs/linkedin/README.md`
states the LinkedIn archive exists to "demonstrate consistent growth to
recruiters, and maintain portfolio visibility." Deleting either directory
would work against its own documented purpose, so every fix in this plan
is a **link repair**, never a deletion of journal content.

This plan fixes the 20 broken links in the 2 journal files using the same
2 remediation patterns already established and merged in the 3 prior
plans:

1. **Redirect** — if the link's target file genuinely exists somewhere else
   in the repo, point the link at its real current path. The journal's
   prose and claims are completely unchanged; only a navigational pointer
   is corrected. This is the same logic the 3 prior plans already applied
   to other archival-adjacent content — it does not "falsify history."
2. **`(🔜 planned)` marker** — if the link's target genuinely does not
   exist anywhere in the repo, convert the markdown link into the repo's
   established plain-text `(🔜 planned)` marker (first used in
   `plans/done/2026-12-21__fix-broken-links-part-c3/`).

19 of the 20 edits are redirects; 1 is a `(🔜 planned)` marker conversion
(the API reference link has no built feature behind it and no suitable
general page to redirect to).

**1 implementation PR** covers both files (20 edits total) — small enough
that further splitting would be artificial, matching the precedent set by
`plans/done/2026-12-21__fix-broken-links-part-c3/`'s PR-C3a, which bundled
4 files/11 edits of mixed redirect+marker work into a single PR. Plus the
standard Phase 0 (plan-setup) PR and a final archival PR, per this repo's
established plan-lifecycle convention — neither counted in the "1 PR"
total.

## Scope at a Glance

| File                                                                | Redirects | `(🔜 planned)` markers | Total edits |
| ------------------------------------------------------------------- | --------- | ---------------------- | ----------- |
| `docs/journals/2025-11/e2e-tests-final-results.md`                  | 17        | 1                      | 18          |
| `docs/journals/2025-11/profile-picture-e2e-tests-implementation.md` | 2         | 0                      | 2           |
| **Total**                                                           | **19**    | **1**                  | **20**      |

## Why Now

The link-audit series has run 3 prior plans fixing the CRITICAL/HIGH
"forward-reference" bucket plus assorted path/anchor bugs. Each prior plan
explicitly deferred `docs/journals/**` and `docs/linkedin/History/**` as
out-of-scope historical/archival content. A fresh full-repo audit run on
2026-12-25 confirms these 2 directories are now the **only** remaining
broken-link source in the repo (25 total findings, 0 elsewhere). This plan
closes out the `docs/journals/**` half (20 links); the `docs/linkedin/
History/**` half (5 links) is deliberately deferred to a separate future
plan, consistent with how Part C3 was itself deferred from the C1/C2 plan
and later picked up on its own.

## Documents

- [requirements.md](requirements.md) — Scope, non-scope, resolved
  decisions, user stories, success criteria
- [technical-design.md](technical-design.md) — Exact before/after text for
  every one of the 20 edits, the redirect and `(🔜 planned)` marker
  conventions, and verification method
- [checklist.md](checklist.md) — Phase-by-phase atomic task checklist

## Grill-Me Outcome

A pre-write grill-me pass was run against this plan's orchestrating brief,
addressed to the orchestrating agent (full context, immediate answers)
rather than the end user, per this task's explicit instruction. Every
scope boundary, edit, and target path in the brief was independently
re-verified fresh against the live repository at plan-authoring time
(every `grep -n`/`test -f`/`sed -n` check below was re-run, not copied
from the brief):

- `grep -c '../tests/e2e/profile-picture.spec.ts'` against
  `e2e-tests-final-results.md` returns exactly **14** — the find-and-
  replace-all substring is confirmed safe; it appears nowhere else in the
  file in a different context.
- All 14 corresponding lines (20, 26, 32, 38, 44, 50, 56, 62, 68, 74, 99,
  106, 112, 118) read exactly as the brief described — no line-number
  drift.
- Line 180's fixtures link and lines 267-269's how-to/API/plan links all
  read exactly as the brief described.
- `apps/kameravue-fe-e2e/tests/profile-picture.spec.ts`,
  `apps/kameravue-fe-e2e/fixtures/` (directory),
  `docs/how-to/upload-profile-picture.md`, and
  `plans/done/2024-11-04__profile-picture-e2e/README.md` all exist,
  confirming every proposed redirect target.
- `docs/reference/api/profile-picture-endpoints.md` does **not** exist
  anywhere in the repo (`test -f` fails) — confirming the one `(🔜
planned)` marker conversion is correct, not a missed redirect.
- `profile-picture-e2e-tests-implementation.md` lines 19-20 read exactly
  as the brief described.
- `apps/kameravue-fe-e2e/fixtures/README.md` **does exist** and opens with
  `# Test Fixtures` — confirming the brief's correction of the original
  audit report (which wrongly called this target "never existed") is
  itself accurate. This is a redirect, not a `(🔜 planned)` marker.

No genuine ambiguity or fork was found during this re-verification — every
line number, path, and existence claim in the brief holds exactly, with
zero drift. No question needed to be escalated.

A post-write grill-me pass (re-reading all 4 documents end to end, checking
for ambiguity, contradictions, and whether a developer unfamiliar with this
codebase could execute it) is recorded as completed in `checklist.md`'s
Phase 0 notes.

## Knowledge Capture

Not yet resolved — deferred to Phase 2 of `checklist.md`, immediately
before archival.

## Related Documentation

- `plans/done/2026-12-16__fix-broken-links-domain-and-paths/` — Part A/B
  precedent
- `plans/done/2026-12-19__fix-broken-links-part-c1-c2/` — Part C1/C2
  precedent
- `plans/done/2026-12-21__fix-broken-links-part-c3/` — Part C3 precedent;
  originated the `(🔜 planned)` marker convention this plan reuses
- `generated-reports/link-audit-2026-12-25-1004.md` — the audit report this
  plan's scope is drawn from
- `docs/journals/README.md` — documents journals' purpose (why the
  directory is kept, not deleted)
- `docs/linkedin/README.md` — documents the LinkedIn archive's purpose
  (why `docs/linkedin/History/**` is also kept; its 5 broken links are
  deferred to a future "Part 2" plan, not fixed here)
- `AGENTS.md` — merge convention (`gh pr merge --rebase --delete-branch`)
