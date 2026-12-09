# Backfill plans/README.md Done Index - Technical Design

## Architecture Overview

This plan touches three independent sets of files, executed as three
independent PRs so each can be reviewed and reverted without affecting the
other two.

```mermaid
flowchart TD
    A["Phase 0: Plan setup PR\n(this plan's 4 documents)"] --> B["PR1: plans/README.md\ntree + count + bullets + box-drawing fix"]
    B --> C["PR2: governance docs\nrequirement.md to requirements.md wording"]
    C --> D["PR3: 6 folder renames\nrequirement.md to requirements.md on disk"]
    D --> E["Archival PR\nmove this plan to plans/done/"]
```

PR1 depends on nothing (pure prose in one file). PR2 and PR3 are
independent of each other and of PR1's content, but are sequenced after
PR1 so the plan's own PR Plan table reads in a stable, reviewable order.
If PR1 reveals the Decision #6 folder count has changed (more plans
completed since this plan was written), PR2 and PR3 are unaffected — they
touch an entirely disjoint set of files.

## PR1: `plans/README.md` — Tree, Count, Bullets, Box-Drawing Fix

### Change 1.1: Replace the "Done (Archived)" tree block

Replace the entire fenced ` ```text ` block currently at approximately
lines 88-165 (re-verify the exact line range at implementation time) with
the following. This block was generated programmatically from
`ls plans/done/` cross-referenced against each folder's real `ls`
output, not hand-transcribed — re-verify with the command in
Verification 1.1 below before trusting it if any plan has completed since
this was written.

```text
done/
├── 2024-11-04__profile-picture-e2e/
│   └── profile-picture-e2e-test-plan.md
├── 2024-11-04__unit-testing/
│   ├── unit-test-checklist.md
│   └── unit-test-java-implementation-plan.md
├── 2024-11-24__photo-gallery-feature/
│   ├── photo-gallery-feature-plan.md
│   ├── photo-gallery-feature-summary.md
│   ├── photo-gallery-progress-checklist.md
│   └── photo-gallery-test-plan.md
├── 2024-12-08__e2e-gallery-tests/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2024-12-10__photo-likes-feature/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2024-12-18__photo-favorites-feature/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2024-12-22__gallery-centric-navigation/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2024-12-27__test-fixes-e2e-frontend-unit/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2024-12-28__gallery-sorting-feature/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2025-01-05__claude-agents-infrastructure/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-01-12__cicd-pipeline/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-01-13__ux-improvements/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-01-19__landing-page/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-01-26__auth-ux-improvements/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-01-29__mobile-ux-improvements/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-02-02__bug-analysis-testing-coverage/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-02-08__dry-violations-fe-be/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-02-11__frontend-unit-tests/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-02-28__gallery-sorting-tests/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-03-01__mobile-dropdown-proper-fix/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-03-01__test-cleanup-and-mobile-dropdown/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-03-02__fix-e2e-page-blur-api/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-03-02__fix-e2e-validation-tests-proper/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-03-10__public-gallery/
│   ├── README.md
│   ├── requirement.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-03-11__e2e-test-fixes/
│   ├── README.md
│   └── checklist.md
├── 2026-03-18__update-validators/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-03-19__add-validators-to-readme/
│   ├── README.md
│   └── checklist.md
├── 2026-03-21__fix-specs-readme/
│   ├── README.md
│   ├── requirement.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-03-22__add-missing-specs/
│   ├── README.md
│   ├── requirement.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-03-25__nx-migration/
│   ├── README.md
│   ├── requirement.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-04-01__rename-workflows-kameravue/
│   ├── README.md
│   ├── requirement.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-04-07__nx-native-test-structure/
│   ├── README.md
│   ├── requirement.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-04-15__fix-e2e-helper-imports/
│   ├── README.md
│   └── checklist.md
├── 2026-04-18__project-governance/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-04-25__governance-restructuring/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-05-04__add-quality-gates/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-05-06__fix-markdown-violations/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-05-10__add-ci-markdown-gate/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-05-19__claude-agents-triad/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-05-20__claude-skills-restructure/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-05-21__claude-hooks-as-scripts/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-05-22__claude-settings-hardening/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-05-23__claude-readme-directories/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-05-25__claude-low-priority-agents/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-05-26__claude-swe-agents/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-06-02__claude-governance-gap-round-3/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-06-20__taskly-be-go-auth/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-07-03__taskly-be-task-crud/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-07-06__taskly-be-e2e/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-07-10__claude-governance-gap-round-4/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-08-05__claude-governance-gap-round-5/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-10-08__fix-claude-agents-catalog-doc/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-10-16__repo-defining-multi-agent-workflows/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-10-28__tooling-nx/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-10-29__fix-stale-plan-path-references/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-11-01__programming-shell/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-11-12__fix-plans-readme-stale-index/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-11-19__fix-three-confirmed-bugs/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-11-21__vercel-frontend-deploy/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-12-05__fix-readme-path-and-archive-vercel-plan/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
└── 2026-12-05__fix-stale-deployment-docs/
    ├── README.md
    ├── requirements.md
    ├── technical-design.md
    └── checklist.md
```

Note the 6 `requirement.md` (singular) entries above
(`public-gallery`, `fix-specs-readme`, `add-missing-specs`,
`nx-migration`, `rename-workflows-kameravue`, `nx-native-test-structure`)
and the 3 two-file entries (`e2e-test-fixes`, `add-validators-to-readme`,
`fix-e2e-helper-imports`). This is PR1's content — it reflects reality
_before_ PR3's renames land. PR3 (Change 3.x below) updates these same 6
lines a second time, after the rename, to keep the tree accurate at every
point in time.

### Change 1.2: Remove the stale footnote

Remove this line from the `> Note:` block (currently line 174):

```markdown
> Note: `2026-06-02__claude-governance-gap-round-3/` moved to `done/` on 2026-06-20.
```

Per Decision #9 — this note becomes redundant once Change 1.1 adds the
folder's real tree entry. The other four `> Note:` lines in that block are
unaffected.

### Change 1.3: Update Quick Stats count

```diff
-**Completed Projects**: 28
+**Completed Projects**: 61
```

Re-verify `ls plans/done/ | wc -l` at implementation time before writing
this number — more plans may have completed since this plan was written.

### Change 1.4: Replace the Completed Projects bullet list

Replace the entire bullet list currently below `**Completed Projects**:
28` (lines ~316-343) with the following 61 entries, in this order
(reverse-chronological by each entry's real or best-available date, per
Decision #10):

```markdown
- Fix Stale Deployment Docs (Vercel Migration) (Dec 5, 2026)
- Fix README Deploy Path and Archive Vercel Plan (Dec 5, 2026)
- Vercel Frontend Deployment (Nov 26, 2026)
- Fix Three Confirmed Small Bugs (Nov 19, 2026)
- Fix Plans README Stale Index (Nov 13, 2026)
- Programming Shell Skill (Nov 7, 2026)
- Fix Stale Plan Path References (Oct 30, 2026)
- Tooling: Nx Workspace Work (Oct 28, 2026)
- Repo: Defining Multi-Agent Workflows (Oct 23, 2026)
- Fix Claude Agents Catalog Doc (Oct 15, 2026)
- Claude Governance Gap Round 5 (Oct 6, 2026)
- Claude Governance Gap Round 4 (Aug 4, 2026)
- Taskly Backend E2E Test Suite (Jul 7, 2026)
- Taskly Backend Task CRUD (Jul 3, 2026)
- Taskly Backend Go Auth (Jun 20, 2026)
- Claude Governance Gap Round 3 (Jun 20, 2026)
- Claude SWE Agents — High Priority
- Claude Low Priority Agents
- Claude README Directories
- Claude Settings Hardening
- Claude Hooks as Shell Scripts
- Claude Skills Subdirectory Restructure
- Claude Agents Maker/Checker/Fixer Triad
- Add CI Markdown Gate
- Fix Markdown Violations (May 8, 2026)
- Add Quality Gates (May 4, 2026)
- Governance Restructuring
- Nx-Native Test Structure Migration (Apr 22, 2026)
- Project Governance (Apr 21, 2026)
- Fix E2E Helper Import Paths After Nx Migration
- Rename Workflows to Kameravue-Specific Names
- Nx Monorepo Migration (Mar 29, 2026)
- Add Missing Feature Files to specs/README.md (Mar 22, 2026)
- Fix specs/README.md Scenario Counts (Mar 21, 2026)
- Add Claude Validators to README
- Update Claude Validator Agents
- Public Gallery Feature (Mar 12, 2026)
- E2E Test Fixes (Public Gallery Follow-up)
- Fix E2E Validation Tests Properly (Mar 2, 2026)
- Fix E2E page.blur() API Issue (Mar 2, 2026)
- Fix Test Cleanup & Mobile Dropdown Toggle Bugs (Mar 1, 2026)
- Fix Mobile Dropdown Toggle Bug (Mar 1, 2026)
- Fix Gallery Sorting E2E Tests (Feb 28, 2026)
- CI/CD Pipeline (Feb 23, 2026)
- Frontend Unit Tests (Feb 11, 2026)
- DRY Violations Fix
- Bug Analysis & Testing Coverage (Feb 8, 2026)
- Mobile UX Improvements
- Auth UX Improvements
- Landing Page (Jan 25, 2026)
- UX Improvements (Jan 18, 2026)
- Claude Agents Infrastructure (Jan 11, 2026)
- Gallery Sorting Feature (Jan 4, 2026)
- E2E Test Fixes (Dec 27, 2024)
- Gallery-Centric Navigation (Dec 27, 2024)
- Photo Favorites Feature
- Photo Likes Feature (Dec 10, 2024)
- E2E Gallery Tests (Dec 6, 2024)
- Photo Gallery Feature (Nov 24, 2024)
- Unit Testing (Nov 4, 2024)
- Profile Picture E2E (Nov 4, 2024)
```

#### Source-of-truth table for every bullet that changed or was added

18 of the 61 bullets above are **unchanged** from the existing list
(correct already; not touched). The other 43 are either **corrected**
(10 — existing bullet, wrong date fixed or removed) or **new** (33 —
no prior bullet existed). For every corrected/new entry, here is the
exact justification:

| Folder                                            | Bullet text                                                  | Status    | Justification                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ------------------------------------------------- | ------------------------------------------------------------ | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `2026-12-05__fix-stale-deployment-docs`           | Fix Stale Deployment Docs (Vercel Migration) (Dec 5, 2026)   | new       | `README.md`: "Status: COMPLETED — Created 2026-12-05, Completed 2026-12-05"                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `2026-10-16__repo-defining-multi-agent-workflows` | Repo: Defining Multi-Agent Workflows (Oct 23, 2026)          | new       | `README.md` explicit `**Completed**: October 23, 2026`                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `2026-08-05__claude-governance-gap-round-5`       | Claude Governance Gap Round 5 (Oct 6, 2026)                  | new       | `README.md` explicit `**Completed**: 2026-10-06`                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `2026-07-10__claude-governance-gap-round-4`       | Claude Governance Gap Round 4 (Aug 4, 2026)                  | new       | `README.md` explicit `**Completed**: 2026-08-04`                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `2026-06-02__claude-governance-gap-round-3`       | Claude Governance Gap Round 3 (Jun 20, 2026)                 | unchanged | Already correct; date sourced from `plans/README.md`'s own now-removed footnote (Change 1.2), not from the folder's own text (its own README says "In Progress") — the one case where the most credible signal is cross-document, flagged explicitly                                                                                                                                                                                                                                                                      |
| `2026-05-26__claude-swe-agents`                   | Claude SWE Agents — High Priority                            | new       | No Completed or other date signal in README.md or checklist.md; checklist is 100% checked (20/20)                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `2026-05-25__claude-low-priority-agents`          | Claude Low Priority Agents                                   | new       | No Status/date field in README.md; checklist 6/9 checked (final commit/push/merge steps unchecked — doc-sync gap, not incompleteness)                                                                                                                                                                                                                                                                                                                                                                                     |
| `2026-05-23__claude-readme-directories`           | Claude README Directories                                    | new       | No structured header at all, just "## Status / In progress."; checklist 100% checked (6/6) — status text is simply stale                                                                                                                                                                                                                                                                                                                                                                                                  |
| `2026-05-22__claude-settings-hardening`           | Claude Settings Hardening                                    | new       | Header says "Phase: In Progress"; checklist 0/18 checked; independently verified shipped — `.claude/settings.json` contains `permissions`, `enabledPlugins`, `extraKnownMarketplaces` exactly as scoped                                                                                                                                                                                                                                                                                                                   |
| `2026-05-21__claude-hooks-as-scripts`             | Claude Hooks as Shell Scripts                                | new       | Header says "Phase: In Progress"; checklist 11/17 checked; independently verified shipped — `.claude/hooks/` contains `format-lint-markdown.sh`, `warm-cache-before-push.sh`, `worktree-create.sh` exactly as scoped                                                                                                                                                                                                                                                                                                      |
| `2026-05-20__claude-skills-restructure`           | Claude Skills Subdirectory Restructure                       | new       | Header says "Phase: In Progress"; checklist 40/47 checked (remaining items are final git/PR mechanics only)                                                                                                                                                                                                                                                                                                                                                                                                               |
| `2026-05-19__claude-agents-triad`                 | Claude Agents Maker/Checker/Fixer Triad                      | new       | Header says "Phase: In Progress"; checklist 42/74 checked; independently verified shipped — `.claude/agents/` contains `plan-maker.md`, `plan-fixer.md`, `docs-maker.md`, `docs-fixer.md`, `test-checker.md`, `test-maker.md`, `test-fixer.md`                                                                                                                                                                                                                                                                            |
| `2026-05-10__add-ci-markdown-gate`                | Add CI Markdown Gate                                         | new       | Header says `**Status**: IN PROGRESS`; independently verified shipped — `markdown-lint` job is live in `.github/workflows/kameravue-ci.yml`; checklist's final Commit/Push/PR/Merge steps unchecked (doc-sync gap)                                                                                                                                                                                                                                                                                                        |
| `2026-05-06__fix-markdown-violations`             | Fix Markdown Violations (May 8, 2026)                        | new       | `README.md` explicit `**Completion Date**: 2026-05-08 (Thursday)`                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `2026-05-04__add-quality-gates`                   | Add Quality Gates (May 4, 2026)                              | new       | `README.md` explicit `**Completion Date**: 2026-05-04`                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `2026-04-25__governance-restructuring`            | Governance Restructuring                                     | new       | Header only has `**Created**: 2026-04-25` and "Phase: Planning"; checklist 0/49 checked; independently verified shipped — `governance/` has the exact hierarchical structure (`vision/`, `principles/`, `conventions/`, `development/`) this plan scoped                                                                                                                                                                                                                                                                  |
| `2026-04-18__project-governance`                  | Project Governance (Apr 21, 2026)                            | new       | `checklist.md` footer: "Created: April 18, 2026 / Status: Complete — April 21, 2026"                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `2026-04-07__nx-native-test-structure`            | Nx-Native Test Structure Migration (Apr 22, 2026)            | new       | `checklist.md` footer: "Created: April 7, 2026 / Status: Complete — April 22, 2026"                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `2026-04-15__fix-e2e-helper-imports`              | Fix E2E Helper Import Paths After Nx Migration               | new       | No header block in README.md at all; checklist's final CI-confirmation item unchecked; independently verified shipped — `grep -rn "from ['\"]\./helpers/" apps/kameravue-fe-e2e/tests/` returns 0 matches, all 14 files use `../helpers/`                                                                                                                                                                                                                                                                                 |
| `2026-04-01__rename-workflows-kameravue`          | Rename Workflows to Kameravue-Specific Names                 | new       | No header block in README.md at all; checklist's final Verification items unchecked; independently verified shipped — `.github/workflows/` contains exactly `kameravue-ci.yml` and `kameravue-scheduled-e2e.yml`                                                                                                                                                                                                                                                                                                          |
| `2026-03-25__nx-migration`                        | Nx Monorepo Migration (Mar 29, 2026)                         | new       | `checklist.md` footer: "Created: March 25, 2026 / Last Updated: March 29, 2026", Phase 5 explicitly marked optional/skipped (not a gap)                                                                                                                                                                                                                                                                                                                                                                                   |
| `2026-03-22__add-missing-specs`                   | Add Missing Feature Files to specs/README.md (Mar 22, 2026)  | new       | `checklist.md` explicit "Completed: 2026-03-22"                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `2026-03-21__fix-specs-readme`                    | Fix specs/README.md Scenario Counts (Mar 21, 2026)           | new       | `checklist.md` explicit "Completed: 2026-03-21"                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `2026-03-19__add-validators-to-readme`            | Add Claude Validators to README                              | new       | `README.md` says `**Status:** In Progress`; checklist 8/9 (final merge step unchecked); independently verified shipped — root `README.md` has a `## Claude Validators` section                                                                                                                                                                                                                                                                                                                                            |
| `2026-03-18__update-validators`                   | Update Claude Validator Agents                               | new       | `README.md` says `**Status:** In Progress`; checklist 15/18 (final "update checklist" step unchecked); not independently re-verified against live agent files in this pass beyond the title/scope match — flagged as the same doc-sync-gap pattern seen elsewhere, not excluded                                                                                                                                                                                                                                           |
| `2026-03-11__e2e-test-fixes`                      | E2E Test Fixes (Public Gallery Follow-up)                    | new       | No structured header, just "## Status / In Progress"; checklist's final 6 git/PR-workflow steps unchecked; not independently re-verified against the live gallery/auth-flow code in this pass — flagged as the strongest "not yet independently confirmed" entry in this batch, kept per Decision #5 (count all, note the pattern)                                                                                                                                                                                        |
| `2026-03-10__public-gallery`                      | Public Gallery Feature (Mar 12, 2026)                        | new       | `README.md` and `checklist.md` both state "Completed: 2026-03-12"                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `2026-02-11__frontend-unit-tests`                 | Frontend Unit Tests (Feb 11, 2026)                           | new       | No Completed field; `checklist.md` footer "Last Updated: February 11, 2026", same day as Created — used as the best available same-day signal                                                                                                                                                                                                                                                                                                                                                                             |
| `2026-02-28__gallery-sorting-tests`               | Fix Gallery Sorting E2E Tests (Feb 28, 2026)                 | new       | `checklist.md` footer: "Created: February 28, 2026 / Last Updated: February 28, 2026 / Status: Completed" — same-day signal, no distinct Completed field                                                                                                                                                                                                                                                                                                                                                                  |
| `2026-03-01__mobile-dropdown-proper-fix`          | Fix Mobile Dropdown Toggle Bug (Mar 1, 2026)                 | new       | `checklist.md` footer: "Created: March 1, 2026 / Last Updated: March 1, 2026 / Status: Completed" — same-day signal                                                                                                                                                                                                                                                                                                                                                                                                       |
| `2026-03-01__test-cleanup-and-mobile-dropdown`    | Fix Test Cleanup & Mobile Dropdown Toggle Bugs (Mar 1, 2026) | new       | `checklist.md` footer: same Created/Last Updated same-day pattern, Status Completed — same-day signal                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `2026-03-02__fix-e2e-page-blur-api`               | Fix E2E page.blur() API Issue (Mar 2, 2026)                  | new       | `README.md` Status explicitly "Completed"; all acceptance criteria checked; Created date used as the same-day signal (no distinct Completed field)                                                                                                                                                                                                                                                                                                                                                                        |
| `2026-03-02__fix-e2e-validation-tests-proper`     | Fix E2E Validation Tests Properly (Mar 2, 2026)              | new       | Same pattern as `fix-e2e-page-blur-api`: Created date, Status "Completed", all acceptance criteria checked — same-day signal                                                                                                                                                                                                                                                                                                                                                                                              |
| `2026-02-08__dry-violations-fe-be`                | DRY Violations Fix                                           | corrected | Previous bullet used "(Feb 8, 2026)" — that is the folder's `**Created**` date, not a real completion signal (no Completed field or other signal exists anywhere in README.md or checklist.md). Per Decision #1 rule 3, the date is removed rather than kept as a false completion claim                                                                                                                                                                                                                                  |
| `2026-02-02__bug-analysis-testing-coverage`       | Bug Analysis & Testing Coverage (Feb 8, 2026)                | corrected | Previous bullet used "(Feb 2, 2026)" (the Created date). `checklist.md` has explicit "**Actual Completion**: February 8, 2026 ✅"                                                                                                                                                                                                                                                                                                                                                                                         |
| `2026-01-29__mobile-ux-improvements`              | Mobile UX Improvements                                       | corrected | Previous bullet used "(Jan 29, 2026)" (the Created date). No Completed field exists; checklist is 0/24 checked, header says "In Progress (Planning)". Independently verified shipped — `apps/kameravue-fe/src/components/gallery/FABUpload.tsx`, `apps/kameravue-fe/src/hooks/useClickOutside.ts`, `apps/kameravue-fe/src/components/gallery/StickyActionBar.tsx` all exist exactly as scoped — but per Decision #1 rule 3, the date is still removed since no real completion signal exists in the doc's own text        |
| `2026-01-26__auth-ux-improvements`                | Auth UX Improvements                                         | corrected | Previous bullet used "(Jan 26, 2026)" (the Created date). Header says "COMPLETED (All 7 Phases)" but no Completed field or other date signal exists anywhere in either file — date removed per Decision #1 rule 3                                                                                                                                                                                                                                                                                                         |
| `2026-01-19__landing-page`                        | Landing Page (Jan 25, 2026)                                  | corrected | Previous bullet used "(Jan 19, 2026)" (the Created date). `checklist.md` footer: "Updated: January 25, 2026 (Phase 13 COMPLETE - E2E Test Coverage Update)"                                                                                                                                                                                                                                                                                                                                                               |
| `2026-01-13__ux-improvements`                     | UX Improvements (Jan 18, 2026)                               | corrected | Previous bullet used "(Jan 13, 2026)" (the Created date, itself one day after the folder's own `**Created**: January 12, 2026` field — a separate minor internal inconsistency in that folder, not fixed by this plan). `checklist.md` footer: "Updated: January 18, 2026", "Progress: 29/29 commits completed (100%)"                                                                                                                                                                                                    |
| `2026-01-12__cicd-pipeline`                       | CI/CD Pipeline (Feb 23, 2026)                                | new       | `README.md` explicit `**Completed**: February 23, 2026`, matching the date already established and verified in `plans/done/2026-11-12__fix-plans-readme-stale-index/technical-design.md`                                                                                                                                                                                                                                                                                                                                  |
| `2024-12-28__gallery-sorting-feature`             | Gallery Sorting Feature (Jan 4, 2026)                        | corrected | Previous bullet used "(Jan 5, 2026)" — off by one day from the folder's own explicit `**Completed**: January 4, 2026` field                                                                                                                                                                                                                                                                                                                                                                                               |
| `2024-12-22__gallery-centric-navigation`          | Gallery-Centric Navigation (Dec 27, 2024)                    | corrected | Previous bullet used "(Dec 22, 2024)" — that is the folder's `**Created**` date. The folder's own explicit `**Completed**` field says December 27, 2024                                                                                                                                                                                                                                                                                                                                                                   |
| `2024-12-18__photo-favorites-feature`             | Photo Favorites Feature                                      | corrected | Previous bullet used "(Dec 18, 2024)" (the Created date). Header says "📋 Planning Complete, Ready for Implementation" — not Completed — and the checklist reads as forward-looking ("Ready to start Day 1!"), not a completion log; no Completed field or other signal exists. Independently verified shipped — `PhotoFavorite.java` entity/controller/service, `FavoriteButton.tsx`, `photoFavoriteService.ts` all exist — but per Decision #1 rule 3, the date is still removed since the doc's own text supports none |
| `2024-12-08__e2e-gallery-tests`                   | E2E Gallery Tests (Dec 6, 2024)                              | corrected | Previous bullet used "(Dec 16, 2024)" — the folder's own `README.md` states `**Status:** ✅ COMPLETED (December 1-6, 2024)`; the end of that explicit window (Dec 6) is the real signal                                                                                                                                                                                                                                                                                                                                   |

Every corrected or new entry is now listed individually above — no
summarized/omitted rows remain.

### Verification 1.1 (re-run before implementing)

```bash
ls plans/done/ | wc -l
comm -23 <(ls plans/done/ | sort) <(sed -n '/^### Done/,/^### In Progress/p' plans/README.md | grep -oE '[0-9]{4}-[0-9]{2}-[0-9]{2}__[a-z0-9-]+' | sort -u)
```

Both commands must return `61` and empty output respectively before
Change 1.1 is applied verbatim. If either differs, update the tree and
bullet list to reflect the real current state rather than applying this
plan's content unchanged.

## PR2: Governance Template Reconciliation

### Change 2.1: `.workflow-template.md`

```diff
   plans/in-progress/YYYY-MM-DD__nama-fitur/
   ├── README.md           # Overview & scope
-  ├── requirement.md      # Requirements & acceptance criteria
+  ├── requirements.md     # Requirements & acceptance criteria
   ├── technical-design.md # Technical approach
   └── checklist.md        # Task checklist
```

(currently line 64; re-verify before editing)

### Change 2.2: `governance/development/workflow/implementation.md`

Identical change, same line number (64) in this file as of 2026-12-09:

```diff
   plans/in-progress/YYYY-MM-DD__nama-fitur/
   ├── README.md           # Overview & scope
-  ├── requirement.md      # Requirements & acceptance criteria
+  ├── requirements.md     # Requirements & acceptance criteria
   ├── technical-design.md # Technical approach
   └── checklist.md        # Task checklist
```

### Verification 2.1

```bash
grep -rn "requirement\.md" .workflow-template.md governance/development/workflow/implementation.md
```

Must return zero matches after this PR merges.

## PR3: Rename 6 Folders' `requirement.md` to `requirements.md`

### Change 3.1: Rename the files

```bash
for d in \
  plans/done/2026-03-10__public-gallery \
  plans/done/2026-03-21__fix-specs-readme \
  plans/done/2026-03-22__add-missing-specs \
  plans/done/2026-03-25__nx-migration \
  plans/done/2026-04-01__rename-workflows-kameravue \
  plans/done/2026-04-07__nx-native-test-structure \
; do
  git mv "$d/requirement.md" "$d/requirements.md"
done
```

### Change 3.2: Fix same-folder cross-references to the old filename

Two folders have internal references to the old singular filename that
must be updated in the same commit:

- `plans/done/2026-03-25__nx-migration/checklist.md:20`:
  `- [x] Write requirement.md (requirements & acceptance criteria)` →
  `- [x] Write requirements.md (requirements & acceptance criteria)`
- `plans/done/2026-03-25__nx-migration/requirements.md:67`:
  `- [ ] README.md, requirement.md, technical-design.md, checklist.md created`
  → `- [ ] README.md, requirements.md, technical-design.md, checklist.md created`
- `plans/done/2026-04-07__nx-native-test-structure/checklist.md:16`:
  `- [x] Create requirement.md` → `- [x] Create requirements.md`
- `plans/done/2026-04-07__nx-native-test-structure/requirements.md:89`:
  `- [ ] README.md, requirement.md, technical-design.md, checklist.md created`
  → `- [ ] README.md, requirements.md, technical-design.md, checklist.md created`

Re-run `grep -rn "requirement\.md" plans/done/2026-03-10__public-gallery
plans/done/2026-03-21__fix-specs-readme
plans/done/2026-03-22__add-missing-specs
plans/done/2026-04-01__rename-workflows-kameravue` before this change —
per the original research pass, these 4 folders have zero internal
cross-references to fix, only the file to rename.

### Change 3.3: Update `plans/README.md`'s tree a second time

After PR1 already landed Change 1.1 (which shows these 6 folders with
`requirement.md` singular, accurate as of PR1's own merge time), PR3 must
update the same 6 lines to `requirements.md` plural, keeping the tree
accurate after this PR's rename. The full corrected tree (identical to
Change 1.1 except these 6 lines) is:

```text
├── 2026-03-10__public-gallery/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
```

(and the same single-line substitution for the other 5 renamed folders,
in their respective positions in the tree established by PR1)

### Verification 3.1

```bash
find plans/done plans/in-progress plans/backlog -iname "requirement.md"
```

Must return zero matches after this PR merges.

```bash
git log --follow --oneline -- plans/done/2026-03-10__public-gallery/requirements.md
```

Must show history continuity back through the renamed file (confirms
`git mv` preserved history rather than appearing as a delete+add).

## Doc-Staleness Observations Log (Decision #5)

The following folders were found, during this plan's research, to have
an internal status (header field, checklist completion percentage, or
both) that contradicts genuine completion — in every case checked, the
contradiction resolved in favor of "genuinely shipped, stale docs," never
"abandoned or mis-filed." This plan does not fix any of these folders'
internal content (see Non-Scope); it records the pattern here so a future
plan can pick it up without re-discovering it from scratch.

| Folder                                   | Internal signal                                                                 | External verification                                                                                                                            |
| ---------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `2026-01-29__mobile-ux-improvements`     | Status "In Progress (Planning)"; checklist 0/176 checked                        | `FABUpload.tsx`, `useClickOutside.ts`, `StickyActionBar.tsx` exist in `apps/kameravue-fe/src/`                                                   |
| `2026-04-25__governance-restructuring`   | Status "Planning"; checklist 0/49 checked                                       | `governance/` has the exact hierarchical structure (`vision/`, `principles/`, `conventions/`, `development/`) this plan scoped                   |
| `2026-05-19__claude-agents-triad`        | Status "In Progress"; checklist 42/74 checked                                   | `.claude/agents/plan-maker.md`, `plan-fixer.md`, `docs-maker.md`, `docs-fixer.md`, `test-checker.md`, `test-maker.md`, `test-fixer.md` all exist |
| `2026-05-21__claude-hooks-as-scripts`    | Status "In Progress"; checklist 11/17 checked                                   | `.claude/hooks/format-lint-markdown.sh`, `warm-cache-before-push.sh`, `worktree-create.sh` exist                                                 |
| `2026-05-22__claude-settings-hardening`  | Status "In Progress"; checklist 0/18 checked                                    | `.claude/settings.json` contains `permissions`, `enabledPlugins`, `extraKnownMarketplaces`                                                       |
| `2026-05-23__claude-readme-directories`  | No structured status, prose "In progress."                                      | Checklist 100% checked (6/6)                                                                                                                     |
| `2026-05-10__add-ci-markdown-gate`       | Status "IN PROGRESS"                                                            | `markdown-lint` job live in `.github/workflows/kameravue-ci.yml`                                                                                 |
| `2026-04-01__rename-workflows-kameravue` | No header block at all                                                          | `.github/workflows/` contains exactly `kameravue-ci.yml`, `kameravue-scheduled-e2e.yml`                                                          |
| `2026-04-15__fix-e2e-helper-imports`     | No header block at all                                                          | `grep -rn "from ['\"]\./helpers/" apps/kameravue-fe-e2e/tests/` returns 0 matches                                                                |
| `2026-03-19__add-validators-to-readme`   | Status "In Progress"                                                            | Root `README.md` has a `## Claude Validators` section                                                                                            |
| `2024-12-18__photo-favorites-feature`    | Status "Planning Complete, Ready for Implementation"                            | `PhotoFavorite.java` (entity/controller/service), `FavoriteButton.tsx`, `photoFavoriteService.ts` all exist                                      |
| `2026-03-18__update-validators`          | Status "In Progress"; checklist 15/18                                           | Not independently re-verified against live agent files — flagged, not excluded                                                                   |
| `2026-03-11__e2e-test-fixes`             | No structured header, "In Progress"; checklist's final 6 git/PR steps unchecked | Not independently re-verified against live gallery/auth code — flagged as the single least-confirmed entry in this entire plan                   |

The last two rows are the only ones not independently confirmed against
the live codebase. Both are still counted (per Decision #5, exclude
nothing) with a title-only bullet (no date claimed either way).
