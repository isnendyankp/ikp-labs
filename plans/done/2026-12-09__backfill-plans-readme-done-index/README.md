# Backfill plans/README.md Done Index

## Status

✅ **COMPLETED** — Created 2026-12-09, Completed 2026-12-12

## Overview

`plans/README.md`'s "Done (Archived)" tree and "Completed Projects"
Quick Stats section have been silently undercounting reality for a long
time. This exact gap was discovered, confirmed, and explicitly deferred
(never fixed) in at least 4 prior plans this session —
`plans/done/2026-10-28__tooling-nx/`,
`plans/done/2026-10-08__fix-claude-agents-catalog-doc/`,
`plans/done/2026-11-12__fix-plans-readme-stale-index/`, and
`plans/done/2026-12-05__fix-stale-deployment-docs/` — each of which
confirmed the gap existed, then explicitly scoped it out as "a different,
already-identified, deferred problem." This is the dedicated plan that
finally closes it.

**Re-verified scope, corrected from the original task brief.** A naive
whole-file grep for `YYYY-MM-DD__slug` patterns found 43 real folders
missing from the tree. Scoping that same comparison strictly to the
actual tree block (not the whole file) found **45** — two more were
hidden by false negatives: `2024-12-08__e2e-gallery-tests`'s slug appears
only in an unrelated "Naming Convention" prose example, and
`2026-06-02__claude-governance-gap-round-3`'s slug appears only in a
stale `> Note:` footnote that itself documents the exact "forgot to
follow up after `git mv`" bug this plan exists to fix.

**Scope expanded again while applying the agreed bullet-list
methodology.** The existing 28 "Completed Projects" bullets are not
simply "the 16 folders already in the tree." 13 of them already reference
tree-missing folders — 10 of those 13 misdated (almost always using that
folder's `**Created**` date as a stand-in for a real completion date,
which is precisely the kind of unverified assertion this plan exists to
eliminate) and 3 already accurate. One tree-present folder
(`2026-12-05__fix-stale-deployment-docs`) has no bullet at all.
Reconciling all of this — not just adding new bullets — is now understood
to be the real shape of the task: 43 bullets corrected or added (10
corrected + 33 new), 18 left untouched, bringing the total from 28 to the
real 61.

**Three adjacent, related findings were also resolved as part of this
plan**, each surfaced during research rather than invented up front:

1. Both `governance/development/workflow/implementation.md` and
   `.workflow-template.md` document the plan structure using singular
   `requirement.md`. Verified that 52 of 58 plan folders already use
   plural `requirements.md`, that the 6 singular outliers match the
   governance wording (not a typo on their part), and that the governance
   wording was last touched only by unrelated structural-reorganization
   commits — never a deliberate naming decision. Resolved: rename the 6
   outlier folders to plural **and** update both governance docs to
   match, rather than leaving governance 100% stale against the
   convention `.claude/skills/plan-creating-project-plans/SKILL.md`
   (the skill actually driving `plan-maker` today) already uses.
2. A pre-existing box-drawing bug near the `taskly-be-task-crud` /
   `taskly-be-e2e` boundary (a `└──` that isn't actually the last
   sibling) gets fixed for free as part of regenerating the tree
   correctly for all 61 real entries.
3. Several folders' internal status text (header fields, checklist
   completion percentages) contradicts genuine completion. Every one
   independently checked against the live codebase turned out to be
   stale documentation on top of genuinely shipped work — never an
   abandoned or mis-filed plan. This plan records the full list as an
   observation (`technical-design.md`'s Doc-Staleness Observations Log)
   for a future plan to pick up; it does not fix any individual folder's
   internal docs itself.

## Scope at a Glance

**In scope**: backfill all 45 missing tree entries; fix the box-drawing
bug; remove the now-redundant footnote; correct `**Completed
Projects**: 28` to the real `61`; correct or add 43 "Completed Projects"
bullets (10 corrected, 1 added for a tree-present-but-bullet-missing
folder, 32 added for new folders); rename 6 folders' `requirement.md` to
`requirements.md`; update 2 governance docs to match.

**Out of scope**: auditing the 18 existing bullets that are already
correct; fixing any individual archived plan's internal
`README.md`/`checklist.md` staleness; any further investigation beyond
what this plan's research already surfaced; any application code,
Gherkin spec, or `.claude/agents/` change.

Full detail in [`requirements.md`](./requirements.md).

## Documents

- [`requirements.md`](./requirements.md) — Scope, non-scope, all 11
  resolved grill-me decisions and research findings, user stories,
  success criteria
- [`technical-design.md`](./technical-design.md) — Exact before/after
  content for every file touched, the full source-of-truth table for
  every changed/added bullet, the Doc-Staleness Observations Log
- [`checklist.md`](./checklist.md) — Atomic tasks for all 3 PRs plus
  archival

## PR Plan (3 PRs)

| PR       | Content                                                                                                          | Status (this session) |
| -------- | ---------------------------------------------------------------------------------------------------------------- | --------------------- |
| Setup    | Plan setup commit (this plan) — not counted below                                                                | ✅ Merged (PR #368)   |
| 1        | `plans/README.md`: 45-entry tree backfill, box-drawing fix, footnote removal, 28→61 count/bullet-list correction | ✅ Merged (PR #369)   |
| 2        | 2 governance doc updates (`requirement.md` → `requirements.md` wording)                                          | Not started           |
| 3        | 6 folder renames (`requirement.md` → `requirements.md` on disk) + tree update                                    | Not started           |
| Archival | Mark this plan complete, move to `plans/done/` — not counted                                                     | Not started           |

Per Resolved Decision #4 in `requirements.md`: 3 PRs, one per risk class
(pure `plans/README.md` prose; a governance-file edit; renaming files
inside archived plan folders) — maximum rollback granularity, since any
one of the three can be reverted independently of the other two.

**Execution note for this session**: per explicit instruction, only
Phase 0 (this plan's setup PR) and Phase 1 (PR1) are executed now. PR2,
PR3, and the archival PR remain fully specified in `checklist.md` and
`technical-design.md`, ready for a future session to continue without
re-deriving anything.

## Knowledge Capture

No generalizable learnings beyond what was already routed to its
permanent home. The two durable artifacts this plan produced — the
governance-doc fix (Phase 2, `.workflow-template.md` and
`governance/development/workflow/implementation.md` now say
`requirements.md`) and the corrected plan-filename convention (Phase 3,
all 61 archived plan folders now consistently use `requirements.md`) —
were written directly into their correct permanent locations during those
phases. There is no separate pattern, convention, or gotcha to
additionally write up elsewhere.

One item was deliberately surfaced but NOT acted on, recorded here so it
isn't silently dropped: `technical-design.md`'s Doc-Staleness
Observations Log lists several archived plan folders whose internal
`README.md`/`checklist.md` status text contradicts their genuinely
shipped work (e.g. a checklist showing 0% complete for a feature that
demonstrably exists in `apps/kameravue-fe/src/`). Fixing those individual
folders' internal docs is explicitly out of scope for this plan — a
candidate for a future, separately-scoped plan.
