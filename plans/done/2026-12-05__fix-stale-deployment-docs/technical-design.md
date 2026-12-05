# Technical Design: Fix Stale Deployment Docs (Vercel Migration)

## Architecture Overview

This is a documentation-only change. No application code, CI config, or
infrastructure changes. The diagram below captures the **real, currently
live** deployment topology that the updated docs will describe — confirmed
independently at plan-creation time, re-verify before relying on it if time
has passed.

```mermaid
flowchart LR
    subgraph deadDomain["Dead — not referenced by updated docs"]
        domain["kameravue.com / api.kameravue.com\n(NXDOMAIN — no DNS records)"]
    end

    subgraph live["Live — what the updated docs will describe"]
        browser["Visitor's browser"]
        vercel["Frontend\nkameravue.vercel.app\n(Vercel, Next.js 15)"]
        droplet["Backend API\nDigitalOcean Droplet\n(Spring Boot, PM2, port 8080)\ndescribed generically in public docs,\nno IP published"]
    end

    browser -->|HTTPS GET /, /login| vercel
    vercel -->|"fetch() using NEXT_PUBLIC_API_URL"| droplet
    droplet -.->|"CORS preflight allows\nOrigin: kameravue.vercel.app"| vercel

    domain -.->|"no longer reachable from anywhere\n(excluded from updated docs)"| browser
```

## Implementation Approach

For each of the two affected files, apply a direct text replacement at the
exact confirmed location. No restructuring, no new sections, no added
headings — only the minimum text swap needed to make each line describe
the real, live state while following the resolved grill-me decisions
(clean swap, no history, no bare IP, drop dormant CORS doc entries).

## Code Structure — Files Modified

**`README.md`** (6 edits, all in the single implementation PR):

1. **Line 23** (Status → Live Demo)

   Before:

   ```markdown
   **Live Demo**: [kameravue.com](https://kameravue.com)
   ```

   After:

   ```markdown
   **Live Demo**: [kameravue.vercel.app](https://kameravue.vercel.app)
   ```

2. **Line 27** (Status → Environments → Production)

   Before:

   ```markdown
   - **Production**: [kameravue.com](https://kameravue.com) (Frontend) | [api.kameravue.com](https://api.kameravue.com) (Backend)
   ```

   After:

   ```markdown
   - **Production**: [kameravue.vercel.app](https://kameravue.vercel.app) (Frontend) | DigitalOcean Droplet via the frontend's `NEXT_PUBLIC_API_URL` (Backend)
   ```

3. **Line 123** (Tech Stack → Production Infrastructure)

   Before:

   ```markdown
   - **Hosting**: DigitalOcean Droplet (Ubuntu 24.04)
   - **Domain**: kameravue.com (Namecheap)
   - **Reverse Proxy**: Nginx with SSL (Let's Encrypt)
   - **Process Manager**: PM2
   - **Database**: PostgreSQL 16
   ```

   After (the `**Domain**` line is removed entirely; the four siblings are
   untouched and keep their original order):

   ```markdown
   - **Hosting**: DigitalOcean Droplet (Ubuntu 24.04)
   - **Reverse Proxy**: Nginx with SSL (Let's Encrypt)
   - **Process Manager**: PM2
   - **Database**: PostgreSQL 16
   ```

4. **Lines 181–182** (Production Deployment → Live URLs)

   Before:

   ```markdown
   - **Frontend**: [https://kameravue.com](https://kameravue.com)
   - **Backend API**: [https://api.kameravue.com](https://api.kameravue.com)
   ```

   After:

   ```markdown
   - **Frontend**: [https://kameravue.vercel.app](https://kameravue.vercel.app)
   - **Backend API**: DigitalOcean Droplet, reachable via the frontend's configured `NEXT_PUBLIC_API_URL`
   ```

5. **Line 582** (Copyright & License → Project Purpose)

   Before:

   ```markdown
   **Live at**: [kameravue.com](https://kameravue.com)
   ```

   After:

   ```markdown
   **Live at**: [kameravue.vercel.app](https://kameravue.vercel.app)
   ```

**`docs/reference/api-endpoints.md`** (1 edit):

6. **Lines 378–379** (CORS allowed origins → Production)

   Before:

   ```markdown
   **Production:**

   - `https://kameravue.com`
   - `https://www.kameravue.com`
   ```

   After:

   ```markdown
   **Production:**

   - `https://kameravue.vercel.app`
   ```

   The preceding `**Development:**` subsection (the six `localhost` port
   lines directly above this block) is unaffected and stays exactly as-is.

## Technology Choices

None — this is a Markdown text edit using the standard `Edit` tool. No new
dependency, library, or framework is introduced.

## Database Changes

None.

## API Design

None. This plan documents the existing, already-deployed CORS behavior in
`apps/kameravue-be/ikp-labs-api/src/main/java/com/ikplabs/api/config/CorsConfig.java`
(merged via PR #359); it does not modify that file. The doc edit in item 6
above intentionally narrows the _documented_ list to only the origin that
is actually reachable today, while the code itself keeps
`kameravue.com`/`www.kameravue.com` listed (commented "kept for when
restored") — a deliberate code vs. public-doc divergence, resolved in
`requirements.md`'s Decision 4.

## Integration Points

- **Markdown linting**: `.claude/hooks/format-lint-markdown.sh` runs
  automatically on every `Edit`/`Write` to a markdown file (PostToolUse
  hook per `CLAUDE.md`'s "Active Hooks" table) — no manual lint step
  needed, but the implementation phase should confirm no new lint warnings
  surface from the edits.
- **CI**: `kameravue-ci.yml` runs on the implementation PR same as any
  other PR; a markdown-only change is not expected to affect any
  lint/test/build target, but the PR must still show green CI before
  merge, consistent with this repo's branch-protection-via-PR convention.
- **No other file depends on the removed/changed lines.** Confirmed via
  `grep -rn "kameravue\.com\|api\.kameravue\.com"` across the repo
  (excluding `node_modules`/`.nx`): the only hits outside the two files
  this plan edits are `docs/linkedin/**` (dated archives, explicitly
  non-scope) and `plans/done/**` (historical plan records, explicitly
  non-scope).

## Verification Method

After the implementation PR merges to `main`:

```bash
# Must return zero matches in both files:
grep -n "kameravue\.com\|api\.kameravue\.com" README.md docs/reference/api-endpoints.md

# Must return zero matches (bare IP was never published):
grep -n "170.64.130.3" README.md docs/reference/api-endpoints.md

# Must show the Vercel URL in both expected locations:
grep -n "kameravue.vercel.app" README.md docs/reference/api-endpoints.md

# Must confirm the Vercel URL is actually live:
curl -s -o /dev/null -w "%{http_code}\n" https://kameravue.vercel.app/
```
