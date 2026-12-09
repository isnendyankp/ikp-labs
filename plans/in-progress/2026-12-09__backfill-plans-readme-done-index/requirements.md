# Backfill plans/README.md Done Index - Requirements

## Resolved Decisions (Grill-Me Outcomes)

Five questions were grilled and explicitly resolved before writing this
plan (#1-#5). Six additional findings (#6-#11) surfaced during the
research pass that followed — each is recorded here for the same
self-explanatory reason Decision #8 was recorded in
`plans/done/2026-11-12__fix-plans-readme-stale-index/requirements.md`: a
fact discovered while executing an already-resolved decision, not a fresh
open question.

1. **Methodology for the "Completed Projects" bullet-list (title + date)**
   — Resolved: **full per-entry judgment**. For every affected folder,
   read its own `README.md` (and `checklist.md` when the README is
   ambiguous or contradictory) and apply this exact precedence:
   1. An explicit `**Completed**:` (or equivalent clearly-labeled
      completed-date) field in the folder's own `README.md`.
   2. Else, the single most credible other completion signal in the
      folder's own text (a `checklist.md` footer's "Last Updated" date
      paired with a 100%-or-near-100%-complete status, an "Actual
      Completion" field, a closing changelog entry).
   3. Else, **omit the date** and list the title only. A bare `**Created**`
      date is never substituted as a stand-in completion date — doing so
      asserts a fact the documents don't actually support, which is the
      exact failure mode this plan exists to eliminate.
      Title is derived from the file's own `#` heading, cleaned to a short
      human title matching the existing style (e.g. "Fix README Deploy Path
      and Archive Vercel Plan").

2. **The 6 `requirement.md`-vs-`requirements.md` naming inconsistency** —
   Resolved: **rename all 6 folders' `requirement.md` to `requirements.md`**
   (`2026-03-10__public-gallery`, `2026-03-21__fix-specs-readme`,
   `2026-03-22__add-missing-specs`, `2026-03-25__nx-migration`,
   `2026-04-01__rename-workflows-kameravue`,
   `2026-04-07__nx-native-test-structure`), plus trivial same-folder
   text fixes to each folder's own `checklist.md`/`requirement.md`
   cross-references that name the old filename. Verified zero external
   cross-references exist anywhere else in the repo
   (`grep -rn "requirement\.md"` outside these 6 folders matches only
   `.workflow-template.md:64` and
   `governance/development/workflow/implementation.md:64` — see Decision
   #2b).
   - **2b. Governance template reconciliation** — discovered while
     verifying Decision #2's safety: both `.workflow-template.md:64` and
     `governance/development/workflow/implementation.md:64` document the
     plan structure using singular `requirement.md`, not plural. Verified
     this is the stale party, not the 6 folders: `find plans/done
plans/in-progress plans/backlog -iname "requirements.md" | wc -l` →
     **52**; `-iname "requirement.md"` → **6**. `git log --oneline -1` on
     the two commits that last touched that line
     (`7cec0919` "docs: restructure governance into hierarchical folders",
     `b8942f2c` "docs: integrate governance into workflow and explanation
     docs") confirms both were unrelated structural-reorganization commits,
     not a deliberate singular-vs-plural naming decision. `.claude/skills/
plan-creating-project-plans/SKILL.md` — the skill actively driving
     `plan-maker` today — already says `requirements.md` (plural)
     explicitly. Resolved: **rename the 6 folders to plural AND update
     both governance docs to say `requirements.md`**, bringing governance
     documentation in line with the convention actually in use, rather
     than leaving a now-100%-stale governance template un-reconciled.

3. **Pre-existing box-drawing bug near the taskly-be entries** — Resolved:
   **fix it as part of this plan's tree rewrite**. Confirmed at
   `plans/README.md` lines 110-119 (as of 2026-12-09):
   `2026-07-03__taskly-be-task-crud/` closes with `└──` (implying "last
   sibling") while `2026-07-06__taskly-be-e2e/` immediately follows as
   another sibling using `├──` — the tree already misrepresents its own
   nesting, independent of the 45-entry backfill. Since the entire tree is
   being regenerated with correct `├──`/`└──` placement for all 61 real
   entries in chronological order, this bug is corrected as a side effect
   of doing the rewrite correctly — no separately scoped effort.

4. **PR granularity** — Resolved: **3 PRs**, one per risk class:
   - **PR1**: the tree/count/bullet-list backfill (all `plans/README.md`
     changes — tree entries, Quick Stats count, bullet list, box-drawing
     fix, stale footnote removal). Pure prose in one file.
   - **PR2**: the 2 governance doc updates (`governance/development/
workflow/implementation.md`, `.workflow-template.md`). A governance-
     file edit — the one category `AGENTS.md` flags as needing explicit
     instruction, kept isolated from PR1's much larger mechanical diff.
   - **PR3**: the 6 folder renames (`git mv` + same-folder text fixes
     inside `plans/done/`). Touches archived-plan content files, a
     different risk class from either PR1 or PR2.
     Maximum rollback granularity: if any one PR needs reverting, the other
     two remain independently intact.

5. **Whether all 61 `plans/done/` folders count as "Completed Projects"**
   — Resolved: **count all 61; note the doc-staleness pattern as an
   observation, exclude nothing**. Every folder spot-checked with a
   suspicious internal status (stale "In Progress" header, 0%-checked
   checklist, or similar) turned out, on independent verification against
   the live codebase, to be genuinely shipped work with stale internal
   docs — never an abandoned or mis-filed plan. See the Doc-Staleness
   Observations Log in `technical-design.md` for the full list of folders
   checked and what was found in each.

6. **Corrected missing-tree-entry count: 45, not 43** — The task brief's
   original 43-slug list was gathered via a whole-file grep for
   `YYYY-MM-DD__slug` patterns, which produces false negatives when a slug
   appears in `plans/README.md` outside the actual tree block (e.g. in
   prose or a footnote). Re-running the comparison scoped strictly to the
   "Done (Archived)" tree block (`sed -n '89,164p' plans/README.md` as of
   2026-12-09) against `ls plans/done/` found **45** real missing entries:
   the original 43, plus `2024-12-08__e2e-gallery-tests` (its slug only
   appears in the unrelated "Naming Convention" example section at line 73) and `2026-06-02__claude-governance-gap-round-3` (only mentioned in
   a stale footnote at line 174 — `> Note: ...moved to done/ on
2026-06-20` — that was never followed up with an actual tree entry,
   the exact "forgot the git-mv follow-up" bug class this plan exists to
   fix). Zero orphaned tree entries were found (every slug currently in
   the tree block corresponds to a real folder on disk).

7. **Scope of the bullet-list fix expanded from "add N missing bullets" to
   "reconcile every affected bullet"** — Discovered while applying
   Decision #1's methodology: the existing 28 "Completed Projects"
   bullets are not simply the 16 folders already in the tree. **13 of the
   28** already reference folders from the 45 tree-missing list. Of
   those 13, **10 are misdated** — almost always using that folder's
   `**Created**` date rather than any real completion signal, which is
   exactly the violation Decision #1's precedence rule forbids — and
   **3 are already accurate** (`2024-12-27__test-fixes-e2e-frontend-unit`,
   `2025-01-05__claude-agents-infrastructure`,
   `2026-06-02__claude-governance-gap-round-3`), needing no change to
   their bullet text at all, only their tree entry. **1 of the 16
   tree-present folders** (`2026-12-05__fix-stale-deployment-docs`) has no
   bullet at all despite already being correctly in the tree. Resolved (a
   natural extension of Decision #1, not a new decision axis): correct
   the 10 misdated bullets to their real completion signal (or remove the
   date entirely where no real signal exists), add a new bullet for the 1
   tree-present-but-bullet-missing folder, and add new bullets for the
   remaining 32 completely-new folders. This corrects or adds **43**
   bullets total (10 corrected + 33 new); the other **18** existing
   bullets (15 for tree-present folders already fully correct, plus the 3
   tree-missing-but-already-accurate bullets just named) are left
   untouched. Final count: 28 → 61.

8. **Title collision between two unrelated folders** — Discovered during
   title derivation: `2024-12-27__test-fixes-e2e-frontend-unit` (existing,
   correct, untouched bullet: "E2E Test Fixes (Dec 27, 2024)") and
   `2026-03-11__e2e-test-fixes` (new) would both naturally derive the
   identical display title "E2E Test Fixes". Resolved: the new 2026-03-11
   entry is disambiguated to "E2E Test Fixes (Public Gallery Follow-up)",
   reflecting its own README's stated context (fixing E2E failures "after
   public gallery feature implementation"). The older, already-correct
   bullet is left exactly as-is.

9. **Stale footnote cleanup** — The `> Note: \`2026-06-02\_\_claude-
   governance-gap-round-3/\` moved to \`done/\` on 2026-06-20.`footnote
(line 174) becomes redundant once that folder's tree entry exists
properly (Decision #6) and is removed in PR1, consistent with the other
four`> Note:` lines in that block, each of which exists only because
   its subject was not yet reflected in the tree/count at the time it was
   written.

10. **Bullet-list ordering** — The existing 28-bullet list used an
    inconsistent order: reverse-chronological (newest first) for its first
    8 entries, then forward-chronological (oldest first) for the
    remaining 20. Resolved (a formatting judgment call, not a fresh grill
    question): the full 61-entry list adopts one consistent order,
    reverse-chronological (newest first), matching the first 8 entries'
    convention — the more useful default for a "recently completed"
    stats readout. Entries with no displayed date (Decision #1, case 3)
    are positioned using their own `**Created**` date as a sort-only key
    (never displayed) so their chronological position is still
    defensible even though no date text appears next to them.

11. **Scope boundary: the already-correct 15 (of 28) existing bullets for
    tree-present folders are not re-audited.** Decision #1's full-judgment
    methodology was applied to the 43 folders affected by Decisions #6-#7
    (the 45 tree-missing folders minus the 2 whose bullet was already
    accurate, plus the 1 tree-present-but-bullet-missing folder — see
    Decision #7's exact 10/32/1 breakdown). A few of the 15 bullets
    belonging to tree-present folders (left untouched, separate from the
    3 tree-missing-but-already-accurate ones in Decision #7) have
    minor-looking date discrepancies against their own folder's slug date
    (e.g. "Fix Claude Agents Catalog Doc (Oct 15, 2026)" vs. folder slug
    `2026-10-08__fix-claude-agents-catalog-doc`), but auditing the
    accuracy of bullets that are not missing and not found during this
    plan's research is a different, unrelated task — explicitly out of
    scope here (see Non-Scope below).

## Scope Definition

### In Scope

- **Add tree entries** for all 45 real folders currently missing from
  `plans/README.md`'s "Done (Archived)" tree block, with each entry's
  exact real file listing (most are the standard 4-file
  `README.md`/`requirements.md`/`technical-design.md`/`checklist.md` set;
  6 show `requirement.md` singular as their real PR1-time filename; 3
  show only `README.md` + `checklist.md`, their real complete contents).
- **Fix** the pre-existing box-drawing inconsistency at the
  `taskly-be-task-crud` / `taskly-be-e2e` boundary as part of the same
  tree rewrite (Decision #3).
- **Remove** the now-redundant `2026-06-02__claude-governance-gap-round-3`
  footnote once its tree entry is added (Decision #9).
- **Update** `**Completed Projects**: 28` to `**Completed Projects**: 61`
  (re-verified at implementation time — see Non-Scope's re-verification
  note).
- **Correct or add** all 43 affected "Completed Projects" bullets per
  Decisions #1 and #7: 10 corrected (wrong date removed or replaced with
  the real completion signal), 1 added for a tree-present-but-bullet-
  missing folder, 32 added for completely new folders. The remaining 18
  existing bullets (15 for tree-present folders, 3 for tree-missing
  folders whose bullet was already accurate) are left untouched.
- **Reorder** the full 61-entry bullet list to one consistent
  reverse-chronological order (Decision #10).
- **Rename** `requirement.md` → `requirements.md` in the 6 identified
  folders under `plans/done/`, including each folder's own same-folder
  cross-references to the old filename (PR3).
- **Update** `.workflow-template.md` and `governance/development/
workflow/implementation.md` to say `requirements.md` instead of
  `requirement.md` (PR2, Decision #2b).
- **Record** the doc-staleness pattern observed across multiple folders
  (stale internal status contradicted by verified-shipped code) as a
  named log in `technical-design.md`, per Decision #5 — an observation,
  not a fix to any individual folder's internal docs.
- **Re-verify** every count, file listing, and header claim in this plan
  directly against the repository at implementation time (not just trust
  this document), per the repo's "Pre-Write Verification
  (Anti-Hallucination)" rule — time may have passed since this plan was
  written, and more plans may have completed in the interim.

### Non-Scope

- **Auditing or correcting any of the 15 existing bullets that already
  belong to tree-present folders** (Decision #11) — e.g. "Fix Claude
  Agents Catalog Doc (Oct 15, 2026)"'s minor date discrepancy against its
  folder's slug date. Not touched by this plan; a different, unrelated
  task if ever pursued.
- **Fixing the internal `README.md`/`checklist.md` content of any
  individual archived plan folder** (e.g. updating
  `2026-01-29__mobile-ux-improvements/README.md`'s stale "In Progress"
  status, or checking its 176 unchecked checklist boxes). This plan only
  touches `plans/README.md` (PR1), the 2 governance docs (PR2), and the 6
  renamed files plus their own same-folder cross-references (PR3). The
  doc-staleness pattern is recorded as an observation for a future,
  separate plan to pick up — not fixed here.
- **Any further investigation beyond what this plan's research already
  found.** Decision #5 resolved on "note the pattern, exclude nothing" —
  this plan does not spot-check all 61 folders against the live codebase,
  only the handful where a genuine internal contradiction was already
  found while deriving titles/dates.
- **Any Gherkin spec, agent file, skill file (other than the direct
  governance-doc edits in PR2), or application code change.** This plan
  is documentation/index correction plus file renames across
  `plans/README.md`, 2 governance docs, and 6 archived-plan folders. No
  `.claude/agents/`, `specs/`, or `apps/` file is touched.
- **Changing the plan-lifecycle template itself** (e.g. adding a new
  automated check that prevents this class of bug recurring) —
  `plans/README.md`'s existing "Step 4: Move to Done" instructions
  already carry the "after the git mv, also..." follow-up checklist added
  by `plans/done/2026-11-12__fix-plans-readme-stale-index/`; this plan
  does not add further process documentation.

## User Stories

### User Story 1: Developer trusts the Done (Archived) tree

As a developer browsing `plans/README.md` to find a completed plan's exact
file contents
I want the "Done (Archived)" tree to list every real folder under
`plans/done/` with its real file names
So that I don't have to run `ls plans/done/` myself to find out what
actually exists

**Acceptance Criteria:**

```gherkin
Scenario: Every real done/ folder appears in the tree
  Given plans/README.md's "Done (Archived)" tree has been backfilled
  When a developer runs `ls plans/done/` and compares it to the tree listing
  Then every one of the 61 real folders appears exactly once, with its real file names
```

```gherkin
Scenario: Box-drawing characters correctly reflect nesting
  Given plans/README.md's "Done (Archived)" tree has been regenerated
  When a developer inspects any top-level entry's prefix character
  Then only the true last top-level entry uses "└──"; every other entry uses "├──"
```

### User Story 2: Developer trusts the Completed Projects count and list

As a developer scanning `plans/README.md`'s "Quick Stats" section for a
fast status summary
I want the `**Completed Projects**` count and its bullet list to match the
real number of archived plans and their real completion signals
So that the summary doesn't understate reality or assert a completion date
that isn't actually documented anywhere

**Acceptance Criteria:**

```gherkin
Scenario: Completed Projects count matches the real folder count
  Given plans/README.md's Quick Stats section has been updated
  When a developer runs `ls plans/done/ | wc -l`
  Then the result exactly matches the `**Completed Projects**` number
```

```gherkin
Scenario: Every bullet's date is either a real completion signal or absent
  Given plans/README.md's Completed Projects bullet list has been corrected
  When a developer checks any dated bullet against its folder's own README.md or checklist.md
  Then the date matches an explicit Completed field or another real completion signal in that folder's own text — never a bare Created date used as a substitute
```

### User Story 3: Developer finds consistent plan-document filenames

As a developer opening any archived plan folder expecting the standard
4-document system
I want every folder to use the same `requirements.md` filename, matching
both the governance template and the actual convention used by 55 of 61
plans
So that I don't have to guess whether a given folder uses singular or
plural naming

**Acceptance Criteria:**

```gherkin
Scenario: All plan folders use the plural filename
  Given this plan's PR3 has renamed the 6 outlier folders
  When a developer runs `find plans/done plans/in-progress plans/backlog -iname "requirement.md"`
  Then zero matches are returned
```

```gherkin
Scenario: Governance template matches the real convention
  Given this plan's PR2 has updated the governance docs
  When a developer reads governance/development/workflow/implementation.md's plan-structure example
  Then it shows requirements.md (plural), matching every real plan folder
```

## Success Criteria

- `plans/README.md`'s "Done (Archived)" tree contains exactly 61
  top-level entries, matching `ls plans/done/ | wc -l` at the time PR1
  merges.
- `plans/README.md`'s `**Completed Projects**` count matches that same
  number, with exactly 61 bullets below it, none asserting a date not
  backed by that folder's own documented completion signal.
- `.workflow-template.md` and `governance/development/workflow/
implementation.md` both say `requirements.md`.
- `find plans/done plans/in-progress plans/backlog -iname "requirement.md"`
  returns zero matches.
- No orphaned tree entry (a slug in the tree with no corresponding real
  folder) exists.
- All 3 PRs merged to `main` independently, each passing this repo's
  standard PR checks.
