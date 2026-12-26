# Fix LinkedIn History Links

**Status**: ✅ **COMPLETED**
**Created**: 2026-12-26, **Completed**: 2026-12-26

## Outcome

All 5 links fixed (1 relative-path redirect + 4 `(🔜 planned)` markers)
across `docs/linkedin/History/2024/week-5-8.md` and
`docs/linkedin/History/2025/week-21-24.md`.

**Major scope correction, discovered mid-implementation**: this plan
assumed a normal branch → commit → PR → merge workflow for the content
fix, matching every prior plan in this series. That assumption was wrong.
`docs/linkedin/` is listed in `.gitignore` ("Documentation -
Private/Internal folders") and has been untracked since commit `ffe77dc`
(2025-12-14) — the user's own earlier commit explicitly removed it from
the public repo because "these folders contain personal/generated content
that should not be in the public repository... following best practices
from senior's repo" (referencing `ose-public`, whose own `.gitignore`
confirms the same general pattern for machine-local/personal content).
`git ls-files docs/linkedin` returns zero files; the GitHub API confirms
404 for this path — the folder has never been visible on the public repo
and was never meant to be. Its own `docs/linkedin/README.md` states a
purpose of "recruiter visibility," which is stale: that visibility
happens via the actual LinkedIn.com posts (this folder is draft/archive
material for drafting those posts, also used as reference by the
`social-linkedin-post-maker` agent), not via this GitHub repository.

Committing a fix here (via `git add -f`) would have reversed the
2025-12-14 privacy decision, re-exposing ~1,200+ lines of personal content
in the public commit history. The user, informed of this mid-task,
explicitly confirmed: fix the links, keep the directory private exactly
as it already is, do not delete it locally. The fix was applied as a
direct edit to the local working copy only — no `git add`, no commit, no
branch, no PR for the 2 content files. This plan's own tracked documents
(this `README.md`, `checklist.md`, etc.) still go through the normal
plan-setup → archival PR lifecycle, since those files are not gitignored.

**Knowledge Capture**: before assuming a normal branch/PR workflow applies
to any file a future plan in this series touches, check whether it's
gitignored first (`git ls-files <path>`). This series ran 4 prior plans
without ever hitting a gitignored target, so the assumption went
unexamined until this plan surfaced it.

With this plan's completion, the entire 5-plan broken-link-remediation
series (started by the 2026-12-12 link audit) is closed — zero known
broken links remain anywhere in the repo's documentation (public or
private).

## Summary

A fresh full-repo link audit
(`generated-reports/link-audit-2026-12-25-1004.md`) found 25 broken links,
all confined to 2 kinds of historical/archival content explicitly out of
scope for the 3 original completed plans in this series:

- `plans/done/2026-12-16__fix-broken-links-domain-and-paths/`
- `plans/done/2026-12-19__fix-broken-links-part-c1-c2/`
- `plans/done/2026-12-21__fix-broken-links-part-c3/`

The 25 findings split into exactly 2 buckets. A follow-up plan,
`plans/done/2026-12-25__fix-journal-links/` ("Part 1"), already fixed the
20 broken links in `docs/journals/**`. **This plan is "Part 2"** — the
remaining 5 broken links in `docs/linkedin/History/**`, the last
unresolved bucket from that audit.

| Bucket | Location                                                   | Broken links | Files | Fixed by                                           |
| ------ | ---------------------------------------------------------- | ------------ | ----- | -------------------------------------------------- |
| 1      | `docs/journals/**` (dev journals)                          | 20           | 2     | `plans/done/2026-12-25__fix-journal-links/` (done) |
| 2      | `docs/linkedin/History/**` (recruiter-facing post archive) | 5            | 2     | **This plan**                                      |

`docs/linkedin/History/` is explicitly **kept** (not deleted).
`docs/linkedin/README.md` states its purpose: "Track weekly technical
progress for recruiters... demonstrate consistent growth to recruiters,
and maintain portfolio visibility." Deleting it would work against its
own documented purpose, so every fix in this plan is a **link repair**,
never a deletion of LinkedIn post content. The post's own prose is
completely unchanged — only a navigational cross-reference is corrected,
which does not "falsify history."

This plan fixes the 5 broken links in the 2 LinkedIn history files using
the same 2 remediation patterns already established and merged in the 4
prior plans:

1. **Redirect** — if the link's target file genuinely exists somewhere
   else in the repo, point the link at its real current path. Only a
   navigational pointer is corrected.
2. **`(🔜 planned)` marker** — if the link's target genuinely does not
   exist anywhere in the repo (and no suitable general page exists to
   redirect to without overclaiming precision), convert the markdown
   link into the repo's established plain-text `(🔜 planned)` marker
   (first used in `plans/done/2026-12-21__fix-broken-links-part-c3/`).

4 of the 5 edits are `(🔜 planned)` marker conversions; 1 is a redirect
(a genuine relative-path depth bug — the link is one `../` short of
reaching `docs/test-reports/`).

**1 implementation PR** covers both files (5 edits total) — too small to
split further, matching the precedent set by
`plans/done/2026-12-25__fix-journal-links/`'s single implementation PR
(2 files, 20 edits) and `plans/done/2026-12-21__fix-broken-links-part-c3/`'s
PR-C3a (4 files, 11 edits). Plus the standard Phase 0 (plan-setup) PR, a
Phase 1 checklist-sync PR, and a final archival PR, per this repo's
established plan-lifecycle convention — none of the three counted in the
"1 PR" total.

## Scope at a Glance

| File                                       | Redirects | `(🔜 planned)` markers | Total edits |
| ------------------------------------------ | --------- | ---------------------- | ----------- |
| `docs/linkedin/History/2024/week-5-8.md`   | 0         | 1                      | 1           |
| `docs/linkedin/History/2025/week-21-24.md` | 1         | 3                      | 4           |
| **Total**                                  | **1**     | **4**                  | **5**       |

## Why Now

The link-audit series has run 3 original plans fixing the
CRITICAL/HIGH "forward-reference" bucket plus assorted path/anchor bugs,
each explicitly deferring `docs/journals/**` and
`docs/linkedin/History/**` as out-of-scope historical/archival content. A
fresh full-repo audit on 2026-12-25 confirmed these 2 directories were the
**only** remaining broken-link source in the repo (25 total findings, 0
elsewhere). `plans/done/2026-12-25__fix-journal-links/` closed the
`docs/journals/**` half (20 links). **This plan closes the
`docs/linkedin/History/**` half (5 links) — the last remaining bucket.\*\*

**With this plan's completion, the entire 5-plan broken-link-remediation
series (started by the original 2026-12-12 link audit) is fully closed
out — no known broken links remain anywhere in the repo's documentation.**
This is the closing plan of the series:

1. `plans/done/2026-12-16__fix-broken-links-domain-and-paths/`
2. `plans/done/2026-12-19__fix-broken-links-part-c1-c2/`
3. `plans/done/2026-12-21__fix-broken-links-part-c3/`
4. `plans/done/2026-12-25__fix-journal-links/`
5. **This plan** (`2026-12-26__fix-linkedin-history-links`) — series closer

## Documents

- [requirements.md](requirements.md) — Scope, non-scope, resolved
  decisions, user stories, success criteria
- [technical-design.md](technical-design.md) — Exact before/after text for
  every one of the 5 edits, the redirect and `(🔜 planned)` marker
  conventions, and verification method
- [checklist.md](checklist.md) — Phase-by-phase atomic task checklist

## Grill-Me Outcome

A pre-write grill-me pass was run against this plan's orchestrating brief,
addressed to the orchestrating agent (full context, immediate answers)
rather than the end user, per this task's explicit instruction. Every
scope boundary, edit, and target path in the brief was independently
re-verified fresh against the live repository at plan-authoring time
(every `sed -n`/`find -type d`/`cd`-relative `test -d` check below was
re-run, not copied from the brief):

- `sed -n '288,292p' docs/linkedin/History/2024/week-5-8.md` confirms line
  290 reads exactly as the brief described.
- `sed -n '1124,1132p' docs/linkedin/History/2025/week-21-24.md` confirms
  lines 1126, 1128, 1129, and 1130 read exactly as the brief described.
- `find docs/linkedin -type d` returns only `History`, `History/2024`,
  `History/2025`, `History/2026` — no `archive/` subdirectory anywhere
  under `docs/linkedin`, confirming both `archive/`-targeting links (line
  290 and line 1128) are genuinely missing.
- `find docs/linkedin -iname "*template*"` returns nothing — confirming
  line 1126's `template/` target is genuinely missing.
- `(cd docs/linkedin/History/2025 && test -d ../../../test-reports)`
  succeeds; `(cd docs/linkedin/History/2025 && test -d ../../test-reports)`
  fails — confirming line 1130 is a genuine one-`../`-short depth bug, not
  a missing target, and that `docs/test-reports/` exists and is reachable
  via `../../../`.
- `find docs -maxdepth 2 -iname "*implementation-summ*"` returns only
  `docs/reference/implementation-summary.md` (singular) — no
  `docs/implementation-summaries/` directory exists, confirming line
  1129's link should become a `(🔜 planned)` marker rather than a
  redirect to the mismatched singular/general file.
- `ls plans/in-progress/` and `ls plans/done/` confirm the slug
  `2026-12-26__fix-linkedin-history-links` does not collide with any
  existing plan directory.

One genuine open fork was identified and escalated to the orchestrating
agent rather than assumed: the brief's phrasing ("the standard Phase 0
plan-setup PR and a final archival PR") named only 2 non-counted PRs,
while the actual precedent plan
(`plans/done/2026-12-25__fix-journal-links/checklist.md`, Task 1.5) uses
3 non-counted PRs — plan-setup, a standalone Phase 1 checklist-sync PR,
and archival. The orchestrating agent selected **Option A**: mirror the
precedent exactly (3 non-counted PRs: setup, checklist-sync, archival;
1 counted implementation PR). This plan's `checklist.md` reflects that
structure.

No other genuine ambiguity or fork was found — every line number, path,
and existence claim in the brief holds exactly, with zero drift.

A post-write grill-me pass (re-reading all 4 documents end to end,
checking for ambiguity, contradictions, and whether a developer
unfamiliar with this codebase could execute it) is recorded as completed
in `checklist.md`'s Phase 0 notes.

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
- `plans/done/2026-12-25__fix-journal-links/` — "Part 1" precedent (the
  journals half of the same 2026-12-25 audit); this plan's checklist and
  document structure mirror it directly, including the 3-PR non-counted
  lifecycle (setup, checklist-sync, archival)
- `generated-reports/link-audit-2026-12-25-1004.md` — the audit report
  this plan's scope is drawn from
- `docs/linkedin/README.md` — documents the LinkedIn archive's purpose
  (why `docs/linkedin/History/**` is kept, not deleted)
- `AGENTS.md` — merge convention (`gh pr merge --rebase --delete-branch`)
