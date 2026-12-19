# Requirements: Fix Broken Links (Part C1 and Part C2)

## Scope

### Part C1 — Fix 3 Miscategorized Files (3 files, 1 PR)

All line numbers and target paths below were independently re-confirmed via
`grep -n` / `test -f` immediately before this document was written (2026-12-19),
not copied verbatim from the originating brief. `[Repo-grounded]` throughout.

1. **`docs/explanation/unit-test-java-guide.md`** — stale pre-Nx-monorepo-migration
   folder name (`backend/`) and the backend's OLD Java package
   (`com.registrationform.api`), when the actual current folder is
   `apps/kameravue-be/ikp-labs-api/` and the actual current package is
   `com.ikplabs.api` (confirmed via `head -15` on
   `apps/kameravue-be/ikp-labs-api/src/test/java/com/ikplabs/api/service/AuthServiceTest.java`).
   6 edits across lines 222, 224, 230, 237, 372, 393, 806 (7 occurrences, one line —
   237 — is the actual broken markdown link; the other 6 are stale folder/package
   names in surrounding prose/code blocks that the audit didn't flag as links but
   which this plan fixes anyway per the originating brief's explicit instruction to
   fix "ALL of these occurrences in the file, not just the one broken markdown
   link").
2. **`docs/explanation/video-screenshot-guide.md`** — 3 broken links, all missing
   the `apps/kameravue-fe-e2e/` prefix that the Nx-monorepo migration introduced:
   lines 261, 306, 321. Lines 554-555 (links to `./e2e-testing-guide.md` and
   `../setup/mcp-playwright-setup.md`) are **explicitly not touched** — those are
   genuinely-missing C3 targets, out of scope for this plan.
3. **`docs/how-to/implement-protected-routes.md`** — 1 broken link, line 210,
   same missing-prefix bug.

### Part C2 — Write 3 New Docs for Shipped Features (3 new docs, 3 PRs)

Each of these is already referenced by an existing "Related Documentation"/"Next
steps" link that currently 404s only because the target doesn't exist yet — the
existing source link's text and path need **no change**; once the target file
exists, the link resolves. Re-confirmed via `grep -n` at plan-authoring time that
both source links are still exactly as described below.

4. **`docs/how-to/upload-photos.md`** — referenced from
   `docs/how-to/sort-gallery-photos.md:203`
   (`[Upload Photos](./upload-photos.md) - How to add photos to gallery`).
   Diátaxis category: **how-to** (goal-oriented). Documents the gallery
   photo-upload feature — distinct from the existing
   `docs/how-to/upload-profile-picture.md` (profile avatar only; not touched by
   this plan except to confirm it isn't confused with the new doc).
5. **`docs/how-to/like-favorite-photos.md`** — referenced from
   `docs/how-to/sort-gallery-photos.md:204`
   (`[Like and Favorite Photos](./like-favorite-photos.md) - Interact with photos`).
   Diátaxis category: **how-to**. Documents both the like feature (public,
   appreciation-oriented) and the favorite feature (private, bookmark-oriented) —
   confirmed independent via component/service code (separate buttons, separate
   API endpoints, separate state; a photo can be liked and favorited
   independently of each other).
6. **`docs/explanation/cors-configuration.md`** — referenced from
   `docs/explanation/protected-routes-architecture.md:283`
   (`[CORS Configuration](./cors-configuration.md) - Cross-origin security`).
   Diátaxis category: **explanation** (understanding-oriented) — different
   register from C2a/C2b. Documents the real, shipped
   `apps/kameravue-be/ikp-labs-api/src/main/java/com/ikplabs/api/config/CorsConfig.java`
   configuration.

### Out of Scope

- **Part C3 — 11 genuinely-aspirational doc targets.** No corresponding built
  feature exists for any of these (confirmed via `test -f` that none exist
  anywhere in the repo). Deferred to a future, separately-scoped plan that will
  apply an "ose-public"-style (`github.com/wahidyankf/ose-public`,
  `repo-governance/conventions/formatting/emoji/emoji-vocabulary-document-status-and-process-markers.md`)
  🔜 "Coming Soon/Planned" status-marker convention instead of linking to a page
  that doesn't exist. **None of the following 11 files, nor their source files
  that currently link to them, are touched by this plan:**
  - `docs/explanation/testing/test-plan-strategy.md`
  - `docs/reference/testing/test-plan-tracker-api.md`
  - `docs/tutorials/testing/getting-started.md`
  - `docs/how-to/testing/write-new-tests.md`
  - `docs/how-to/testing/debug-failed-tests.md`
  - `docs/explanation/diataxis-framework.md`
  - `docs/tutorials/first-registration.md`
  - `docs/explanation/architecture.md`
  - `docs/how-to/add-api-endpoint.md`
  - `docs/how-to/setup-database.md`
  - `docs/tutorials/advanced-testing.md`
  - `docs/setup/mcp-playwright-setup.md`
  - `docs/explanation/e2e-testing-guide.md`
- **Any LOW-severity or archived-content findings** from
  `generated-reports/link-audit-2026-12-12-1323.md` not already fixed by the prior
  plan. Not re-litigated here.
- **`docs/how-to/upload-profile-picture.md`** — the existing, unrelated
  profile-picture doc. Not edited, not moved, not renamed. The new
  `upload-photos.md` doc must cross-reference it (one line, in "Related Guides")
  to prevent a reader confusing the two, but the profile-picture doc's own content
  is untouched.
- **`CorsConfig.java` or any other application code.** `cors-configuration.md` is
  a pure explanation doc; it describes the shipped configuration, it does not
  change it.
- **Writing a new `specs/gallery/photo-favorites.feature` file.** Confirmed via
  `grep -n -i "favorit"` against `specs/gallery/photo-management.feature` and
  `specs/gallery/photo-privacy.feature` that zero favorite-related Gherkin
  scenarios exist anywhere in `specs/`. `like-favorite-photos.md` documents this
  as a known coverage gap in its own prose (transparency, not a blocker) rather
  than this plan authoring new Gherkin to fill it — that is `specs-maker`'s remit,
  not this plan's.
- **Any change to `apps/kameravue-fe/src/app/gallery/favorited/page.tsx`** (the
  thin redirect-alias route to `/myprofile/favorited-photos`, kept only for test
  compatibility). `like-favorite-photos.md` documents the real page
  (`/myprofile/favorited-photos`) as the primary surface and mentions the alias
  route exists, without treating it as a second, independent feature.

## Resolved Decisions

These were resolved before this plan was written (by the orchestrating brief) and
independently re-verified during this plan's authoring rather than requiring a
fresh grill-me round with the user, since each had exactly one factually-correct
answer once checked against the live file tree.

**Decision 1 — C1/C2/C3 split is final.** The three sub-groups have genuinely
different remediation strategies (path fix vs. retroactive doc vs. deferred
status-marker), so splitting the originally-deferred "~36 forward-reference
links" bucket into 3 separately-scoped plans is correct, not scope creep.

**Decision 2 — PR grouping.** 4 implementation PRs: PR-C1 (3-file path fix, 1 PR),
PR-C2a/C2b/C2c (one new doc each, 3 PRs). Matches the user's explicit preference
for smaller, more visible, more-easily-rollback-able PRs over fewer larger ones.

**Decision 3 — `like-favorite-photos.md` covers both features in one doc, not
two.** The originating brief groups both under a single existing source link
(`sort-gallery-photos.md:204`, "Like and Favorite Photos"), and the two features
are closely related enough (same gallery photo entity, same UI card,
complementary interaction model) that a reader learning one will want the other
immediately after.

**Decision 4 — `cors-configuration.md` register.** Written as a Diátaxis
explanation doc (WHY the cross-origin problem exists for this specific
deployment topology, HOW the configuration solves it conceptually), not a
how-to or a restatement of `CorsConfig.java`'s own inline comments. Mirrors the
register of `protected-routes-architecture.md`, which is the doc that links to
it.

**Decision 5 — Favorites spec-gap handling.** Confirmed via grep that no
Gherkin scenario anywhere in `specs/` covers the favorite feature (only likes
have `specs/gallery/photo-likes.feature`). `like-favorite-photos.md` names this
gap explicitly in its own content (e.g., a short note under a "Testing Coverage"
or similar subsection) rather than silently presenting favorites as equally
spec-covered, and rather than this plan authoring a new feature file to close the
gap (out of this plan's remit).

**Decision 6 — `/gallery/favorited` vs `/myprofile/favorited-photos`.**
Read both page files: `apps/kameravue-fe/src/app/gallery/favorited/page.tsx` is a
thin client-side redirect (`router.replace('/myprofile/favorited-photos')`) kept
for test-path compatibility; `apps/kameravue-fe/src/app/myprofile/favorited-photos/page.tsx`
is the real implementation (grid, pagination, empty state, sort dropdown).
`like-favorite-photos.md` documents the real page as the primary navigation path
and mentions the alias exists, rather than presenting them as two independent
features.

## User Stories

### User Story: Developer Reads the Unit-Test Java Guide

As a developer reading `docs/explanation/unit-test-java-guide.md`
I want the folder names, package names, and the `AuthServiceTest.java` link to
match the actual current Nx-monorepo layout
So that I can find and run the real test file instead of hitting a 404 or copying
a `cd`/package name that doesn't exist

**Acceptance Criteria:**

```gherkin
Scenario: Developer follows the AuthServiceTest.java link
  Given the developer is reading the "Contoh Unit Test di Project Anda" section
  When the developer clicks the AuthServiceTest.java link
  Then it resolves to the existing file apps/kameravue-be/ikp-labs-api/src/test/java/com/ikplabs/api/service/AuthServiceTest.java
```

```gherkin
Scenario: Developer copies the "Running Test yang Sudah Dibuat" cd command
  Given the developer is reading the "Next Steps" section
  When the developer runs the cd command exactly as printed
  Then it changes into the existing directory apps/kameravue-be/ikp-labs-api
```

### User Story: Developer Reads the Video/Screenshot Guide

As a developer reading `docs/explanation/video-screenshot-guide.md`
I want the `playwright.config.ts` and demo-spec-file links to resolve
So that I can inspect the real Playwright config and the real demo test files

**Acceptance Criteria:**

```gherkin
Scenario: Developer follows the playwright.config.ts link
  Given the developer is reading the "Current Playwright Configuration" section
  When the developer clicks the playwright.config.ts link
  Then it resolves to the existing file apps/kameravue-fe-e2e/playwright.config.ts
```

```gherkin
Scenario: Developer follows the demo-video-recording.spec.ts link
  Given the developer is reading the "Video Recording Demo" section
  When the developer clicks the demo-video-recording.spec.ts link
  Then it resolves to the existing file apps/kameravue-fe-e2e/tests/demo-video-recording.spec.ts
```

### User Story: Developer Reads the Protected-Routes How-To

As a developer reading `docs/how-to/implement-protected-routes.md`
I want the "See Also" E2E test link to resolve
So that I can see the real Playwright test backing the documented auth flow

**Acceptance Criteria:**

```gherkin
Scenario: Developer follows the E2E Auth Flow Tests link
  Given the developer is reading the "See Also" section
  When the developer clicks the "E2E Auth Flow Tests" link
  Then it resolves to the existing file apps/kameravue-fe-e2e/tests/auth-flow.spec.ts
```

### User Story: User Learns How to Upload Gallery Photos

As a registered KameraVue user who has never uploaded a gallery photo before
I want a how-to guide covering file requirements, the public/private toggle, and
error states
So that I know what file types and sizes are accepted before I try, and
understand why an upload might be rejected

**Acceptance Criteria:**

```gherkin
Scenario: User follows the Upload Photos link from the sorting guide
  Given the user is reading docs/how-to/sort-gallery-photos.md's "Related Guides" section
  When the user clicks the "Upload Photos" link
  Then it resolves to the existing file docs/how-to/upload-photos.md
```

```gherkin
Scenario: User reads the file-requirements section before uploading
  Given the user is reading docs/how-to/upload-photos.md
  When the user reaches the validation/file-requirements section
  Then the accepted file types (JPEG, JPG, PNG, GIF, WebP), the 5MB size limit,
       and the default-private behavior are all stated explicitly
```

### User Story: User Learns How Likes and Favorites Differ

As a registered KameraVue user
I want a single guide explaining both the like button and the favorite button
So that I understand likes are public appreciation (and I can't like my own
photos) while favorites are a private bookmark list (and I can favorite my own
photos)

**Acceptance Criteria:**

```gherkin
Scenario: User follows the Like and Favorite Photos link from the sorting guide
  Given the user is reading docs/how-to/sort-gallery-photos.md's "Related Guides" section
  When the user clicks the "Like and Favorite Photos" link
  Then it resolves to the existing file docs/how-to/like-favorite-photos.md
```

```gherkin
Scenario: User reads the business-rule differences between likes and favorites
  Given the user is reading docs/how-to/like-favorite-photos.md
  When the user compares the Likes and Favorites sections
  Then the doc states that likes show a public count and cannot be placed on the
       user's own photos, while favorites show no count and can be placed on the
       user's own photos
```

### User Story: Developer Understands Why CORS Is Configured This Way

As a developer new to the KameraVue backend
I want an explanation of why CORS is configured the way it is in `CorsConfig.java`
So that I understand the cross-origin problem this specific frontend/backend
split creates, not just what the allowlist contains

**Acceptance Criteria:**

```gherkin
Scenario: Developer follows the CORS Configuration link from the protected-routes doc
  Given the developer is reading docs/explanation/protected-routes-architecture.md's "Related Concepts" section
  When the developer clicks the "CORS Configuration" link
  Then it resolves to the existing file docs/explanation/cors-configuration.md
```

```gherkin
Scenario: Developer learns why credentials require an explicit origin allowlist
  Given the developer is reading docs/explanation/cors-configuration.md
  When the developer reaches the section on allowCredentials
  Then the doc explains that combining allowCredentials(true) with a wildcard "*"
       origin is disallowed by the CORS specification, which is why CorsConfig.java
       lists explicit origins instead
```

## Success Criteria

- `grep -n "backend/ikp-labs-api\|com/registrationform/api\|Running com.registrationform" docs/explanation/unit-test-java-guide.md`
  returns zero matches after PR-C1 merges.
- `grep -n "\.\./\.\./playwright\.config\.ts\|\.\./\.\./tests/e2e/demo-" docs/explanation/video-screenshot-guide.md`
  returns zero matches after PR-C1 merges (confirms the 3 fixed links no longer
  point at the old un-prefixed paths), while
  `grep -n "e2e-testing-guide.md\|mcp-playwright-setup.md" docs/explanation/video-screenshot-guide.md`
  still matches exactly twice (confirms lines 554-555 were left untouched).
- `grep -n "\.\./\.\./tests/e2e/auth-flow\.spec\.ts" docs/how-to/implement-protected-routes.md`
  returns zero matches after PR-C1 merges.
- `test -f docs/how-to/upload-photos.md` succeeds after PR-C2a merges, and
  `docs/how-to/sort-gallery-photos.md:203`'s link to it resolves (no change needed
  to that line).
- `test -f docs/how-to/like-favorite-photos.md` succeeds after PR-C2b merges, and
  `docs/how-to/sort-gallery-photos.md:204`'s link to it resolves.
- `test -f docs/explanation/cors-configuration.md` succeeds after PR-C2c merges,
  and `docs/explanation/protected-routes-architecture.md:283`'s link to it
  resolves.
- All 4 implementation PRs pass `kameravue-ci.yml` before merge.
- `npx markdownlint-cli2` run against every file touched or created by this plan
  reports zero new violations.
- None of the 11 C3 target files, nor their source files, are touched by any
  commit in this plan (`git diff` against each PR's base commit confirms this).
- `plans/in-progress/2026-12-19__fix-broken-links-part-c1-c2/` is moved to
  `plans/done/` once all 4 PRs are merged and verified, with `plans/README.md`'s
  index updated accordingly.
