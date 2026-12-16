# Requirements: Fix Broken Links (Domain Migration and Relative-Path Bugs)

## Scope

### Part A — Finish the Domain Migration (4 files, 1 PR)

All 4 locations independently re-confirmed via `grep -n "kameravue\.com"`
at plan-creation time:

1. **`ROADMAP.md`** — lines 9, 83: `[kameravue.com](https://kameravue.com)`
   → repoint to `https://kameravue.vercel.app`.
2. **`SECURITY.md`** — lines 16, 69: `[kameravue.com](https://kameravue.com)`
   → repoint to `https://kameravue.vercel.app`.
3. **`deployment/README.md`** — line 9 (Frontend URL, repoint to Vercel),
   line 10 (Backend API URL, reword generically — no public backend
   domain exists post-Vercel-migration), line 20 (`Domain` table row,
   remove entirely), plus a 1-line wording adjustment to line 7's intro
   sentence so it doesn't contradict the corrected Frontend bullet two
   lines below it (see Resolved Decision A5).
4. **`deployment/deployment-guide.md`** — lines 362-363 (the two GFM
   autolinks in the "Test URLs" live-verification section, repoint
   Frontend to Vercel / reword Backend generically), plus one new
   historical-context disclaimer near the top of the file and one
   inline annotation on the `**Domain**:` line (line 12). The other 11
   `kameravue.com`/`api.kameravue.com` occurrences in this file (nginx
   server blocks, certbot commands, a CORS allowed-origins code
   snippet) are legitimate historical/technical setup documentation and
   are **not** edited — see Resolved Decision A4.

### Part B1 — Fix the "Missing One `../` Level" Bug (9 files, 1 PR)

7 files sharing one root-cause pattern (a directory depth miscalculation
that appears to date from the `frontend/` → `apps/kameravue-fe/` and
`backend/` → `apps/kameravue-be/` Nx restructure):

5. `apps/kameravue-be/README.md` — lines 233, 242, 243
6. `apps/kameravue-fe/README.md` — lines 269, 270
7. `apps/kameravue-be/docs/README.md` — lines 173, 174, 175
8. `apps/kameravue-fe/docs/README.md` — lines 65, 66, 67
9. `apps/kameravue-fe/docs/FRONTEND_PLAN.md` — lines 839, 840, 841, 842

Plus 2 trivial one-line-family fixes bundled into the same PR (same
root-cause family — a link to a target that doesn't exist at the
written path — no reason for a separate PR):

10. Root `README.md` — line 390: repoint from the never-created
    `docs/reference/project-structure.md` to the existing
    `docs/reference/README.md`.
11. `specs/README.md` — lines 67, 68, 69: repoint from a nonexistent
    root-level `tests/` directory to the existing `apps/kameravue-fe-e2e/`,
    `apps/kameravue-be-e2e/`, and `docs/how-to/run-e2e-tests.md`.

### Part B2 — Fix Missing `tests/` Prefix on E2E Spec-File Links (2 files, 1 PR)

12. `apps/kameravue-fe-e2e/README.md` — 16 spec-file links missing the
    `tests/` prefix (15 get the prefix added; 1,
    `registration-with-tracker.spec.ts`, is removed entirely —
    confirmed via `find . -iname "*registration-with-tracker*"` that no
    such file exists anywhere in the repo), plus 4 related-documentation
    link fixes (lines 483, 484, 485, 538).
13. `apps/kameravue-be-e2e/README.md` — 7 spec-file links missing the
    `tests/` prefix, plus 4 related-documentation link fixes (lines
    478, 479, 480, 533).

### Out of Scope

- **Part C — ~36 forward-reference links to never-written `docs/**`
  pages\*\*, spanning 14 files (see the audit's HIGH finding "Forward-reference
  links to never-written pages"). Deferred to a future, separately
  scoped plan. Not touched, not stubbed, not removed.
- **All LOW-severity findings** from the same audit: archived-plan
  table-of-contents anchor mismatches (55 occurrences, 21 folders),
  `docs/journals/**` historical entries, `docs/linkedin/History/**`
  historical posts, the migration plan's own before/after record, 2
  upstream-OSS external-path renames, and the `baeldung.com` 403. None
  of these are touched.
- **All MEDIUM (FALSE_POSITIVE) findings** — illustrative link-pattern
  examples inside `.claude/agents/*.md` / `.claude/skills/*/SKILL.md`.
  These are intentional pattern illustrations, not real links.
- **`apps/kameravue-be/README.md:235`**
  (`Production URL: <https://api.kameravue.com>`) — an additional dead
  `api.kameravue.com` reference discovered during this plan's
  verification pass. It is in neither the approved Part A file list nor
  the audit's own CRITICAL/HIGH dead-domain findings (the audit's
  "App-root README cross-links broken" finding for this file covers
  only the 3 relative-path lines fixed in Part B1, items 5 above).
  **Explicitly deferred** — flagged here as a known gap for a future
  pass, not silently dropped, but not fixed by this plan since it falls
  outside the agreed scope.
- **`apps/kameravue-fe/README.md`'s own `Production URL`**
  (`https://ikp-labs.my.id`, line 262) — a different, unrelated domain
  reference, not part of the `kameravue.com` migration and not flagged
  by the audit. Untouched.
- **Rewriting `README.md`'s root-level ASCII project-structure diagram**
  (which still shows a root-level `tests/` directory with `e2e/`/`api/`
  subdirectories that no longer exist). This is a code-fenced diagram,
  not a markdown link, so it falls outside the audit's link-checking
  scope and this plan's remit.
- **`deployment/deployment-guide.md`'s nginx server-block examples,
  certbot SSL commands, and the CORS allowed-origins code snippet**
  (11 of the file's 14 `kameravue.com` occurrences). These are
  legitimate historical/technical setup documentation for when the
  domain was live and are preserved verbatim — see Resolved Decision A4.
- **The bare IP address `170.64.130.3`** appearing in
  `deployment/README.md` and `deployment/deployment-guide.md`. Unlike
  the precedent plan's public-facing root `README.md` (where the IP was
  deliberately generalized away, per that plan's Resolved Decision 2),
  the `deployment/` folder is an operational runbook that legitimately
  needs the real server address for SSH/deployment commands. Not in
  scope for this plan (not flagged by the audit, not part of the
  approved file list).
- **`CorsConfig.java` or any other application code.** This plan edits
  only `.md` files.
- **Writing the Gherkin/BDD-writing guide that `specs/README.md`
  previously linked to.** No such file exists anywhere in the repo;
  this plan repoints the link to the closest existing equivalent
  (`docs/how-to/run-e2e-tests.md`) rather than authoring a new guide.

## Resolved Decisions

These were resolved during this plan's verification pass (see this
plan's own `README.md` summary and the orchestrating-agent exchange that
preceded this document) rather than requiring a user-facing grill-me
round, since each had exactly one factually-correct answer once verified
against the actual file tree:

**Decision A1 — Backend URL wording (Part A).** Reworded generically
(e.g. "Reached via the frontend's configured `NEXT_PUBLIC_API_URL` — no
public backend domain post-Vercel-migration") rather than substituting a
fake `api.kameravue.vercel.app`, because no such domain exists — the
backend is a DigitalOcean Droplet reached only through the frontend's
env var. Matches the precedent set in `plans/done/2026-12-05__fix-stale-deployment-docs/`'s
Resolved Decision 2.

**Decision A2 — `deployment/README.md` line 20 (`Domain` table row).**
Removed entirely rather than reworded to a historical/past-tense
framing, matching the precedent plan's Resolved Decision 3 for the
identical situation in root `README.md`.

**Decision A3 — Tone: no outage narrative.** Per the precedent plan's
Resolved Decision 1, these edits are a clean URL swap with zero mention
of _why_ the domain died (no "Hostinger," "phishing," "Namecheap," or
"appeals" language) in any public-facing file touched by this plan.

**Decision A4 — `deployment/deployment-guide.md` treatment.** Of the 14
`kameravue.com`/`api.kameravue.com` line-matches in this file, only 2
(lines 362-363) are actual rendered hyperlinks (GFM autolinks in a
live-verification section); the other 12 sit inside nginx/certbot/CORS
code blocks illustrating historical setup mechanics. Per this plan's
instructions not to delete legitimate technical content, only the 2
true dead links are repointed; the 12 code-block occurrences are left
verbatim, with a new one-paragraph historical-context disclaimer added
near the top of the file (immediately after the annotated `**Domain**:`
line) so a reader isn't misled into thinking the whole guide describes
today's live state.

**Decision A5 — `deployment/README.md` intro sentence.** Line 7
("IKP Labs is deployed on a DigitalOcean VPS with the following
setup:") directly introduces the Frontend/Backend bullets being fixed
in the same edit. Left unchanged, it would read as self-contradictory
immediately after the Frontend bullet is repointed to Vercel. Reworded
to "IKP Labs' backend is deployed on a DigitalOcean VPS; the frontend is
deployed on Vercel:" — a minimal, same-file, same-block adjustment, not
new scope.

**Decision B1 — Directory-depth fixes are computed per-link, not
pattern-copied.** For `apps/kameravue-be/docs/README.md` and
`apps/kameravue-fe/docs/README.md` (and the equivalent block in
`FRONTEND_PLAN.md`), links to the **sibling app's `docs/` directory**
need only a folder-name fix (`frontend`→`kameravue-fe`,
`backend`→`kameravue-be`) — the `../../` depth is already correct, since
both apps' `docs/` directories sit at the same depth under `apps/`.
Links to **root-level files** (`README.md`, `plans/README.md`,
`deployment/deployment-guide.md`) from those same files need one
additional `../` level. Verified by walking each link's directory tree
individually rather than applying "add one `../`" uniformly.

**Decision B2 — `specs/README.md`'s "Gherkin Testing Guide" link
target.** No dedicated gherkin/BDD-writing doc exists in the repo
(confirmed via `find`/`grep`). Repointed to `docs/how-to/run-e2e-tests.md`
(the closest existing doc that discusses running Gherkin-derived tests,
and which already links back to `specs/README.md`), with the link text
changed to "Running E2E Tests" to match what it now points to.

**Decision B3 — Root `README.md:390` target.** `docs/reference/README.md`
confirmed to exist (it's the Diátaxis reference-docs index). Repointed
there, with link text changed from "Complete structure" to "More
reference docs" since the index doesn't contain a dedicated
project-structure page.

**Decision B4 — `registration-with-tracker.spec.ts` removal.** Confirmed
via `find . -iname "*registration-with-tracker*"` (zero results) that no
such file exists anywhere in the repo. The entire README entry (heading,
3 bullet points, and surrounding blank lines) is removed rather than
"fixed," per the explicit instruction not to repoint a link to a file
that doesn't exist.

**Decision B5 — PR grouping.** 3 implementation PRs: PR-A (domain, 4
files), PR-B1 (path depth + 2 trivial fixes, 9 files), PR-B2 (`tests/`
prefix + related-doc links, 2 files). Matches the explicitly agreed
scope and this repo's precedent of grouping same-root-cause,
low-risk documentation fixes into one PR each.

## User Stories

### User Story: Recruiter/Visitor Reads `ROADMAP.md` or `SECURITY.md`

As a recruiter or visitor reading `ROADMAP.md` or `SECURITY.md`
I want the "Live"/"Live App" link to point at a working deployment
So that I actually see the running application instead of a dead domain

**Acceptance Criteria:**

```gherkin
Scenario: Visitor follows the Live link from ROADMAP.md
  Given the visitor is reading the "Phase 1 — KameraVue" status line in ROADMAP.md
  When the visitor clicks the "kameravue.vercel.app" link
  Then the browser loads https://kameravue.vercel.app and renders the KameraVue landing page
```

```gherkin
Scenario: Security researcher follows the Live App link from SECURITY.md
  Given the researcher is reading the "Reporting a Vulnerability" section of SECURITY.md
  When the researcher clicks the "kameravue.vercel.app" link
  Then the browser loads https://kameravue.vercel.app and renders the KameraVue landing page
```

### User Story: Operator Reads the Deployment Docs

As an operator following `deployment/README.md` or
`deployment/deployment-guide.md` to understand the production setup
I want the docs to clearly distinguish historical VPS+custom-domain
setup steps from today's actual live state
So that I don't attempt to verify production health against a dead
domain or assume the nginx/certbot steps are still how the frontend is
served today

**Acceptance Criteria:**

```gherkin
Scenario: Operator checks the live Test URLs section after a deploy
  Given the operator is reading "Phase 9: Verification" → "9.2 Test URLs" in deployment-guide.md
  When the operator follows the Frontend URL listed there
  Then it resolves to https://kameravue.vercel.app, not a dead kameravue.com link
```

### User Story: Developer Navigates Between App READMEs

As a developer reading `apps/kameravue-be/README.md` or
`apps/kameravue-fe/README.md`
I want the "Related Documentation" links to actually resolve
So that I can navigate to the frontend README, the main README, or the
deployment guide without hitting a 404 on GitHub

**Acceptance Criteria:**

```gherkin
Scenario: Developer follows the Frontend README link from the backend README
  Given the developer is reading apps/kameravue-be/README.md's "Related Documentation" section
  When the developer clicks the "Frontend README" link
  Then it resolves to the existing file apps/kameravue-fe/README.md
```

```gherkin
Scenario: Developer follows the Main README link from either app README
  Given the developer is reading either app's README "Related Documentation" section
  When the developer clicks the "Main README" link
  Then it resolves to the existing root README.md
```

### User Story: Developer Navigates Between Nested `docs/README.md` Files

As a developer reading `apps/kameravue-be/docs/README.md` or
`apps/kameravue-fe/docs/README.md`
I want the cross-links to the sibling app's docs, the root README, and
the deployment guide to resolve
So that I can move between the two apps' documentation without hitting
a 404

**Acceptance Criteria:**

```gherkin
Scenario: Developer follows the Frontend Documentation link from the backend docs README
  Given the developer is reading apps/kameravue-be/docs/README.md's "Related Documentation" section
  When the developer clicks the "Frontend Documentation" link
  Then it resolves to the existing directory apps/kameravue-fe/docs/
```

### User Story: Developer Reads `FRONTEND_PLAN.md`'s Related Documents

As a developer reading `apps/kameravue-fe/docs/FRONTEND_PLAN.md`
I want its "Related Documents" links to the backend plan/testing docs
and the root README to resolve
So that I can cross-reference backend testing progress while reading
the frontend plan

**Acceptance Criteria:**

```gherkin
Scenario: Developer follows the BACKEND_PLAN.md link from FRONTEND_PLAN.md
  Given the developer is reading FRONTEND_PLAN.md's "Related Documents" section
  When the developer clicks the "backend/docs/BACKEND_PLAN.md" link
  Then it resolves to the existing file apps/kameravue-be/docs/BACKEND_PLAN.md
```

### User Story: Developer Finds Project Structure Reference

As a developer reading the root `README.md`
I want the "Complete structure" link to resolve
So that I can reach further reference documentation instead of a 404

**Acceptance Criteria:**

```gherkin
Scenario: Developer follows the reference-docs link from README.md
  Given the developer is reading the "Project Structure" section of README.md
  When the developer clicks the reference-docs link
  Then it resolves to the existing docs/reference/README.md
```

### User Story: Developer Navigates `specs/README.md`'s Related Documentation

As a developer reading `specs/README.md`
I want its "Related Documentation" links to point at real, existing test
directories and docs
So that I can reach the actual E2E/API test suites instead of a
nonexistent root-level `tests/` directory

**Acceptance Criteria:**

```gherkin
Scenario: Developer follows the E2E Testing link from specs/README.md
  Given the developer is reading specs/README.md's "Related Documentation" section
  When the developer clicks the E2E Testing link
  Then it resolves to the existing directory apps/kameravue-fe-e2e/
```

### User Story: Developer Finds a Spec File from the E2E READMEs

As a developer reading `apps/kameravue-fe-e2e/README.md` or
`apps/kameravue-be-e2e/README.md`
I want every listed spec-file link to resolve to the actual test file
So that I can jump straight from the README's test inventory into the
real Playwright spec

**Acceptance Criteria:**

```gherkin
Scenario: Developer follows the login.spec.ts link from the frontend E2E README
  Given the developer is reading apps/kameravue-fe-e2e/README.md's "Test Files" section
  When the developer clicks the "login.spec.ts" link
  Then it resolves to the existing file apps/kameravue-fe-e2e/tests/login.spec.ts
```

```gherkin
Scenario: Developer follows the auth.api.spec.ts link from the backend E2E README
  Given the developer is reading apps/kameravue-be-e2e/README.md's "Test Files" section
  When the developer clicks the "auth.api.spec.ts" link
  Then it resolves to the existing file apps/kameravue-be-e2e/tests/auth.api.spec.ts
```

### User Story: No Dangling Reference to a Deleted Test File

As a developer scanning the frontend E2E README's test inventory
I want no entry for a spec file that no longer exists in the repo
So that I don't waste time looking for `registration-with-tracker.spec.ts`

**Acceptance Criteria:**

```gherkin
Scenario: Developer scans the Test Files section for stale entries
  Given the implementation PR for Part B2 has merged to main
  When a developer runs grep -rn "registration-with-tracker" apps/kameravue-fe-e2e/README.md
  Then the command finds zero matches
```

## Success Criteria

- `grep -n "kameravue\.com" ROADMAP.md SECURITY.md deployment/README.md`
  returns zero matches after PR-A merges (the 2 remaining
  `deployment-guide.md` fixes are the GFM-autolink form, checked
  separately below).
- `grep -n '<https://kameravue\.com>\|<https://api\.kameravue\.com>'
deployment/deployment-guide.md` returns zero matches after PR-A
  merges.
- `grep -c "kameravue.vercel.app" ROADMAP.md SECURITY.md
deployment/README.md deployment/deployment-guide.md` shows at least
  one match in each file after PR-A merges.
- `deployment/README.md`'s Server Information table no longer has a
  `Domain` row.
- Every link fixed in PR-B1 resolves to an existing file/directory,
  verified by re-running the specific `test -e <target>` check listed
  for that link in `technical-design.md`.
- `grep -rn "\.\./frontend/\|\.\./backend/\|\.\./\.\./frontend/\|\.\./\.\./backend/"
apps/kameravue-be/README.md apps/kameravue-fe/README.md
apps/kameravue-be/docs/README.md apps/kameravue-fe/docs/README.md
apps/kameravue-fe/docs/FRONTEND_PLAN.md` returns zero matches after
  PR-B1 merges (confirms the stale `frontend`/`backend` folder names are
  gone).
- `grep -c "tests/" apps/kameravue-fe-e2e/README.md` increases by 15 and
  `grep -c "tests/" apps/kameravue-be-e2e/README.md` increases by 7
  after PR-B2 merges, matching the 15+7 spec-file links fixed.
- `grep -rn "registration-with-tracker" apps/kameravue-fe-e2e/`
  returns zero matches after PR-B2 merges.
- All 3 implementation PRs pass `kameravue-ci.yml` before merge.
- `npx markdownlint-cli2` run against every file touched by this plan
  reports zero new violations.
- `plans/in-progress/2026-12-16__fix-broken-links-domain-and-paths/` is
  moved to `plans/done/` once all 3 PRs are merged and verified, with
  `plans/README.md`'s index updated accordingly.
