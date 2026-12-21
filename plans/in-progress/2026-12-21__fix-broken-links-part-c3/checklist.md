# Fix Broken Links: Part C3 - Implementation Checklist

## Status Legend

- [ ] Not started
- [x] Completed

---

## Phase 0: Plan Setup `[PR]` (not counted in the 2-PR total)

### Task 0.1: Create and commit the plan documents, run post-write grill-me

**Steps:**

1. [ ] Create branch `docs/fix-broken-links-part-c3-plan`
2. [ ] `git add plans/in-progress/2026-12-21__fix-broken-links-part-c3/`
3. [ ] Run the post-write grill-me pass: re-read all 4 plan documents end to
       end, checking for ambiguity, contradictions, unsupported assumptions,
       and whether a developer unfamiliar with this codebase could execute
       every task without further research. Record the outcome as a one-line
       note appended to this task.
4. [ ] **COMMIT**: `docs(plan): add fix-broken-links-part-c3 implementation plan`
5. [ ] Push branch, open PR, merge via `gh pr merge --rebase --delete-branch`
       once `kameravue-ci.yml` passes
6. [ ] `git checkout main && git pull origin main`

**Acceptance Criteria:**

- [ ] All 4 plan documents exist under
      `plans/in-progress/2026-12-21__fix-broken-links-part-c3/` on `main`
- [ ] Post-write grill-me outcome recorded (no open contradictions)
- [ ] PR merged to `main`

**Verification:**

```bash
test -d plans/in-progress/2026-12-21__fix-broken-links-part-c3
ls plans/in-progress/2026-12-21__fix-broken-links-part-c3/
# expect: README.md requirements.md technical-design.md checklist.md
```

**Post-write grill-me outcome**: No contradictions found. Every file path,
line number, and target existence claim in `requirements.md` and
`technical-design.md` was independently re-verified via `grep -n`/`test -f`
at plan-authoring time (not copied from the orchestrating brief). The one
open verification item the brief flagged (Group C's 5th heading) resolved
with the assumed pattern holding exactly. The one count discrepancy found
(Group D: 8 files, not the brief's stated 7) is documented in
`requirements.md`'s Resolved Decisions table and does not affect any edit's
correctness. A developer with no prior context on this plan can execute every
task using only the before/after tables in `technical-design.md` and the
verification commands below — no external research required.

### Phase 0 Gate

> All checks below must pass before starting Phase 1.

- [ ] `test -d plans/in-progress/2026-12-21__fix-broken-links-part-c3`
      succeeds on `main`
- [ ] All 4 files present in that directory on `main`

Safe to stop here — plan is committed and on `main`, no implementation
changes yet. To resume: re-run the verification command above.

---

## Phase 1: PR-C3a — Groups A + B + C (4 files, 11 edits)

### Task 1.1: Re-verify every fact before editing

**Goal**: Confirm nothing drifted between this plan being written and
implementation starting.

**Steps:**

1. [ ] Create branch `docs/fix-c3a-redirect-path-anchor-links`
2. [ ] `grep -n "e2e-testing-guide.md\|mcp-playwright-setup.md" docs/explanation/video-screenshot-guide.md`
       — re-confirm lines 552-553 still read exactly as described
3. [ ] `grep -n "e2e-testing-guide.md\|mcp-playwright-setup.md" docs/explanation/README-VIDEO-SCREENSHOT.md`
       — re-confirm lines 395-396 still read exactly as described
4. [ ] `grep -n "run-automated-tests.md\|README.md" docs/explanation/test-plan-checklist-strategy.md`
       — re-confirm lines 488 and 491 still read exactly as described (lines
       489-490 are Group D, out of scope for this PR)
5. [ ] `sed -n '15,22p;25p;55p;113p;217p;258p' docs/explanation/repository-test-explanation-pemula.md`
       — re-confirm the 5 Daftar Isi lines (17-21) and the 5 headings they
       map to (25, 55, 113, 217, 258) still read exactly as described
6. [ ] `(cd docs/explanation && test -f ../how-to/run-e2e-tests.md && test -f ../tutorials/mcp-playwright-setup.md)`
       — both must succeed

**Acceptance Criteria:**

- [ ] All line numbers confirmed unchanged from `technical-design.md`
- [ ] Both redirect targets confirmed to exist

**Dependencies:**

- Requires: Phase 0 Gate passed
- Blocks: Task 1.2

---

### Task 1.2: Edit `docs/explanation/video-screenshot-guide.md` (Group A, 2 edits)

**Steps:**

1. [ ] Apply the line 552 edit: `[E2E Testing Guide](./e2e-testing-guide.md)`
       → `[E2E Testing Guide](../how-to/run-e2e-tests.md)`
2. [ ] Apply the line 553 edit:
       `[MCP Playwright Setup](../setup/mcp-playwright-setup.md)` →
       `[MCP Playwright Setup](../tutorials/mcp-playwright-setup.md)`
3. [ ] `npx markdownlint-cli2 "docs/explanation/video-screenshot-guide.md"` —
       confirm 0 errors
4. [ ] **COMMIT**: `docs: redirect e2e-testing-guide and mcp-playwright-setup links in video-screenshot-guide`

**Acceptance Criteria:**

- [ ] `grep -n "e2e-testing-guide.md\|\.\./setup/mcp-playwright-setup.md" docs/explanation/video-screenshot-guide.md`
      returns 0 matches
- [ ] `grep -c "\.\./how-to/run-e2e-tests.md\|\.\./tutorials/mcp-playwright-setup.md" docs/explanation/video-screenshot-guide.md`
      shows 2
- [ ] `npx markdownlint-cli2 "docs/explanation/video-screenshot-guide.md"` reports 0 errors

**Dependencies:**

- Requires: Task 1.1 complete
- Blocks: Task 1.3

---

### Task 1.3: Edit `docs/explanation/README-VIDEO-SCREENSHOT.md` (Group A, 2 edits)

**Steps:**

1. [ ] Apply the line 395 edit:
       `**[MCP Playwright Setup](../setup/mcp-playwright-setup.md)** - MCP configuration`
       → `**[MCP Playwright Setup](../tutorials/mcp-playwright-setup.md)** - MCP configuration`
2. [ ] Apply the line 396 edit:
       `**[E2E Testing Guide](./e2e-testing-guide.md)** - General E2E testing`
       → `**[E2E Testing Guide](../how-to/run-e2e-tests.md)** - General E2E testing`
3. [ ] `npx markdownlint-cli2 "docs/explanation/README-VIDEO-SCREENSHOT.md"` —
       confirm 0 errors
4. [ ] **COMMIT**: `docs: redirect e2e-testing-guide and mcp-playwright-setup links in README-VIDEO-SCREENSHOT`

**Acceptance Criteria:**

- [ ] `grep -n "e2e-testing-guide.md\|\.\./setup/mcp-playwright-setup.md" docs/explanation/README-VIDEO-SCREENSHOT.md`
      returns 0 matches
- [ ] `grep -c "\.\./how-to/run-e2e-tests.md\|\.\./tutorials/mcp-playwright-setup.md" docs/explanation/README-VIDEO-SCREENSHOT.md`
      shows 2
- [ ] `npx markdownlint-cli2 "docs/explanation/README-VIDEO-SCREENSHOT.md"` reports 0 errors

**Dependencies:**

- Requires: Task 1.2 complete
- Blocks: Task 1.4

---

### Task 1.4: Edit `docs/explanation/test-plan-checklist-strategy.md` (Group B, 2 edits — lines 488, 491 only)

**Steps:**

1. [ ] Apply the line 488 edit:
       `[Run Automated Tests](../../how-to/testing/run-automated-tests.md)` →
       `[Run Automated Tests](../how-to/testing/run-automated-tests.md)`
2. [ ] Apply the line 491 edit: `[Main README](../../../README.md)` →
       `[Main README](../../README.md)`
3. [ ] Confirm lines 489-490 (Group D) are untouched by this task
4. [ ] `npx markdownlint-cli2 "docs/explanation/test-plan-checklist-strategy.md"`
       — confirm 0 errors
5. [ ] **COMMIT**: `docs: fix relative-path depth bug in test-plan-checklist-strategy`

**Acceptance Criteria:**

- [ ] `grep -n "\.\./\.\./how-to/testing/run-automated-tests.md\|\.\./\.\./\.\./README.md" docs/explanation/test-plan-checklist-strategy.md`
      returns 0 matches
- [ ] `grep -c "](\.\./how-to/testing/run-automated-tests.md)\|](\.\./\.\./README.md)" docs/explanation/test-plan-checklist-strategy.md`
      shows 2
- [ ] Lines 489-490 still contain `[Test Plan Tracker API]` and
      `[Getting Started with Testing]` link syntax (unchanged — Group D edits
      them, not this task)
- [ ] `npx markdownlint-cli2 "docs/explanation/test-plan-checklist-strategy.md"` reports 0 errors

**Dependencies:**

- Requires: Task 1.3 complete
- Blocks: Task 1.5

---

### Task 1.5: Edit `docs/explanation/repository-test-explanation-pemula.md` (Group C, 5 edits)

**Steps:**

1. [ ] Apply the line 17 edit: `(#apa-yang-terjadi)` → `(#-apa-yang-terjadi)`
2. [ ] Apply the line 18 edit: `(#kenapa-ada-trouble)` →
       `(#-kenapa-ada-trouble)`
3. [ ] Apply the line 19 edit: `(#solusi-yang-dicoba)` →
       `(#-solusi-yang-dicoba)`
4. [ ] Apply the line 20 edit: `(#solusi-final)` → `(#-solusi-final)`
5. [ ] Apply the line 21 edit: `(#pelajaran-yang-didapat)` →
       `(#-pelajaran-yang-didapat)`
6. [ ] `npx markdownlint-cli2 "docs/explanation/repository-test-explanation-pemula.md"`
       — confirm 0 errors (note: `MD051` is disabled repo-wide, so lint will
       not itself confirm anchor correctness — rely on the heading/slug
       mapping table in `technical-design.md` instead)
7. [ ] **COMMIT**: `docs: fix same-file anchor links in repository-test-explanation-pemula`

**Acceptance Criteria:**

- [ ] `sed -n '17,21p' docs/explanation/repository-test-explanation-pemula.md`
      shows all 5 anchors with a leading `-` (`#-apa-yang-terjadi`,
      `#-kenapa-ada-trouble`, `#-solusi-yang-dicoba`, `#-solusi-final`,
      `#-pelajaran-yang-didapat`)
- [ ] `npx markdownlint-cli2 "docs/explanation/repository-test-explanation-pemula.md"` reports 0 errors

**Dependencies:**

- Requires: Task 1.4 complete
- Blocks: Task 1.6

---

### Task 1.6: Open, merge, and verify PR-C3a

**Steps:**

1. [ ] Push branch `docs/fix-c3a-redirect-path-anchor-links`
2. [ ] `gh pr create` describing the 4-file, 11-edit redirect/path/anchor fix,
       citing this plan and `requirements.md`'s Groups A/B/C scope
3. [ ] Merge via `gh pr merge --rebase --delete-branch` once
       `kameravue-ci.yml` passes
4. [ ] `git checkout main && git pull origin main`
5. [ ] Re-run Tasks 1.2-1.5's verification commands against `main` — all must
       pass

**Acceptance Criteria:**

- [ ] PR merged to `main`
- [ ] All Phase 1 verification commands pass on `main`

**Dependencies:**

- Requires: Task 1.5 complete
- Blocks: Task 1.7

---

### Task 1.7: Checklist-sync PR for Phase 1 `[PR]` (not counted in the 2-PR total)

**Steps:**

1. [ ] Create branch `docs/fix-c3a-checklist-sync`
2. [ ] Mark Tasks 1.1-1.7 `[x]` in this checklist
3. [ ] **COMMIT**: `docs(plan): mark fix-broken-links-part-c3 phase 1 (pr-c3a) checklist complete`
4. [ ] Push, open PR, merge via `gh pr merge --rebase --delete-branch` once
       `kameravue-ci.yml` passes
5. [ ] `git checkout main && git pull origin main`

**Acceptance Criteria:**

- [ ] Checklist update merged to `main`

**Dependencies:**

- Requires: Task 1.6 complete
- Blocks: Phase 1 Gate

### Phase 1 Gate

> All checks below must pass before starting Phase 2.

- [ ] PR-C3a merged to `main`
- [ ] All 4 Phase 1 file-level verification command blocks pass on `main`
- [ ] `git diff` against the pre-Phase-1 commit touches only
      `docs/explanation/video-screenshot-guide.md`,
      `docs/explanation/README-VIDEO-SCREENSHOT.md`,
      `docs/explanation/test-plan-checklist-strategy.md` (lines 488, 491
      only), `docs/explanation/repository-test-explanation-pemula.md`

Safe to stop here — all Group A/B/C links now resolve correctly; Group D
links still 404 as `(🔜 planned)` markers have not been applied yet. To
resume: re-run the Phase 1 verification commands, then proceed to Phase 2.

---

## Phase 2: PR-C3b — Group D (8 files, 17 edits)

### Task 2.1: Re-verify every fact before editing

**Goal**: Confirm nothing drifted between this plan being written and
implementation starting, across all 8 Group D files.

**Steps:**

1. [ ] Create branch `docs/fix-c3b-planned-marker-links`
2. [ ] `grep -n "testing/)" docs/explanation/feature-roadmap-recommendations.md`
       — re-confirm line 1808 still reads exactly as described
3. [ ] `grep -n "test-plan-tracker-api.md\|getting-started.md" docs/explanation/test-plan-checklist-strategy.md`
       — re-confirm lines 489-490 still read exactly as described (lines 488,
       491 are Group B, already fixed in Phase 1, not re-touched here)
4. [ ] `grep -n "write-new-tests.md\|debug-failed-tests.md\|test-plan-strategy.md\|test-plan-tracker-api.md" docs/how-to/testing/run-automated-tests.md`
       — re-confirm lines 358-361 and 381-382 still read exactly as described
5. [ ] `grep -n "diataxis-framework.md" docs/how-to/use-claude-validators.md`
       — re-confirm line 678 still reads exactly as described
6. [ ] `grep -n "add-api-endpoint.md" docs/reference/api-endpoints.md` —
       re-confirm line 659 still reads exactly as described
7. [ ] `grep -n "first-registration.md\|explanation/architecture.md\|how-to/add-api-endpoint.md" docs/tutorials/getting-started.md`
       — re-confirm lines 353, 360, 364 still read exactly as described (this
       file was specifically flagged at risk of having shifted — confirm
       fresh)
8. [ ] `grep -n "advanced-testing.md" docs/tutorials/testing-guide.md` —
       re-confirm line 442 still reads exactly as described, including the
       existing manual "(coming soon)" wording
9. [ ] `grep -n "add-api-endpoint.md\|setup-database.md" docs/how-to/run-e2e-tests.md`
       — re-confirm lines 303-304 still read exactly as described
10. [ ] Re-confirm all 12 distinct targets still do not exist: `test -d
    docs/testing || echo missing`, and `test -f` for each of the other 11
        targets listed in `technical-design.md`'s "Group D distinct-target
        inventory" table — each `test -f` must fail (file does not exist)

**Acceptance Criteria:**

- [ ] All line numbers across all 8 files confirmed unchanged from
      `technical-design.md`
- [ ] All 12 distinct Group D targets confirmed still missing

**Dependencies:**

- Requires: Phase 1 Gate passed
- Blocks: Task 2.2

---

### Task 2.2: Edit `docs/explanation/feature-roadmap-recommendations.md` (1 edit)

**Steps:**

1. [ ] Apply the line 1808 edit:
       `[Testing Documentation](/docs/testing/) - Testing strategies` →
       `Testing Documentation (🔜 planned) - Testing strategies`
2. [ ] `npx markdownlint-cli2 "docs/explanation/feature-roadmap-recommendations.md"`
       — confirm 0 errors
3. [ ] **COMMIT**: `docs: convert testing-documentation forward-reference to planned marker in feature-roadmap-recommendations`

**Acceptance Criteria:**

- [ ] `grep -n "\[Testing Documentation\]" docs/explanation/feature-roadmap-recommendations.md`
      returns 0 matches
- [ ] `grep -n "Testing Documentation (🔜 planned)" docs/explanation/feature-roadmap-recommendations.md`
      matches once
- [ ] `npx markdownlint-cli2 "docs/explanation/feature-roadmap-recommendations.md"` reports 0 errors

**Dependencies:**

- Requires: Task 2.1 complete
- Blocks: Task 2.3

---

### Task 2.3: Edit `docs/explanation/test-plan-checklist-strategy.md` (2 edits — lines 489-490 only)

**Steps:**

1. [ ] Apply the line 489 edit:
       `[Test Plan Tracker API](../../reference/testing/test-plan-tracker-api.md)`
       → `Test Plan Tracker API (🔜 planned)`
2. [ ] Apply the line 490 edit:
       `[Getting Started with Testing](../../tutorials/testing/getting-started.md)`
       → `Getting Started with Testing (🔜 planned)`
3. [ ] Confirm lines 488 and 491 (Group B, fixed in Phase 1) are untouched by
       this task
4. [ ] `npx markdownlint-cli2 "docs/explanation/test-plan-checklist-strategy.md"`
       — confirm 0 errors
5. [ ] **COMMIT**: `docs: convert test-plan-tracker-api and getting-started-with-testing forward-references to planned markers`

**Acceptance Criteria:**

- [ ] `grep -n "\[Test Plan Tracker API\]\|\[Getting Started with Testing\]" docs/explanation/test-plan-checklist-strategy.md`
      returns 0 matches
- [ ] `grep -c "(🔜 planned)" docs/explanation/test-plan-checklist-strategy.md`
      shows 2
- [ ] Line 488 still contains `../how-to/testing/run-automated-tests.md` and
      line 491 still contains `../../README.md` (unchanged from Phase 1)
- [ ] `npx markdownlint-cli2 "docs/explanation/test-plan-checklist-strategy.md"` reports 0 errors

**Dependencies:**

- Requires: Task 2.2 complete
- Blocks: Task 2.4

---

### Task 2.4: Edit `docs/how-to/testing/run-automated-tests.md` (6 edits)

**Steps:**

1. [ ] Apply the line 358 edit: `[How to Write New Tests](./write-new-tests.md)`
       → `How to Write New Tests (🔜 planned)`
2. [ ] Apply the line 359 edit:
       `[How to Debug Failed Tests](./debug-failed-tests.md)` →
       `How to Debug Failed Tests (🔜 planned)`
3. [ ] Apply the line 360 edit:
       `[Test Plan Strategy Explanation](../../explanation/testing/test-plan-strategy.md)`
       → `Test Plan Strategy Explanation (🔜 planned)`
4. [ ] Apply the line 361 edit:
       `[Test Plan Tracker API](../../reference/testing/test-plan-tracker-api.md)`
       → `Test Plan Tracker API (🔜 planned)`
5. [ ] Apply the line 381 edit:
       `[Test Plan Tracker API Reference](../../reference/testing/test-plan-tracker-api.md)`
       → `Test Plan Tracker API Reference (🔜 planned)`
6. [ ] Apply the line 382 edit:
       `[Test Strategy Explanation](../../explanation/testing/test-plan-strategy.md)`
       → `Test Strategy Explanation (🔜 planned)`
7. [ ] `npx markdownlint-cli2 "docs/how-to/testing/run-automated-tests.md"` —
       confirm 0 errors
8. [ ] **COMMIT**: `docs: convert 6 forward-references to planned markers in run-automated-tests`

**Acceptance Criteria:**

- [ ] `grep -n "write-new-tests.md\|debug-failed-tests.md\|test-plan-strategy.md\|test-plan-tracker-api.md" docs/how-to/testing/run-automated-tests.md`
      returns 0 matches
- [ ] `grep -c "(🔜 planned)" docs/how-to/testing/run-automated-tests.md` shows
      6
- [ ] `npx markdownlint-cli2 "docs/how-to/testing/run-automated-tests.md"` reports 0 errors

**Dependencies:**

- Requires: Task 2.3 complete
- Blocks: Task 2.5

---

### Task 2.5: Edit `docs/how-to/use-claude-validators.md` (1 edit)

**Steps:**

1. [ ] Apply the line 678 edit:
       `[Diátaxis Framework](../explanation/diataxis-framework.md) - Understanding documentation categories`
       → `Diátaxis Framework (🔜 planned) - Understanding documentation categories`
2. [ ] `npx markdownlint-cli2 "docs/how-to/use-claude-validators.md"` —
       confirm 0 errors
3. [ ] **COMMIT**: `docs: convert diataxis-framework forward-reference to planned marker in use-claude-validators`

**Acceptance Criteria:**

- [ ] `grep -n "\[Diátaxis Framework\]" docs/how-to/use-claude-validators.md`
      returns 0 matches
- [ ] `grep -n "Diátaxis Framework (🔜 planned)" docs/how-to/use-claude-validators.md`
      matches once
- [ ] `npx markdownlint-cli2 "docs/how-to/use-claude-validators.md"` reports 0 errors

**Dependencies:**

- Requires: Task 2.4 complete
- Blocks: Task 2.6

---

### Task 2.6: Edit `docs/reference/api-endpoints.md` (1 edit)

**Steps:**

1. [ ] Apply the line 659 edit:
       `[How to Add API Endpoint](../how-to/add-api-endpoint.md) - Extend the API`
       → `How to Add API Endpoint (🔜 planned) - Extend the API`
2. [ ] `npx markdownlint-cli2 "docs/reference/api-endpoints.md"` — confirm 0
       errors
3. [ ] **COMMIT**: `docs: convert add-api-endpoint forward-reference to planned marker in api-endpoints`

**Acceptance Criteria:**

- [ ] `grep -n "\[How to Add API Endpoint\]" docs/reference/api-endpoints.md`
      returns 0 matches
- [ ] `grep -n "How to Add API Endpoint (🔜 planned)" docs/reference/api-endpoints.md`
      matches once
- [ ] `npx markdownlint-cli2 "docs/reference/api-endpoints.md"` reports 0 errors

**Dependencies:**

- Requires: Task 2.5 complete
- Blocks: Task 2.7

---

### Task 2.7: Edit `docs/tutorials/getting-started.md` (3 edits)

**Steps:**

1. [ ] Re-run `grep -n "first-registration.md\|explanation/architecture.md\|how-to/add-api-endpoint.md" docs/tutorials/getting-started.md`
       one more time immediately before editing — this file was specifically
       flagged as at risk of line-number drift; use whatever line numbers
       this fresh grep reports, not blindly 353/360/364, if they differ
2. [ ] Apply the edit:
       `[Your First Registration Tutorial](./first-registration.md) - Deep dive into registration flow`
       → `Your First Registration Tutorial (🔜 planned) - Deep dive into registration flow`
3. [ ] Apply the edit:
       `[Project Architecture](../explanation/architecture.md) - System design overview`
       → `Project Architecture (🔜 planned) - System design overview`
4. [ ] Apply the edit:
       `[Add New API Endpoint](../how-to/add-api-endpoint.md) - Add backend features`
       → `Add New API Endpoint (🔜 planned) - Add backend features`
5. [ ] `npx markdownlint-cli2 "docs/tutorials/getting-started.md"` — confirm 0
       errors
6. [ ] **COMMIT**: `docs: convert 3 forward-references to planned markers in getting-started`

**Acceptance Criteria:**

- [ ] `grep -n "first-registration.md\|explanation/architecture.md\|how-to/add-api-endpoint.md" docs/tutorials/getting-started.md`
      returns 0 matches
- [ ] `grep -c "(🔜 planned)" docs/tutorials/getting-started.md` shows 3
- [ ] `npx markdownlint-cli2 "docs/tutorials/getting-started.md"` reports 0 errors

**Dependencies:**

- Requires: Task 2.6 complete
- Blocks: Task 2.8

---

### Task 2.8: Edit `docs/tutorials/testing-guide.md` (1 edit)

**Steps:**

1. [ ] Apply the line 442 edit:
       `**Next Tutorial**: [Writing Advanced Tests](./advanced-testing.md) (coming soon)`
       → `**Next Tutorial**: Writing Advanced Tests (🔜 planned)` — this
       removes the file's pre-existing manual "(coming soon)" wording
       entirely, replacing it with the standardized marker (not appending
       both)
2. [ ] `npx markdownlint-cli2 "docs/tutorials/testing-guide.md"` — confirm 0
       errors
3. [ ] **COMMIT**: `docs: standardize advanced-testing forward-reference to planned marker in testing-guide`

**Acceptance Criteria:**

- [ ] `grep -n "\[Writing Advanced Tests\]\|(coming soon)" docs/tutorials/testing-guide.md`
      returns 0 matches
- [ ] `grep -n "Writing Advanced Tests (🔜 planned)" docs/tutorials/testing-guide.md`
      matches once, with no trailing "(coming soon)" text on the same line
- [ ] `npx markdownlint-cli2 "docs/tutorials/testing-guide.md"` reports 0 errors

**Dependencies:**

- Requires: Task 2.7 complete
- Blocks: Task 2.9

---

### Task 2.9: Edit `docs/how-to/run-e2e-tests.md` (2 edits)

**Steps:**

1. [ ] Apply the line 303 edit:
       `[Add New API Endpoint](./add-api-endpoint.md) - Extend backend functionality`
       → `Add New API Endpoint (🔜 planned) - Extend backend functionality`
2. [ ] Apply the line 304 edit:
       `[Setup Database](./setup-database.md) - Configure PostgreSQL` →
       `Setup Database (🔜 planned) - Configure PostgreSQL`
3. [ ] `npx markdownlint-cli2 "docs/how-to/run-e2e-tests.md"` — confirm 0
       errors (this file was also the Group A redirect target in Phase 1 —
       confirm lines 552-553-equivalent redirect content from Phase 1 is
       unaffected; this file has no Phase-1 edits of its own, it was only a
       target, so no overlap check is needed beyond the lint pass)
4. [ ] **COMMIT**: `docs: convert add-api-endpoint and setup-database forward-references to planned markers in run-e2e-tests`

**Acceptance Criteria:**

- [ ] `grep -n "\[Add New API Endpoint\]\|\[Setup Database\]" docs/how-to/run-e2e-tests.md`
      returns 0 matches
- [ ] `grep -c "(🔜 planned)" docs/how-to/run-e2e-tests.md` shows 2
- [ ] `npx markdownlint-cli2 "docs/how-to/run-e2e-tests.md"` reports 0 errors

**Dependencies:**

- Requires: Task 2.8 complete
- Blocks: Task 2.10

---

### Task 2.10: Open, merge, and verify PR-C3b

**Steps:**

1. [ ] Push branch `docs/fix-c3b-planned-marker-links`
2. [ ] `gh pr create` describing the 8-file, 17-edit conversion to the `(🔜
   planned)` marker convention, citing this plan, `requirements.md`'s
       Group D scope, and the ose-public convention source named in
       `technical-design.md`
3. [ ] Merge via `gh pr merge --rebase --delete-branch` once
       `kameravue-ci.yml` passes
4. [ ] `git checkout main && git pull origin main`
5. [ ] Re-run Tasks 2.2-2.9's verification commands against `main` — all must
       pass
6. [ ] `grep -rn "🔜" docs/` on `main` — confirm exactly 17 matches across
       exactly 8 files

**Acceptance Criteria:**

- [ ] PR merged to `main`
- [ ] All Phase 2 verification commands pass on `main`
- [ ] Exactly 17 `🔜` markers exist across exactly 8 files in `docs/`

**Dependencies:**

- Requires: Task 2.9 complete
- Blocks: Task 2.11

---

### Task 2.11: Checklist-sync PR for Phase 2 `[PR]` (not counted in the 2-PR total)

**Steps:**

1. [ ] Create branch `docs/fix-c3b-checklist-sync`
2. [ ] Mark Tasks 2.1-2.11 `[x]` in this checklist
3. [ ] **COMMIT**: `docs(plan): mark fix-broken-links-part-c3 phase 2 (pr-c3b) checklist complete`
4. [ ] Push, open PR, merge via `gh pr merge --rebase --delete-branch` once
       `kameravue-ci.yml` passes
5. [ ] `git checkout main && git pull origin main`

**Acceptance Criteria:**

- [ ] Checklist update merged to `main`

**Dependencies:**

- Requires: Task 2.10 complete
- Blocks: Phase 2 Gate

### Phase 2 Gate

> All checks below must pass before starting Phase 3.

- [ ] PR-C3b merged to `main`
- [ ] All 8 Phase 2 file-level verification command blocks pass on `main`
- [ ] `grep -rn "🔜" docs/` on `main` shows exactly 17 matches across exactly
      8 files
- [ ] `git diff` against the pre-Phase-2 commit touches only the 8 Group D
      files, and `test-plan-checklist-strategy.md`'s diff is limited to lines
      489-490

Safe to stop here — all 4 groups (A, B, C, D) are fully resolved; every link
this plan's scope covers now either resolves correctly or reads as a `(🔜
planned)` marker with no dead link syntax remaining. To resume: re-run both
phases' verification commands, then proceed to Phase 3.

---

## Phase 3: Knowledge Capture and Archival `[PR]` (not counted in the 2-PR total)

### Task 3.1: Record Knowledge Capture outcome

**Steps:**

1. [ ] Review the delivery: the durable artifacts are the 2 merged
       implementation PRs (already in their permanent home on `main`); check
       whether the `(🔜 planned)` convention — now established in this repo
       for the first time — is worth a short mention in a governance doc
       (e.g. a documentation-conventions doc, if one exists) so future
       contributors reuse the same marker instead of inventing a new phrase.
       If no such doc exists or the convention is adequately captured by this
       plan's own `technical-design.md`, record `No generalizable learnings`
       in this plan's `README.md`
2. [ ] Update this plan's own `README.md` status line

**Dependencies:**

- Requires: Phase 2 Gate passed

---

### Task 3.2: Archive this plan to `plans/done/`

**Steps:**

1. [ ] Update this plan's own `README.md` status to `✅ COMPLETED` with a
       completion date
2. [ ] `git mv plans/in-progress/2026-12-21__fix-broken-links-part-c3/ plans/done/2026-12-21__fix-broken-links-part-c3/`
3. [ ] Add this plan's own leaf to `plans/README.md`'s "Done (Archived)" tree
       (re-run `ls plans/done/ | wc -l` first to confirm no drift, then add
       the one new entry, flipping the previous last entry's `└──` to `├──`)
4. [ ] Update `plans/README.md`'s Quick Stats `**Completed Projects**` count
       by +1, with a new bullet for this plan
5. [ ] **COMMIT**: `docs(plan): mark fix-broken-links-part-c3 completed`
6. [ ] Push and merge via PR (archival PR, not counted in the 2-PR total),
       using `gh pr merge --rebase --delete-branch`

**Acceptance Criteria:**

- [ ] `test -d plans/done/2026-12-21__fix-broken-links-part-c3` succeeds
- [ ] `test -d plans/in-progress/2026-12-21__fix-broken-links-part-c3` fails
- [ ] `plans/README.md`'s Done tree and Quick Stats both include this plan's
      entry

**Dependencies:**

- Requires: Task 3.1 complete

### Phase 3 Gate

- [ ] Plan folder moved to `plans/done/` via `git mv`
- [ ] `plans/README.md` reflects this plan's own completion
- [ ] Archival PR merged to `main`

Safe to stop here — plan is fully executed, verified, and archived.

---

## Testing Requirements

- [ ] `kameravue-ci.yml` passes on both implementation PRs plus the Phase 0,
      checklist-sync, and archival PRs (markdown-only changes; no
      frontend/backend lint, test, or build target is expected to be
      affected, but CI must still be green before merge)
- [ ] No automated test suite covers documentation content directly — all
      verification is via `grep`/`test`/`markdownlint-cli2` as specified per
      task

## Documentation Tasks

- [ ] No new documentation file is created by this plan
- [ ] None of the 12 Group D missing targets are written in this plan
- [ ] `docs/how-to/run-e2e-tests.md` and `docs/tutorials/mcp-playwright-setup.md`
      (Group A redirect targets) are referenced-only, never edited by this
      plan
- [ ] Only the 11 unique files named in `requirements.md`'s In-Scope section
      are edited anywhere in this plan

## Validation Steps

- [ ] All `grep`/`test` verification commands in `technical-design.md`'s
      "Verification Method" section pass on `main` after both PRs merge
- [ ] `npx markdownlint-cli2 "docs/explanation/video-screenshot-guide.md" "docs/explanation/README-VIDEO-SCREENSHOT.md" "docs/explanation/test-plan-checklist-strategy.md" "docs/explanation/repository-test-explanation-pemula.md" "docs/explanation/feature-roadmap-recommendations.md" "docs/how-to/testing/run-automated-tests.md" "docs/how-to/use-claude-validators.md" "docs/reference/api-endpoints.md" "docs/tutorials/getting-started.md" "docs/tutorials/testing-guide.md" "docs/how-to/run-e2e-tests.md"`
      reports 0 violations after all edits (baseline was already 0 before
      this plan's edits)

## Quality Gates

- [ ] Every implementation PR passes `kameravue-ci.yml` before merge
- [ ] No `--no-verify` or skipped hooks used in any commit
- [ ] No direct pushes to `main` — every PR phase goes through a branch + PR
- [ ] Every merge uses `gh pr merge --rebase --delete-branch` (not squash),
      per this repo's documented convention in `AGENTS.md`
- [ ] No new documentation content is authored anywhere in this plan — Group A
      is link-only, Groups B/C are mechanical path/anchor corrections, Group D
      is a text-transformation removing link syntax
- [ ] No file or line outside the exact list in `requirements.md`'s In-Scope
      section is touched

## Commit Summary (planned)

| Commit # | Type | Scope                              | Message                                                                                                      |
| -------- | ---- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| 1        | docs | plan                               | `docs(plan): add fix-broken-links-part-c3 implementation plan`                                               |
| 2        | docs | video-screenshot-guide             | `docs: redirect e2e-testing-guide and mcp-playwright-setup links in video-screenshot-guide`                  |
| 3        | docs | README-VIDEO-SCREENSHOT            | `docs: redirect e2e-testing-guide and mcp-playwright-setup links in README-VIDEO-SCREENSHOT`                 |
| 4        | docs | test-plan-checklist-strategy       | `docs: fix relative-path depth bug in test-plan-checklist-strategy`                                          |
| 5        | docs | repository-test-explanation-pemula | `docs: fix same-file anchor links in repository-test-explanation-pemula`                                     |
| 6        | docs | plan                               | `docs(plan): mark fix-broken-links-part-c3 phase 1 (pr-c3a) checklist complete`                              |
| 7        | docs | feature-roadmap-recommendations    | `docs: convert testing-documentation forward-reference to planned marker in feature-roadmap-recommendations` |
| 8        | docs | test-plan-checklist-strategy       | `docs: convert test-plan-tracker-api and getting-started-with-testing forward-references to planned markers` |
| 9        | docs | run-automated-tests                | `docs: convert 6 forward-references to planned markers in run-automated-tests`                               |
| 10       | docs | use-claude-validators              | `docs: convert diataxis-framework forward-reference to planned marker in use-claude-validators`              |
| 11       | docs | api-endpoints                      | `docs: convert add-api-endpoint forward-reference to planned marker in api-endpoints`                        |
| 12       | docs | getting-started                    | `docs: convert 3 forward-references to planned markers in getting-started`                                   |
| 13       | docs | testing-guide                      | `docs: standardize advanced-testing forward-reference to planned marker in testing-guide`                    |
| 14       | docs | run-e2e-tests                      | `docs: convert add-api-endpoint and setup-database forward-references to planned markers in run-e2e-tests`   |
| 15       | docs | plan                               | `docs(plan): mark fix-broken-links-part-c3 phase 2 (pr-c3b) checklist complete`                              |
| 16       | docs | plan                               | `docs(plan): mark fix-broken-links-part-c3 completed`                                                        |

## PR Summary

| PR       | Branch                                    | Content                                       | Counted in the 2-PR estimate? | Status      |
| -------- | ----------------------------------------- | --------------------------------------------- | ----------------------------- | ----------- |
| Setup    | `docs/fix-broken-links-part-c3-plan`      | This plan's 4 documents                       | No — standard plan-setup PR   | Not started |
| PR-C3a   | `docs/fix-c3a-redirect-path-anchor-links` | 4 files: Groups A+B+C                         | Yes                           | Not started |
| C3a sync | `docs/fix-c3a-checklist-sync`             | Checklist update only                         | No — checklist-sync PR        | Not started |
| PR-C3b   | `docs/fix-c3b-planned-marker-links`       | 8 files: Group D                              | Yes                           | Not started |
| C3b sync | `docs/fix-c3b-checklist-sync`             | Checklist update only                         | No — checklist-sync PR        | Not started |
| Archival | (its own small PR)                        | Mark plan complete, `git mv` to `plans/done/` | No — standard archival PR     | Not started |

## Progress Tracking

**Overall Progress**: 0/21 tasks completed (0%)

| Phase                               | Tasks Completed | Tasks Total | Status      |
| ----------------------------------- | --------------- | ----------- | ----------- |
| Phase 0: Plan Setup                 | 0               | 1           | Not started |
| Phase 1: PR-C3a — Groups A+B+C      | 0               | 7           | Not started |
| Phase 2: PR-C3b — Group D           | 0               | 11          | Not started |
| Phase 3: Knowledge Capture/Archival | 0               | 2           | Not started |

**Last Updated**: 2026-12-21 (plan created, not yet implemented)
