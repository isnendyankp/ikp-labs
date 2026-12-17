# Technical Design: Fix Broken Links (Domain Migration and Relative-Path Bugs)

## Architecture Overview

This is a documentation-only change — no application code, CI config, or
infrastructure is touched. Two independent problems are fixed, each with
its own diagram.

### Part A — Domain Topology (what the 4 files will describe after the fix)

```mermaid
flowchart LR
    subgraph dead["Dead — not referenced by updated docs"]
        domain["kameravue.com / api.kameravue.com\n(NXDOMAIN — confirmed dead)"]
    end

    subgraph live["Live — what the updated docs will describe"]
        browser["Reader's browser"]
        vercel["Frontend\nkameravue.vercel.app\n(Vercel, Next.js 15)"]
        droplet["Backend API\nDigitalOcean Droplet\ndescribed generically,\nno public domain,\nreached via NEXT_PUBLIC_API_URL"]
    end

    browser -->|HTTPS GET| vercel
    vercel -->|"fetch() via NEXT_PUBLIC_API_URL"| droplet
    domain -.->|"excluded from ROADMAP.md, SECURITY.md,\ndeployment/README.md, and the live-verification\nsection of deployment-guide.md"| browser
```

### Part B — Directory-Depth Bug (why the `../` count differs by link target)

```mermaid
flowchart TD
    root["IKP-Labs/ (repo root)\nREADME.md · plans/ · specs/ · deployment/"]
    apps["apps/"]
    be["kameravue-be/\nREADME.md"]
    fe["kameravue-fe/\nREADME.md"]
    beDocs["kameravue-be/docs/\nREADME.md"]
    feDocs["kameravue-fe/docs/\nREADME.md, FRONTEND_PLAN.md"]

    root --> apps
    apps --> be
    apps --> fe
    be --> beDocs
    fe --> feDocs

    beDocs -.->|"2 levels up: ../../\nreaches apps/ → correct depth\nfor a SIBLING app dir\n(only the name 'frontend' was wrong)"| feDocs
    feDocs -.->|"3 levels up: ../../../\nneeded to reach root-level\nREADME.md / plans/ / deployment/\n(files had only ../.. — missing one level)"| root
```

The bug: links from a nested `docs/` file to the **sibling app's**
`docs/` directory were already at the correct depth (2 levels: `docs/` →
app dir → `apps/`) — only the literal folder name was stale
(`frontend`/`backend` instead of `kameravue-fe`/`kameravue-be`). Links
from that same nested file to **root-level** targets needed a 3rd `../`
that was missing. Links from the shallower app-root `README.md` files
(1 level shallower than the `docs/` files) needed only 1 extra `../` to
reach root-level targets, which was also missing. Each fix below is
computed per-link against this tree, not pattern-copied.

## Implementation Approach

For each file, apply direct text replacements at the exact confirmed
line. No restructuring, no new sections except the one disclaimer
explicitly called out in PR-A. All line numbers below were re-confirmed
via `grep -n`/`sed -n` immediately before this document was written.

## PR-A: Finish the Domain Migration

### `ROADMAP.md` (2 edits)

**Line 9:**

```markdown
> **Status**: Production deployed at [kameravue.com](https://kameravue.com)
```

→

```markdown
> **Status**: Production deployed at [kameravue.vercel.app](https://kameravue.vercel.app)
```

**Line 83:**

```markdown
**Live**: [kameravue.com](https://kameravue.com) · **Repo**: [github.com/isnendyankp/ikp-labs](https://github.com/isnendyankp/ikp-labs)
```

→

```markdown
**Live**: [kameravue.vercel.app](https://kameravue.vercel.app) · **Repo**: [github.com/isnendyankp/ikp-labs](https://github.com/isnendyankp/ikp-labs)
```

### `SECURITY.md` (2 edits)

**Line 16:**

```markdown
If you discover a security vulnerability in IKP-Labs or the live application at [kameravue.com](https://kameravue.com), **please do not open a public GitHub issue.**
```

→

```markdown
If you discover a security vulnerability in IKP-Labs or the live application at [kameravue.vercel.app](https://kameravue.vercel.app), **please do not open a public GitHub issue.**
```

**Line 69:**

```markdown
**Live App**: [kameravue.com](https://kameravue.com)
```

→

```markdown
**Live App**: [kameravue.vercel.app](https://kameravue.vercel.app)
```

### `deployment/README.md` (4 edits)

**Line 7** (Resolved Decision A5 — minimal wording fix so the next 2
lines don't self-contradict):

```markdown
IKP Labs is deployed on a DigitalOcean VPS with the following setup:
```

→

```markdown
IKP Labs' backend is deployed on a DigitalOcean VPS; the frontend is deployed on Vercel:
```

**Lines 9-10:**

```markdown
- **Frontend**: [kameravue.com](https://kameravue.com)
- **Backend API**: [api.kameravue.com](https://api.kameravue.com)
```

→

```markdown
- **Frontend**: [kameravue.vercel.app](https://kameravue.vercel.app)
- **Backend API**: Reached via the frontend's configured `NEXT_PUBLIC_API_URL` — no public domain post-Vercel-migration
```

**Line 20** (Resolved Decision A2 — remove, don't reword):

```markdown
| Provider | DigitalOcean Droplet |
| OS | Ubuntu 24.04 LTS |
| Specs | 1GB RAM, 1 vCPU, 25GB SSD |
| Region | Sydney (SYD1) |
| Domain | kameravue.com (Namecheap) |
```

→

```markdown
| Provider | DigitalOcean Droplet |
| OS | Ubuntu 24.04 LTS |
| Specs | 1GB RAM, 1 vCPU, 25GB SSD |
| Region | Sydney (SYD1) |
```

### `deployment/deployment-guide.md` (annotation + disclaimer + fix)

3 edits: 1 inline annotation, 1 new disclaimer paragraph, and 1 fix to
the live-verification section.

**Line 12** (annotate, don't swap — the guide's nginx/certbot steps were
never configured for Vercel, so swapping the domain here would be
factually wrong in the other direction):

```markdown
**Domain**: kameravue.com
```

→

```markdown
**Domain**: kameravue.com _(historical — see note below; no longer live)_
```

**New disclaimer, inserted directly after line 12** (before the `---`
that follows it):

```markdown
> **Historical note**: `kameravue.com` and `api.kameravue.com` are no
> longer live (DNS does not resolve). The frontend has since migrated to
> Vercel (`https://kameravue.vercel.app`); the backend remains on this
> Droplet, reached via the frontend's `NEXT_PUBLIC_API_URL`. The
> Nginx/Certbot steps below describe the original custom-domain setup
> and remain valid reference material if a custom domain is
> reintroduced in the future — they are preserved as-is and are **not**
> a description of today's live configuration.
```

**Lines 362-363** (Phase 9 → 9.2 Test URLs — the only 2 true dead
hyperlinks in this file):

```markdown
- Frontend: <https://kameravue.com>
- Backend: <https://api.kameravue.com>
```

→

```markdown
- Frontend: <https://kameravue.vercel.app>
- Backend: reached via the frontend's `NEXT_PUBLIC_API_URL` — no public domain
```

**Unchanged (Resolved Decision A4)** — lines 206, 226, 232, 248, 254,
272, 273, 293, 296, 320, 321: nginx `server_name` directives, the
`.env.local` example, `certbot -d` flags, `sites-enabled` symlink
commands, and the `CorsConfig.java` CORS-origins code snippet. These
describe the historical setup mechanics and are preserved verbatim,
now contextualized by the new disclaimer above.

## PR-B1: Fix the Relative-Path Depth Bug (9 files)

### `apps/kameravue-be/README.md`

**Line 233:**

```markdown
- [deployment/deployment-guide.md](../deployment/deployment-guide.md)
```

→

```markdown
- [deployment/deployment-guide.md](../../deployment/deployment-guide.md)
```

**Line 242:**

```markdown
- [Frontend README](../frontend/README.md) - Frontend documentation
```

→

```markdown
- [Frontend README](../kameravue-fe/README.md) - Frontend documentation
```

**Line 243:**

```markdown
- [Main README](../README.md) - Project overview
```

→

```markdown
- [Main README](../../README.md) - Project overview
```

### `apps/kameravue-fe/README.md`

**Lines 269-270:**

```markdown
- [Main README](../README.md) - Project overview
- [Plans](../plans/README.md) - Implementation plans & feature tracking
```

→

```markdown
- [Main README](../../README.md) - Project overview
- [Plans](../../plans/README.md) - Implementation plans & feature tracking
```

### `apps/kameravue-be/docs/README.md`

**Lines 173-175** (per Resolved Decision B1 — line 173 is a
folder-rename only; lines 174-175 need the extra `../`):

```markdown
- [Frontend Documentation](../../frontend/docs/) - Frontend docs
- [Project README](../../README.md) - Main project overview
- [Deployment Guide](../../deployment/deployment-guide.md) - Production deployment
```

→

```markdown
- [Frontend Documentation](../../kameravue-fe/docs/) - Frontend docs
- [Project README](../../../README.md) - Main project overview
- [Deployment Guide](../../../deployment/deployment-guide.md) - Production deployment
```

### `apps/kameravue-fe/docs/README.md`

**Lines 65-67** (same pattern, mirrored — line 65 is a folder-rename
only; lines 66-67 need the extra `../`):

```markdown
- [Backend Documentation](../../backend/docs/) - Backend API docs
- [Plans](../../plans/README.md) - Implementation plans & tracking
- [Project README](../../README.md) - Project overview
```

→

```markdown
- [Backend Documentation](../../kameravue-be/docs/) - Backend API docs
- [Plans](../../../plans/README.md) - Implementation plans & tracking
- [Project README](../../../README.md) - Project overview
```

### `apps/kameravue-fe/docs/FRONTEND_PLAN.md`

**Lines 839-842** (lines 839-841 are folder-rename only; line 842 needs
the extra `../`):

```markdown
- [`backend/docs/BACKEND_PLAN.md`](../../backend/docs/BACKEND_PLAN.md) - Backend development progress
- [`backend/docs/TESTING_STEP_5.3.md`](../../backend/docs/TESTING_STEP_5.3.md) - Registration testing results (completed)
- [`backend/docs/TESTING_STEP_5.4.md`](../../backend/docs/TESTING_STEP_5.4.md) - Login testing results (in progress)
- [`README.md`](../../README.md) - Project overview
```

→

```markdown
- [`kameravue-be/docs/BACKEND_PLAN.md`](../../kameravue-be/docs/BACKEND_PLAN.md) - Backend development progress
- [`kameravue-be/docs/TESTING_STEP_5.3.md`](../../kameravue-be/docs/TESTING_STEP_5.3.md) - Registration testing results (completed)
- [`kameravue-be/docs/TESTING_STEP_5.4.md`](../../kameravue-be/docs/TESTING_STEP_5.4.md) - Login testing results (in progress)
- [`README.md`](../../../README.md) - Project overview
```

### Root `README.md` (1 edit)

**Line 390:**

```markdown
**📁 Complete structure**: [docs/reference/project-structure.md](docs/reference/project-structure.md)
```

→

```markdown
**📁 More reference docs**: [docs/reference/README.md](docs/reference/README.md)
```

### `specs/README.md` (3 edits)

**Lines 67-69:**

```markdown
- [Gherkin Testing Guide](../tests/gherkin/README.md) - How to write and run Gherkin tests
- [E2E Testing](../tests/e2e/) - End-to-end test implementation
- [API Testing](../tests/api/) - API contract test implementation
```

→

```markdown
- [Running E2E Tests](../docs/how-to/run-e2e-tests.md) - How to run Playwright tests derived from these specs
- [Frontend E2E Tests](../apps/kameravue-fe-e2e/) - End-to-end test implementation
- [Backend API Tests](../apps/kameravue-be-e2e/) - API contract test implementation
```

## PR-B2: Fix Missing `tests/` Prefix on E2E Spec-File Links (2 files)

### `apps/kameravue-fe-e2e/README.md`

**15 spec-file links get a `tests/` prefix added** (exact line → exact
edit):

| Line | Before                                                                   | After                                                                          |
| ---- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| 65   | `**[login.spec.ts](login.spec.ts)**`                                     | `**[login.spec.ts](tests/login.spec.ts)**`                                     |
| 74   | `**[registration.spec.ts](registration.spec.ts)**`                       | `**[registration.spec.ts](tests/registration.spec.ts)**`                       |
| 88   | `**[auth-flow.spec.ts](auth-flow.spec.ts)**`                             | `**[auth-flow.spec.ts](tests/auth-flow.spec.ts)**`                             |
| 96   | `**[landing-page.spec.ts](landing-page.spec.ts)**`                       | `**[landing-page.spec.ts](tests/landing-page.spec.ts)**`                       |
| 147  | `**[gallery.spec.ts](gallery.spec.ts)**`                                 | `**[gallery.spec.ts](tests/gallery.spec.ts)**`                                 |
| 157  | `**[photo-likes.spec.ts](photo-likes.spec.ts)**`                         | `**[photo-likes.spec.ts](tests/photo-likes.spec.ts)**`                         |
| 167  | `**[profile-picture.spec.ts](profile-picture.spec.ts)**`                 | `**[profile-picture.spec.ts](tests/profile-picture.spec.ts)**`                 |
| 175  | `**[photo-favorites.spec.ts](photo-favorites.spec.ts)**`                 | `**[photo-favorites.spec.ts](tests/photo-favorites.spec.ts)**`                 |
| 184  | `**[gallery-sorting.spec.ts](gallery-sorting.spec.ts)**`                 | `**[gallery-sorting.spec.ts](tests/gallery-sorting.spec.ts)**`                 |
| 193  | `**[ux-validation.spec.ts](ux-validation.spec.ts)**`                     | `**[ux-validation.spec.ts](tests/ux-validation.spec.ts)**`                     |
| 204  | `**[ux-confirmations.spec.ts](ux-confirmations.spec.ts)**`               | `**[ux-confirmations.spec.ts](tests/ux-confirmations.spec.ts)**`               |
| 214  | `**[ux-empty-states.spec.ts](ux-empty-states.spec.ts)**`                 | `**[ux-empty-states.spec.ts](tests/ux-empty-states.spec.ts)**`                 |
| 223  | `**[ux-story-journey.spec.ts](ux-story-journey.spec.ts)**`               | `**[ux-story-journey.spec.ts](tests/ux-story-journey.spec.ts)**`               |
| 233  | `**[demo-screenshot-capture.spec.ts](demo-screenshot-capture.spec.ts)**` | `**[demo-screenshot-capture.spec.ts](tests/demo-screenshot-capture.spec.ts)**` |
| 238  | `**[demo-video-recording.spec.ts](demo-video-recording.spec.ts)**`       | `**[demo-video-recording.spec.ts](tests/demo-video-recording.spec.ts)**`       |

**1 entire entry removed** (Resolved Decision B4 — line 82 and its
surrounding block, lines 82-87 inclusive: the heading, a blank line,
3 bullet points, and a trailing blank line):

```markdown
**[registration-with-tracker.spec.ts](registration-with-tracker.spec.ts)** - Registration with Test Plan Tracker

- ✅ Smart test user cleanup
- ✅ Test plan progress tracking
- ✅ Failed test data preservation
```

→ (removed entirely; the blank line at the end of the preceding
`registration.spec.ts` block now sits directly before the
`auth-flow.spec.ts` heading, matching the file's normal one-blank-line
spacing between entries)

**4 related-documentation link fixes:**

| Line | Before                                                                  | After                                                                           |
| ---- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| 483  | `- [Main Testing Guide](../README.md) - Overview of all test types`     | `- [Main Testing Guide](../../README.md) - Overview of all test types`          |
| 484  | `- [API Testing Guide](../api/README.md) - Backend contract tests`      | `- [API Testing Guide](../kameravue-be-e2e/README.md) - Backend contract tests` |
| 485  | `- [Gherkin/BDD Guide](../gherkin/README.md) - Business-friendly specs` | `- [Gherkin/BDD Guide](../../specs/README.md) - Business-friendly specs`        |
| 538  | `check the [main testing guide](../README.md) or refer to`              | `check the [main testing guide](../../README.md) or refer to`                   |

### `apps/kameravue-be-e2e/README.md`

**7 spec-file links get a `tests/` prefix added:**

| Line | Before                                                         | After                                                                |
| ---- | -------------------------------------------------------------- | -------------------------------------------------------------------- |
| 52   | `**[auth.api.spec.ts](auth.api.spec.ts)**`                     | `**[auth.api.spec.ts](tests/auth.api.spec.ts)**`                     |
| 62   | `**[protected.api.spec.ts](protected.api.spec.ts)**`           | `**[protected.api.spec.ts](tests/protected.api.spec.ts)**`           |
| 73   | `**[users.api.spec.ts](users.api.spec.ts)**`                   | `**[users.api.spec.ts](tests/users.api.spec.ts)**`                   |
| 86   | `**[gallery.api.spec.ts](gallery.api.spec.ts)**`               | `**[gallery.api.spec.ts](tests/gallery.api.spec.ts)**`               |
| 97   | `**[photo-likes.api.spec.ts](photo-likes.api.spec.ts)**`       | `**[photo-likes.api.spec.ts](tests/photo-likes.api.spec.ts)**`       |
| 108  | `**[error-handling.api.spec.ts](error-handling.api.spec.ts)**` | `**[error-handling.api.spec.ts](tests/error-handling.api.spec.ts)**` |
| 118  | `**[health.api.spec.ts](health.api.spec.ts)**`                 | `**[health.api.spec.ts](tests/health.api.spec.ts)**`                 |

**4 related-documentation link fixes:**

| Line | Before                                                                  | After                                                                        |
| ---- | ----------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| 478  | `- [Main Testing Guide](../README.md) - Overview of all test types`     | `- [Main Testing Guide](../../README.md) - Overview of all test types`       |
| 479  | `- [E2E Testing Guide](../e2e/README.md) - Browser-based tests`         | `- [E2E Testing Guide](../kameravue-fe-e2e/README.md) - Browser-based tests` |
| 480  | `- [Gherkin/BDD Guide](../gherkin/README.md) - Business-friendly specs` | `- [Gherkin/BDD Guide](../../specs/README.md) - Business-friendly specs`     |
| 533  | `check the [main testing guide](../README.md) or refer to`              | `check the [main testing guide](../../README.md) or refer to`                |

**Unchanged** — the existing `[API Testing Guide](../../docs/how-to/api-testing.md)`
link in this file is already correct (confirmed `docs/how-to/api-testing.md`
exists) and is not part of this plan's edit set.

## Technology Choices

None. Plain Markdown text edits via the `Edit` tool. No new dependency,
library, or framework.

## Database Changes

None.

## API Design

None. No application behavior changes.

## Integration Points

- **Markdown linting**: `.claude/hooks/format-lint-markdown.sh` runs
  automatically on every `Edit`/`Write` to a markdown file (PostToolUse
  hook per `CLAUDE.md`'s "Active Hooks" table). `.markdownlint-cli2.jsonc`
  disables `MD013` (line length), `MD024` (duplicate headings), `MD029`
  (ordered-list style), `MD033` (inline HTML), `MD041` (first-line
  heading), and `MD051` (link fragments) — none of this plan's edits
  trip any of the remaining enabled rules (they're link-text/URL swaps
  and list-item removals, not structural changes).
- **CI**: `kameravue-ci.yml` runs on each of the 3 implementation PRs;
  markdown-only changes are not expected to affect any
  lint/test/build target, but each PR must still show green CI before
  merge.
- **No file outside the lists above depends on the changed lines.**
  Confirmed via `grep -rln "frontend/README\|backend/README\|frontend/docs\|backend/docs"
apps/ docs/ --include="*.md"` (excluding the files this plan already
  edits) returning no additional hits that this plan's scope excludes.

## Verification Method

After each PR merges to `main`:

**PR-A:**

```bash
grep -n "kameravue\.com" ROADMAP.md SECURITY.md deployment/README.md
# must return zero matches
grep -n '<https://kameravue\.com>\|<https://api\.kameravue\.com>' deployment/deployment-guide.md
# must return zero matches
grep -c "kameravue.vercel.app" ROADMAP.md SECURITY.md deployment/README.md deployment/deployment-guide.md
# must show >=1 in each file
```

**PR-B1:**

```bash
test -f apps/kameravue-fe/README.md && test -f apps/kameravue-be/README.md
test -f deployment/deployment-guide.md
test -d apps/kameravue-fe/docs && test -d apps/kameravue-be/docs
test -f docs/reference/README.md
test -d apps/kameravue-fe-e2e && test -d apps/kameravue-be-e2e
test -f docs/how-to/run-e2e-tests.md
# all must succeed (exit 0) -- confirms every new link target exists
grep -rn "\.\./frontend/\|\.\./backend/\|frontend/docs\|backend/docs" \
  apps/kameravue-be/README.md apps/kameravue-fe/README.md \
  apps/kameravue-be/docs/README.md apps/kameravue-fe/docs/README.md \
  apps/kameravue-fe/docs/FRONTEND_PLAN.md
# must return zero matches
grep -n "project-structure.md" README.md
# must return zero matches
grep -n "\.\./tests/" specs/README.md
# must return zero matches
```

**PR-B2:**

```bash
grep -c "tests/" apps/kameravue-fe-e2e/README.md   # expect +15 vs. pre-fix baseline
grep -c "tests/" apps/kameravue-be-e2e/README.md    # expect +7 vs. pre-fix baseline
grep -rn "registration-with-tracker" apps/kameravue-fe-e2e/
# must return zero matches
grep -n "\.\./api/README\|\.\./e2e/README\|\.\./gherkin/README" \
  apps/kameravue-fe-e2e/README.md apps/kameravue-be-e2e/README.md
# must return zero matches
```
