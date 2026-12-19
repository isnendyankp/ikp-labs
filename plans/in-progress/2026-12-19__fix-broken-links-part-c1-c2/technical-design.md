# Technical Design: Fix Broken Links (Part C1 and Part C2)

## Architecture Overview

This plan has two unrelated halves: C1 is a pure-text link-path fix (no new
content); C2 is retroactive documentation authoring for already-shipped code (new
files, zero application-code changes). Each gets its own diagram.

### Part C1 — Why These 3 Files Were Miscategorized

```mermaid
flowchart TD
    audit["Link audit: ~36 forward-reference\nlinks bucketed as 'Part C'"]
    audit --> check{"Does the target\nfile actually exist?"}
    check -->|"No — 11 files,\nno built feature"| c3["C3: genuinely aspirational\nOUT OF SCOPE — deferred"]
    check -->|"Yes, but at the\nwrong relative path\n(3 files)"| c1["C1: same bug class as\nthe already-fixed Part B\n— THIS PLAN, PR-C1"]
    check -->|"No, but the feature\nis fully shipped\n(3 files)"| c2["C2: retroactive docs\nfor shipped code\n— THIS PLAN, PR-C2a/b/c"]
```

The audit's tooling only checks "does this path resolve," so it correctly flagged
all 3 buckets as broken — it had no way to distinguish "wrong path" (C1) from
"page never written for a shipped feature" (C2) from "page never written, nothing
built yet" (C3). This plan's own file-by-file inspection made that distinction.

### Part C2 — Source Link → New Doc → Underlying Shipped Code

```mermaid
flowchart LR
    subgraph sources["Existing docs with a currently-dead link"]
        sort["sort-gallery-photos.md:203\nsort-gallery-photos.md:204"]
        prot["protected-routes-architecture.md:283"]
    end

    subgraph newdocs["New docs this plan writes"]
        upload["how-to/upload-photos.md"]
        like["how-to/like-favorite-photos.md"]
        cors["explanation/cors-configuration.md"]
    end

    subgraph code["Already-shipped source code"]
        uploadCode["PhotoUploadForm.tsx\nFABUpload.tsx\ngallery/upload/page.tsx"]
        likeCode["LikeButton.tsx · photoLikeService.ts"]
        favCode["FavoriteButton.tsx · photoFavoriteService.ts"]
        corsCode["CorsConfig.java"]
    end

    sort -->|"link text/path unchanged,\nonly 404s because target\ndidn't exist"| upload
    sort -->|"same"| like
    prot -->|"same"| cors

    upload -.->|documents| uploadCode
    like -.->|documents| likeCode
    like -.->|documents| favCode
    cors -.->|documents| corsCode
```

## Implementation Approach

For C1: direct text replacements at the exact confirmed line, same pattern as the
precedent plan's PR-A/PR-B1/PR-B2. For C2: new files, Diátaxis-conformant, built
from the grounding facts below — not from memory, not invented.

---

## PR-C1: Fix 3 Miscategorized Files

### `docs/explanation/unit-test-java-guide.md` (6 edits, 1 file)

**Lines 220-233 (File Structure code block) — lines 222, 224, 230:**

````markdown
```text
backend/ikp-labs-api/
├── src/main/java/
│   └── com/registrationform/api/
│       ├── controller/
│       ├── service/
│       │   └── AuthService.java         ← Code yang mau di-test
│       └── repository/
└── src/test/java/
    └── com/registrationform/api/
        └── service/
            └── AuthServiceTest.java     ← Unit test file
```
````

→

````markdown
```text
apps/kameravue-be/ikp-labs-api/
├── src/main/java/
│   └── com/ikplabs/api/
│       ├── controller/
│       ├── service/
│       │   └── AuthService.java         ← Code yang mau di-test
│       └── repository/
└── src/test/java/
    └── com/ikplabs/api/
        └── service/
            └── AuthServiceTest.java     ← Unit test file
```
````

**Line 237 (the broken markdown link):**

```markdown
File: [`AuthServiceTest.java`](../../backend/ikp-labs-api/src/test/java/com/registrationform/api/service/AuthServiceTest.java)
```

→

```markdown
File: [`AuthServiceTest.java`](../../apps/kameravue-be/ikp-labs-api/src/test/java/com/ikplabs/api/service/AuthServiceTest.java)
```

**Lines 372, 393 (illustrative Maven console output, 2 identical-text edits):**

```markdown
Running com.registrationform.api.service.AuthServiceTest
```

→ (both occurrences)

```markdown
Running com.ikplabs.api.service.AuthServiceTest
```

**Line 806 (Next Steps `cd` command):**

````markdown
```bash
cd backend/ikp-labs-api
mvn test -Dtest=AuthServiceTest
```
````

→

````markdown
```bash
cd apps/kameravue-be/ikp-labs-api
mvn test -Dtest=AuthServiceTest
```
````

### `docs/explanation/video-screenshot-guide.md` (3 edits, 1 file)

**Line 261:**

```markdown
Location: [`playwright.config.ts`](../../playwright.config.ts)
```

→

```markdown
Location: [`playwright.config.ts`](../../apps/kameravue-fe-e2e/playwright.config.ts)
```

**Line 306:**

```markdown
File: [`tests/e2e/demo-video-recording.spec.ts`](../../tests/e2e/demo-video-recording.spec.ts)
```

→

```markdown
File: [`tests/e2e/demo-video-recording.spec.ts`](../../apps/kameravue-fe-e2e/tests/demo-video-recording.spec.ts)
```

**Line 321:**

```markdown
File: [`tests/e2e/demo-screenshot-capture.spec.ts`](../../tests/e2e/demo-screenshot-capture.spec.ts)
```

→

```markdown
File: [`tests/e2e/demo-screenshot-capture.spec.ts`](../../apps/kameravue-fe-e2e/tests/demo-screenshot-capture.spec.ts)
```

**Unchanged (explicitly out of scope — C3 targets):** lines 554-555
(`[E2E Testing Guide](./e2e-testing-guide.md)` and
`[MCP Playwright Setup](../setup/mcp-playwright-setup.md)`). Both files are
confirmed non-existent anywhere in the repo and are on the C3 deferred list.

### `docs/how-to/implement-protected-routes.md` (1 edit, 1 file)

**Line 210:**

```markdown
- [E2E Auth Flow Tests](../../tests/e2e/auth-flow.spec.ts) - Playwright test implementation
```

→

```markdown
- [E2E Auth Flow Tests](../../apps/kameravue-fe-e2e/tests/auth-flow.spec.ts) - Playwright test implementation
```

---

## PR-C2a: `docs/how-to/upload-photos.md`

**Diátaxis category**: how-to (goal-oriented). **Template precedent**: follow the
exact section structure of `docs/how-to/sort-gallery-photos.md` — title, 1-line
intro, "What You'll Learn", "Prerequisites", "Step-by-Step Guide", supporting
sections, "Related Guides", "Next Steps".

### Grounding facts (verified against source — use these, do not invent)

**Two entry points to the upload page** (`/gallery/upload`):

- The floating green circular **Upload** button
  (`apps/kameravue-fe/src/components/gallery/FABUpload.tsx`), fixed
  bottom-right, visible on every gallery page, navigates to `/gallery/upload` on
  click.
- Direct navigation to the dedicated Upload Photo page
  (`apps/kameravue-fe/src/app/gallery/upload/page.tsx`), which requires
  authentication — an unauthenticated visitor is redirected to `/login`.

**The form** (`apps/kameravue-fe/src/components/gallery/PhotoUploadForm.tsx`):

- A drag-and-drop zone that is also click-to-browse (file input is hidden,
  triggered by clicking the dashed-border zone).
- Accepted file types: JPEG, JPG, PNG, GIF, WebP
  (`image/jpeg, image/jpg, image/png, image/gif, image/webp`). Confirmed by
  `specs/gallery/photo-upload.feature`'s "Upload rejected for invalid file
  types" Scenario Outline that `.pdf`, `.txt`, `.docx`, `.mp4` are rejected.
- Maximum file size: 5MB (`5 * 1024 * 1024` bytes). Confirmed by the spec's
  "Upload rejected for oversized file" scenario.
- Optional **Title** field, 100-character limit, live `{title.length}/100`
  counter.
- Optional **Description** field, 500-character limit, live
  `{description.length}/500` counter, textarea.
- A **Public/Private** checkbox toggle, unchecked (private) by default.
  Confirmed by the spec's "Upload photo without specifying privacy setting"
  scenario: "Then the photo should default to private visibility."
- The Upload button is disabled until a file is selected, and while uploading
  shows "Uploading...".
- On success: a toast "Photo uploaded successfully!" (via the app's
  `useToast`/`ToastContext`), then redirect to `/gallery`.
- On failure: an inline red error banner showing the server's error message.
- A **Clear** button resets the whole form (file, preview, title, description,
  privacy, error). A **Cancel** button navigates to `/gallery` without
  submitting.
- Each user's uploaded photos are stored in a user-specific subdirectory on the
  backend — confirmed by the spec's "Upload photo creates user-specific
  directory" scenario. This is backend storage detail worth one sentence, not a
  how-to step.
- Client-side validation (file type/size) is a UX nicety; final enforcement is
  server-side (`FileStorageService`'s gallery-photo validation and
  `GalleryService.uploadPhoto()`, per the comments in
  `specs/gallery/photo-upload.feature`). State this explicitly so a reader
  understands client rejection ≠ the only enforcement layer.

### Required content checklist for the doc itself

- [ ] "What You'll Learn" bullets: both entry points, accepted file types/size,
      the public/private default, what happens on success/error.
- [ ] "Prerequisites": must be logged in (same as `sort-gallery-photos.md`'s
      pattern).
- [ ] "Step-by-Step Guide": numbered steps for (1) opening the upload page via
      either entry point, (2) selecting/dropping a file and seeing the preview,
      (3) optionally filling title/description, (4) choosing public vs private,
      (5) submitting and what success looks like.
- [ ] A "File Requirements" or "Validation Rules" table/section: accepted types,
      max size, what happens when each is violated (error message text, taken
      verbatim from `PhotoUploadForm.tsx`'s `setError(...)` calls).
- [ ] A short note distinguishing this doc from
      `docs/how-to/upload-profile-picture.md` (profile avatar, singular,
      different feature) in "Related Guides".
- [ ] "Related Guides": link to `./sort-gallery-photos.md`,
      `./like-favorite-photos.md` (once it exists after PR-C2b — if PR-C2a
      merges first, this is a forward reference to a doc this same plan writes
      next; acceptable since both ship within this plan's own lifecycle, unlike
      C3's indefinite-horizon forward references), and
      `./upload-profile-picture.md`.
- [ ] No invented UI copy, error strings, or behavior — every claim must trace
      to `PhotoUploadForm.tsx`, `FABUpload.tsx`,
      `apps/kameravue-fe/src/app/gallery/upload/page.tsx`, or
      `specs/gallery/photo-upload.feature`.

---

## PR-C2b: `docs/how-to/like-favorite-photos.md`

**Diátaxis category**: how-to. **Template precedent**: same structure as
`sort-gallery-photos.md`, adapted for two related-but-independent features in one
doc (two clearly separated subsections, "Liking Photos" and "Favoriting Photos",
plus a comparison).

### Grounding facts — Likes (public)

- Button: `apps/kameravue-fe/src/components/LikeButton.tsx`. Outline heart ♡ →
  filled red heart ❤️. Shows a public like count next to the button
  (`countLabel`: `"N like"`/`"N likes"`).
- Optimistic UI update: the heart and count flip immediately on click (spec:
  "within 50ms"), with automatic rollback to the prior state if the API call
  fails, plus an error message and the ability to retry.
- Endpoint: `POST /api/gallery/photo/{photoId}/like` to like,
  `DELETE /api/gallery/photo/{photoId}/like` to unlike
  (`apps/kameravue-fe/src/services/photoLikeService.ts`).
- Business rules (service comments + `specs/gallery/photo-likes.feature`):
  - Cannot like your own photo — the button is disabled client-side
    (`isOwnPhoto` prop) with the label "You cannot like your own photo"; the
    backend also returns 403.
  - Cannot like a private photo (only public photos can be liked) — backend 403.
  - Cannot like the same photo twice — backend 409 Conflict.
  - Must be authenticated — backend 401, like not saved.
- Liked photos collect on a dedicated page, `/myprofile/liked-photos`
  (backend `GET /api/gallery/liked-photos`), sortable (newest / oldest /
  mostLiked / mostFavorited) and paginated at 12 per page.
- State and count persist across page refresh, and a like is automatically
  removed (cascade) if the liked photo is later deleted by its owner.
- Spec coverage: fully covered by `specs/gallery/photo-likes.feature` (16
  scenarios) — this doc can state likes are spec-covered without qualification.

### Grounding facts — Favorites (private)

- Button: `apps/kameravue-fe/src/components/FavoriteButton.tsx`. Outline star
  ☆ → filled gold star ⭐. **No count is ever shown** — favorites are a private
  bookmark list, not a public metric.
- Optimistic UI update, same rollback-on-failure pattern as likes.
- Endpoint: `POST /api/gallery/photo/{photoId}/favorite` to favorite,
  `DELETE /api/gallery/photo/{photoId}/favorite` to unfavorite
  (`apps/kameravue-fe/src/services/photoFavoriteService.ts`).
- Key business-rule difference from likes: **you CAN favorite your own
  photos** (no `isOwnPhoto`-style block exists on `FavoriteButton`).
- Favorited photos collect on `/myprofile/favorited-photos` (backend
  `GET /api/gallery/favorited-photos`), same grid/pagination/sort pattern as
  liked photos. `/gallery/favorited` is a thin client-side redirect alias to
  the same page (`apps/kameravue-fe/src/app/gallery/favorited/page.tsx`,
  kept for test-path compatibility) — mention it exists, but document
  `/myprofile/favorited-photos` as the primary path.
- Privacy enforcement: the favorited-photos list only ever returns the
  current user's own favorites (scoped from the JWT); no other user can see
  it.
- **Spec coverage gap** — confirmed via `grep -n -i "favorit"` against
  `specs/gallery/photo-management.feature` and
  `specs/gallery/photo-privacy.feature`: zero matches. No
  `specs/gallery/photo-favorites.feature` exists either. The doc must state
  this explicitly (e.g., a short "Testing Coverage" note: "likes are covered
  by `specs/gallery/photo-likes.feature`; favorites currently have no
  dedicated Gherkin spec — this is a known documentation/test gap, not a
  missing feature") rather than imply parity with likes.

### Independence confirmation (for the doc's comparison section)

Confirmed via `LikeButton.tsx`/`FavoriteButton.tsx`/service code: likes and
favorites are two fully independent pieces of per-user, per-photo state (no
shared toggle, no mutual exclusivity) — a photo can be liked and not favorited,
favorited and not liked, both, or neither, all independently.

### Required content checklist for the doc itself

- [ ] "What You'll Learn" bullets covering both features and their core
      difference (public count vs. private bookmark).
- [ ] "Prerequisites": logged in.
- [ ] A comparison table or two side-by-side subsections: icon, color, count
      visibility, "can you act on your own photo?", where the resulting
      collection page lives.
- [ ] Step-by-step for liking a photo and viewing the Liked Photos page.
- [ ] Step-by-step for favoriting a photo and viewing the Favorited Photos
      page.
- [ ] Error/edge-case subsection: what happens on each documented business-rule
      violation (own-photo like attempt, private-photo like attempt, duplicate
      like/favorite, unauthenticated).
- [ ] The spec-coverage-gap note for favorites, worded as a transparency note,
      not an alarm.
- [ ] "Related Guides": link to `./sort-gallery-photos.md` and
      `./upload-photos.md`.
- [ ] No invented copy — every claim traces to `LikeButton.tsx`,
      `FavoriteButton.tsx`, `photoLikeService.ts`, `photoFavoriteService.ts`,
      the 4 page files listed above, or `specs/gallery/photo-likes.feature`.

---

## PR-C2c: `docs/explanation/cors-configuration.md`

**Diátaxis category**: explanation (understanding-oriented) — distinct register
from C2a/C2b. **Template precedent**: mirror the section shape of
`docs/explanation/protected-routes-architecture.md` (the doc that links to this
one): "What Is X", "Why X", an architecture/sequence diagram, "Key
Components"/config walkthrough, "Security Considerations", "Trade-offs and
Design Decisions", "Related Concepts", "Further Reading".

### Grounding facts (from `CorsConfig.java`)

Read the file in full before writing. Its inline comments are in Indonesian —
do not restate them verbatim; translate the underlying concept into the doc's
own English explanatory prose.

- **The problem this solves**: browsers enforce the Same-Origin Policy — a page
  served from one origin (scheme + host + port) cannot call an API on a
  different origin by default. KameraVue's frontend and backend are genuinely
  different origins in both environments:
  - Development: frontend `http://localhost:3002`, backend
    `http://localhost:8081` — different ports.
  - Production: frontend `https://kameravue.vercel.app` (Vercel), backend a
    separate DigitalOcean Droplet — different hosts entirely. This is _not_ a
    local-dev-only workaround; the production topology requires it.
- **The preflight mechanic**: for non-"simple" requests (anything with a JSON
  body, an `Authorization` header, etc.), the browser first sends an `OPTIONS`
  request ("preflight") asking the server's permission, then only sends the
  real request if the server's CORS response allows it.
- **`allowedOrigins`** (the explicit allowlist, not a wildcard): 6 development
  localhost origins (ports 3000-3005, covering Next.js's auto-port-reassignment
  behavior) plus 3 production origins — `https://kameravue.com` and
  `https://www.kameravue.com` (both dead; the code comment explicitly keeps
  them "kept for when restored" — this ties directly to the domain-migration
  story documented in the prior plan,
  `plans/done/2026-12-16__fix-broken-links-domain-and-paths/`) and the live
  `https://kameravue.vercel.app`.
- **`allowedMethods`**: GET, POST, PUT, DELETE, OPTIONS.
- **`allowedHeaders`**: `Authorization` (carries the JWT bearer token —
  call this out as the one that matters most for this app's auth model),
  `Content-Type`, `Accept`, `Origin`, the two
  `Access-Control-Request-*` preflight headers, `X-Requested-With`.
- **`exposedHeaders`**: `Access-Control-Allow-Origin`,
  `Access-Control-Allow-Credentials`, `Authorization` — headers the frontend
  JS is allowed to read off the response (browsers hide all but a small
  default set unless explicitly exposed).
- **`allowCredentials(true)`**: required so the browser will actually attach
  and the server will accept the `Authorization` header cross-origin. The CORS
  spec forbids combining `allowCredentials(true)` with a wildcard `"*"` origin
  — this is _why_ the configuration must enumerate explicit origins rather
  than using `"*"`, and is worth its own explanatory paragraph, not just a
  bullet.
- **`setMaxAge(3600L)`**: the browser caches a successful preflight response
  for 1 hour, avoiding a repeat `OPTIONS` round-trip for every request in that
  window.
- **Where this plugs in**: `source.registerCorsConfiguration("/**", configuration)`
  applies the rule to every endpoint; a one-sentence mention that Spring
  Security auto-detects the `CorsConfigurationSource` bean (no separate wiring
  needed in `SecurityConfig`) is useful context but not the doc's focus.

### Required content checklist for the doc itself

- [ ] "What Is CORS" / "Why CORS Matters Here" sections explaining the
      Same-Origin Policy problem specifically for KameraVue's split-deployment
      topology (Vercel frontend, Droplet backend) — not a generic CORS
      tutorial.
- [ ] A diagram (sequence or flow) showing the preflight `OPTIONS` → actual
      request flow between browser, frontend origin, and backend origin.
- [ ] A walkthrough of each configured piece (`allowedOrigins`,
      `allowedMethods`, `allowedHeaders`, `exposedHeaders`,
      `allowCredentials`, `maxAge`) explaining _why_ that specific value/shape
      was chosen, not just restating it.
- [ ] A "Security Considerations" section explaining the
      wildcard-vs-credentials conflict and why explicit origins are the only
      valid choice given `allowCredentials(true)`.
- [ ] A "Trade-offs and Design Decisions" section discussing the deliberate
      choice to keep the 2 dead `kameravue.com`/`www.kameravue.com` origins in
      the allowlist (pro: no code change needed if the custom domain is ever
      restored; con: dead weight a reader might wrongly assume is live) —
      cross-reference the domain-migration plan for the dead-domain backstory.
- [ ] "Related Concepts": link to `./protected-routes-architecture.md` and
      `./authentication-architecture.md`.
- [ ] No code edits to `CorsConfig.java` — this PR touches only the new
      markdown file.

## Technology Choices

None new. Plain Markdown for all edits and new files. No new dependency,
library, or framework.

## Database Changes

None.

## API Design

None — no application behavior changes. C2 docs describe existing endpoints;
they do not add or modify any.

## Integration Points

- **Markdown linting**: `.claude/hooks/format-lint-markdown.sh` runs
  automatically on every `Edit`/`Write` to a markdown file (PostToolUse hook per
  `CLAUDE.md`'s "Active Hooks" table). Every new/edited file in this plan must
  pass `markdownlint-cli2` with zero new violations.
- **CI**: `kameravue-ci.yml` runs on each of the 4 implementation PRs;
  markdown-only changes are not expected to affect any lint/test/build target,
  but each PR must still show green CI before merge.
- **Diátaxis categorization**: `docs/how-to/` for C2a/C2b, `docs/explanation/`
  for C2c — matches the existing directory each new doc's source link already
  implies (the source links live in `docs/how-to/sort-gallery-photos.md` and
  `docs/explanation/protected-routes-architecture.md` respectively, i.e., the
  originating docs already categorize the link targets correctly).

## Verification Method

After each PR merges to `main`:

**PR-C1:**

```bash
grep -n "backend/ikp-labs-api\|com/registrationform/api\|Running com.registrationform" docs/explanation/unit-test-java-guide.md
# must return zero matches
grep -n "\]\(\.\./\.\./playwright\.config\.ts\)\|\]\(\.\./\.\./tests/e2e/demo-" docs/explanation/video-screenshot-guide.md
# must return zero matches (old un-prefixed link targets gone)
grep -c "apps/kameravue-fe-e2e" docs/explanation/video-screenshot-guide.md
# must show 3 (the 3 fixed links)
grep -n "e2e-testing-guide.md\|mcp-playwright-setup.md" docs/explanation/video-screenshot-guide.md
# must still show exactly 2 matches (lines 554-555, untouched)
grep -n "\]\(\.\./\.\./tests/e2e/auth-flow\.spec\.ts\)" docs/how-to/implement-protected-routes.md
# must return zero matches
grep -n "apps/kameravue-fe-e2e/tests/auth-flow.spec.ts" docs/how-to/implement-protected-routes.md
# must match once
```

**PR-C2a / PR-C2b / PR-C2c:**

```bash
test -f docs/how-to/upload-photos.md
test -f docs/how-to/like-favorite-photos.md
test -f docs/explanation/cors-configuration.md
# each must succeed once its own PR has merged
grep -n "upload-photos.md" docs/how-to/sort-gallery-photos.md
grep -n "like-favorite-photos.md" docs/how-to/sort-gallery-photos.md
grep -n "cors-configuration.md" docs/explanation/protected-routes-architecture.md
# all 3 must still match (confirms the source links needed no edit)
npx markdownlint-cli2 "docs/how-to/upload-photos.md" "docs/how-to/like-favorite-photos.md" "docs/explanation/cors-configuration.md"
# zero violations
```
