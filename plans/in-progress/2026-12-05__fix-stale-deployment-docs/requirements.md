# Requirements: Fix Stale Deployment Docs (Vercel Migration)

## Scope

### In Scope

**`README.md` — 6 locations, all independently re-confirmed via
`grep -n "kameravue\.com\|api\.kameravue\.com" README.md` at plan-creation
time:**

1. Line 23 — `**Live Demo**: [kameravue.com](https://kameravue.com)` →
   repoint to the Vercel URL.
2. Line 27 — `- **Production**: [kameravue.com](https://kameravue.com)
(Frontend) | [api.kameravue.com](https://api.kameravue.com) (Backend)` →
   repoint Frontend to the Vercel URL; describe Backend generically (no
   bare IP — see Resolved Decision 2).
3. Line 123 — `- **Domain**: kameravue.com (Namecheap)` (inside the
   "Production Infrastructure" bullet list) → removed entirely (see
   Resolved Decision 3). The sibling bullets (`Hosting`, `Reverse Proxy`,
   `Process Manager`, `Database`) are unaffected and stay as-is.
4. Lines 181–182 (inside `## Production Deployment` → `### Live URLs`) —
   `- **Frontend**: [https://kameravue.com](https://kameravue.com)` and
   `- **Backend API**: [https://api.kameravue.com](https://api.kameravue.com)`
   → Frontend repointed to the Vercel URL; Backend API described
   generically (no bare IP).
5. Line 582 (inside `### Project Purpose`) —
   `**Live at**: [kameravue.com](https://kameravue.com)` → repointed to the
   Vercel URL.

**`docs/reference/api-endpoints.md` — 1 location, independently
re-confirmed via the same grep:**

6. Lines 378–379, inside the documented CORS allowed-origins list's
   `**Production:**` subsection (sitting directly after a `**Development:**`
   subsection listing several `localhost` ports, which is unaffected and
   stays as-is) —

   ```markdown
   - `https://kameravue.com`
   - `https://www.kameravue.com`
   ```

   → replaced with a single line, `` - `https://kameravue.vercel.app` ``
   (see Resolved Decision 4).

**All 6 locations are edited in a single bundled implementation PR** (see
Resolved Decision 5).

### Non-Scope

- **The Hostinger phishing-flag dispute, its appeals, or any DNS/domain
  restoration work.** This plan's only job is to stop the docs from
  asserting a dead setup works — it does not and cannot fix the underlying
  account dispute.
- **Any mention of the outage's cause in public docs.** Per Resolved
  Decision 1, `README.md` and `docs/reference/api-endpoints.md` get a clean
  URL swap with zero narrative — no "domain unavailable," no "migrated
  hosting," no Hostinger/phishing/appeals reference of any kind. The real
  context lives only in this plan's own `README.md`/`requirements.md`.
- **Publishing the backend's bare IP address anywhere in public docs.** Per
  Resolved Decision 2, the backend is described generically
  ("DigitalOcean Droplet, reachable via the frontend's configured
  `NEXT_PUBLIC_API_URL`") rather than as `http://170.64.130.3:8080`. The
  real IP is used only in this plan's own documents and in conversation,
  never committed to a public-facing doc file.
- **`apps/kameravue-be/ikp-labs-api/.../CorsConfig.java` code changes.** The
  code already contains the correct, live CORS state (PR #359, already
  merged) and deliberately keeps the dormant `kameravue.com`/
  `www.kameravue.com` origins "for when restored." This plan touches only
  the **documentation** describing CORS behavior
  (`docs/reference/api-endpoints.md`), not the CORS configuration itself.
- **`docs/linkedin/**`\*\* (8+ dated social-media post archives, confirmed via
  the same grep pattern) — these describe what was true on each post's
  publish date. Editing them would falsify history.
- **`plans/done/**`** (e.g.
`plans/done/2026-01-19\_\_landing-page/{checklist,technical-design}.md`,
  also matched by the grep) — historical plan records, same reasoning as
  above.
- **The cryptominer compromise and its remediation.** Resolved, one-time
  incident response. Recorded in this plan's own `README.md` as internal
  context for _why_ the backend redeploy used a fresh `git clone`, but
  never documented as an ongoing concern or live risk anywhere, public or
  internal.
- **The `## Production Deployment` section's intro sentence** ("This
  project is deployed on a DigitalOcean VPS with full SSL encryption.")
  **and its `### Deployment Commands` subsection** (`README.md` lines
  ~175–210, including a `cd frontend && npm run setup:linux` command that
  appears to predate the Nx migration and reference a directory layout
  that no longer exists). These are stale for reasons independent of the
  Vercel migration and are explicitly deferred to a future, separately
  scoped doc-cleanup plan rather than folded into this one.
- **Closing out `plans/in-progress/2026-11-21__vercel-frontend-deploy/`.**
  That plan is still open; its own checklist's manual Phase 2/3b items are
  unchecked even though live evidence shows them done. This plan does not
  touch or archive it — flagged as a loose end for separate action.

## Resolved Grill-Me Decisions

**Decision 1 — Outage disclosure tone.** **Option A (minimal, no
history)** for public docs: a clean URL swap to `kameravue.vercel.app` in
`README.md` and `docs/reference/api-endpoints.md`, with zero mention of why
the old domain isn't used — no "temporarily unavailable," no Hostinger, no
phishing, no appeals. The full real context (Hostinger's phishing flag,
confirmed NXDOMAIN, the migration reasoning) is instead captured completely
and accurately in this plan's own `README.md` and this `requirements.md` —
documents that become the permanent internal record once archived to
`plans/done/`, matching how every other plan this session documents its
real "why."

**Decision 2 — Backend address in public docs.** **Option A** — generic
description only ("DigitalOcean Droplet, reachable via the frontend's
configured `NEXT_PUBLIC_API_URL`"). No bare IP (`170.64.130.3`) is published
in any public-facing doc file. A public GitHub README pointing a port
scanner at a specific IP is a materially different (and higher) risk than
publishing a now-dead domain name was — especially given that IP was
already the target of one cryptominer compromise.

**Decision 3 — `README.md` line 123 (`**Domain**: kameravue.com
(Namecheap)`).** **Option A** — remove the line entirely rather than
reword it to a historical/past-tense framing. Consistent with Decision 1's
"no history in public docs" resolution.

**Decision 4 — `docs/reference/api-endpoints.md` CORS origins list.**
**Option A** — drop the dormant `kameravue.com`/`www.kameravue.com` lines
from the doc, listing only `https://kameravue.vercel.app`. This makes the
doc describe only origins that are actually reachable today; it
intentionally diverges slightly from `CorsConfig.java`, which still lists
the dormant code-level origins "for when restored" — that code-level
judgment call is explicitly preserved (Non-Scope, above), only the public
doc's list is trimmed to current reality.

**Decision 5 — PR count.** **Option A** — a single bundled implementation
PR covering both files. Matches session precedent for genuinely low-risk,
same-class documentation fixes discovered together.

## User Stories

### User Story: Accurate Live-Demo Link

As a recruiter or visitor reading the root `README.md`
I want the "Live Demo" / "Live URLs" links to point at a working deployment
So that I can actually see the running application instead of hitting a dead domain

**Acceptance Criteria:**

```gherkin
Scenario: Visitor follows the Live Demo link from README.md
  Given the visitor is reading the "Status" section of README.md
  When the visitor clicks the "Live Demo" link
  Then the browser loads https://kameravue.vercel.app and renders the KameraVue landing page
```

```gherkin
Scenario: Visitor follows the Live URLs frontend link from the Production Deployment section
  Given the visitor is reading the "Production Deployment" → "Live URLs" section of README.md
  When the visitor clicks the "Frontend" link
  Then the browser loads https://kameravue.vercel.app and renders the KameraVue landing page
```

### User Story: No Dead-Domain References Remain

As a maintainer auditing the repo's public documentation
I want zero remaining references to `kameravue.com` or `api.kameravue.com` in `README.md` or `docs/reference/api-endpoints.md`
So that nobody reading these files is misled into believing the old domain is still live

**Acceptance Criteria:**

```gherkin
Scenario: Grepping README.md for the dead domain after the fix
  Given the implementation PR has merged to main
  When a maintainer runs `grep -n "kameravue\.com\|api\.kameravue\.com" README.md`
  Then the command finds zero matches
```

```gherkin
Scenario: Grepping the API endpoints reference doc for the dead domain after the fix
  Given the implementation PR has merged to main
  When a maintainer runs `grep -n "kameravue\.com\|api\.kameravue\.com" docs/reference/api-endpoints.md`
  Then the command finds zero matches
```

### User Story: No Backend IP Leaked in Public Docs

As the project owner, mindful that this Droplet was previously compromised by a cryptominer
I want the backend's address described generically rather than as a bare IP in public docs
So that the public repository does not hand a port-scanning target directly to anyone browsing GitHub

**Acceptance Criteria:**

```gherkin
Scenario: Grepping README.md for the backend's real IP after the fix
  Given the implementation PR has merged to main
  When a maintainer runs `grep -n "170.64.130.3" README.md docs/reference/api-endpoints.md`
  Then the command finds zero matches
```

### User Story: Internal Record Preserves Full Context

As a future maintainer reading this plan's archived documents in `plans/done/`
I want the real reason the deployment changed — the Hostinger phishing flag, the Vercel migration, the CORS update — fully documented
So that the project's history remains understandable even though the public README stays minimal

**Acceptance Criteria:**

```gherkin
Scenario: Reading the archived plan's README for the real deployment history
  Given this plan has been archived to plans/done/2026-12-05__fix-stale-deployment-docs/
  When a future maintainer opens its README.md
  Then it accurately describes the Hostinger phishing flag, the confirmed NXDOMAIN status, the Vercel migration, and the CORS update
```

## Success Criteria

- `grep -n "kameravue\.com\|api\.kameravue\.com" README.md
docs/reference/api-endpoints.md` returns zero matches after the
  implementation PR merges.
- `grep -n "170.64.130.3" README.md docs/reference/api-endpoints.md`
  returns zero matches (never published in the first place, verified
  negative).
- `README.md`'s "Live Demo" and "Production Deployment → Live URLs →
  Frontend" links both point to `https://kameravue.vercel.app`, which
  returns HTTP 200 when fetched.
- `README.md`'s "Production Infrastructure" bullet list no longer contains
  a `**Domain**` line.
- `docs/reference/api-endpoints.md`'s CORS "Production" subsection lists
  only `https://kameravue.vercel.app`.
- `docs/linkedin/**` and `plans/done/**` are untouched by this plan's diff.
- The implementation PR passes `kameravue-ci.yml` (markdown-only change;
  no lint/test/build targets are expected to be affected, but CI must still
  be green before merge).
