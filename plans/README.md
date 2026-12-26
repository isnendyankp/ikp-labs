# Plans

**Temporary, ephemeral project planning** - Separate from permanent documentation in `docs/`.

---

## 📁 Directory Structure

```text
plans/
├── README.md          # This file
├── ideas.md           # Quick concept snippets
├── backlog/           # Planned for future
├── in-progress/       # Currently working on
└── done/              # Completed and archived
```

---

## 🔄 Planning Workflow

### 1. **Ideas** → `ideas.md`

Quick brainstorming, rough concepts not yet formalized

**Format**: Simple bullet points with dates
**Purpose**: Capture ideas before they're forgotten
**Example**:

```markdown
### 2024-12-14: Photo Albums Feature

- Allow users to organize photos into albums
- Estimated: 5 days
```

### 2. **Backlog** → `backlog/`

Ideas that have been formalized into actionable plans

**Format**: `YYYY-MM-DD__project-identifier/`
**Contents**: Requirements, technical design, estimates
**Status**: Planned but not started

### 3. **In Progress** → `in-progress/`

Plans actively being worked on

**Format**: `YYYY-MM-DD__project-identifier.md` or folder
**Contents**: Implementation plan, checklist, progress tracking
**Status**: Currently implementing

### 4. **Done** → `done/`

Completed plans, archived for reference

**Format**: `YYYY-MM-DD__project-identifier/`
**Contents**: All planning documents from the project
**Status**: Completed and archived

---

## 📝 Naming Convention

All plans follow date-based naming:

**Format**: `YYYY-MM-DD__project-identifier`

**Examples**:

- `2024-11-24__photo-gallery-feature/`
- `2024-12-10__photo-likes-feature/`
- `2024-12-08__e2e-gallery-tests.md`

**Why Date-Based?**

- Clear chronological order
- Easy to track when projects started
- Simple sorting by date
- Prevents name conflicts

---

## 🗂️ Current Plans

### Done (Archived)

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
│   ├── requirements.md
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
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-03-22__add-missing-specs/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-03-25__nx-migration/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-04-01__rename-workflows-kameravue/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-04-07__nx-native-test-structure/
│   ├── README.md
│   ├── requirements.md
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
├── 2026-12-05__fix-stale-deployment-docs/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-12-09__backfill-plans-readme-done-index/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-12-16__fix-broken-links-domain-and-paths/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-12-19__fix-broken-links-part-c1-c2/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-12-21__fix-broken-links-part-c3/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
├── 2026-12-25__fix-journal-links/
│   ├── README.md
│   ├── requirements.md
│   ├── technical-design.md
│   └── checklist.md
└── 2026-12-26__fix-linkedin-history-links/
    ├── README.md
    ├── requirements.md
    ├── technical-design.md
    └── checklist.md
```

### In Progress

```text
in-progress/
└── README.md
```

> Note: `2026-07-03__taskly-be-task-crud/` moved to `done/` on 2026-07-03.
> Note: `2026-07-06__taskly-be-e2e/` moved to `done/` on 2026-07-07.
> Note: `2026-12-05__fix-stale-deployment-docs/` moved to `done/` on 2026-12-05.
> Note: `2026-11-21__vercel-frontend-deploy/` moved to `done/` on 2026-12-05.

### Backlog

```text
backlog/
└── README.md
```

---

## ✅ How to Create a New Plan

### Step 1: Add to Ideas

```markdown
# In ideas.md

### 2024-12-15: New Feature Name

- Brief description
- Why it's valuable
- Rough estimate
```

### Step 2: Move to Backlog (when ready to plan)

```bash
mkdir -p plans/backlog/2024-12-15__new-feature/
cd plans/backlog/2024-12-15__new-feature/

# Create planning docs
touch README.md
touch requirements.md
touch technical-design.md
touch checklist.md
```

### Step 3: Move to In Progress (when starting)

```bash
git mv plans/backlog/2024-12-15__new-feature/ \
       plans/in-progress/
```

After the `git mv`, also:

1. Remove the plan's entry from `plans/backlog/README.md`'s "Planned
   Projects" list.
2. Update this file's "In Progress" and "Backlog" tree listings to match
   the real new contents of each directory.
3. Update this file's Quick Stats counts for both sections.

### Step 4: Move to Done (when completed)

```bash
git mv plans/in-progress/2024-12-15__new-feature/ \
       plans/done/
```

After the `git mv`, also:

1. Update the moved plan's own `README.md` — its `**Status**` line (and
   any other internal status line, e.g. a footer) must say it is
   completed, not in-progress or backlog.
2. Update this file's "In Progress" and "Done (Archived)" tree listings to
   match the real new contents of each directory.
3. Update this file's Quick Stats counts (`In Progress` down by one,
   `Completed Projects` up by one).

**This step is the one most often forgotten** — the two bugs this plan
fixed were both caused by a `git mv` landing without this follow-up.

---

## 📋 Plan Template Structure

Each plan folder typically contains:

### Required Files

- **`README.md`** - Quick navigation & overview
- **`requirements.md`** - Feature scope, user stories, success criteria
- **`technical-design.md`** - Architecture, API design, database schema
- **`checklist.md`** - Implementation tasks with checkboxes

### Optional Files

- `test-plan.md` - Testing strategy
- `api-spec.md` - API endpoint specifications
- `progress-log.md` - Daily progress tracking
- `lessons-learned.md` - Post-mortem notes

---

## 🎯 Best Practices

### Do ✅

- Use date-based naming (`YYYY-MM-DD__project-name`)
- Keep plans focused and scoped
- Update status regularly (ideas → backlog → in-progress → done)
- Archive completed plans to `done/`
- Reference plans in commit messages

### Don't ❌

- Don't create permanent documentation here (use `docs/` instead)
- Don't leave plans in wrong status folder
- Don't use generic names without dates
- Don't delete completed plans (archive to `done/`)

---

## 📚 Related Documentation

Plans are **temporary** - they track work in progress.

For **permanent** documentation, see:

- **[docs/](../docs/)** - Permanent documentation (Diátaxis framework)
  - `tutorials/` - Learning guides
  - `how-to/` - Problem-solving
  - `reference/` - Technical specs
  - `explanation/` - Understanding
  - `journals/` - Development logs

**Key Difference**:

- `plans/` = Work tracking (temporary, project-focused)
- `docs/` = Knowledge sharing (permanent, topic-focused)

---

## 📊 Quick Stats

**Completed Projects**: 67

- Fix LinkedIn History Links (Dec 26, 2026)
- Fix Journal Links (Dec 25, 2026)
- Fix Broken Links: Part C3 (Redirects, Path/Anchor Bugs, Planned-Marker Conversion) (Dec 23, 2026)
- Fix Broken Links: Part C1 (Miscategorized Paths) and Part C2 (Retroactive Docs) (Dec 19, 2026)
- Fix Broken Links: Domain Migration and Relative-Path Bugs (Dec 17, 2026)
- Backfill plans/README.md Done Index (Dec 12, 2026)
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

**In Progress**: 0

**Backlog**: 0

---

**Last Updated**: July 7, 2026
