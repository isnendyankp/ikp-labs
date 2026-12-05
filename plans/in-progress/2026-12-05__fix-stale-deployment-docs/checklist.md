# Checklist: Fix Stale Deployment Docs (Vercel Migration)

## Phase 0 — Plan Setup `[PR]` (not counted in the 1-PR total)

- [x] Independently re-verify DNS status of `kameravue.com` and
      `api.kameravue.com` (both NXDOMAIN, confirmed)
- [x] Independently re-verify `https://kameravue.vercel.app/` and
      `/login` return HTTP 200 (confirmed)
- [x] Independently re-verify the Droplet backend is reachable at
      `http://170.64.130.3:8080` (confirmed, HTTP 401 on `/api/auth`)
- [x] Independently re-verify `CorsConfig.java` already lists
      `https://kameravue.vercel.app` as an allowed origin, via a live
      `OPTIONS` preflight (confirmed, `Access-Control-Allow-Origin:
    https://kameravue.vercel.app`)
- [x] Independently re-confirm all 6 `README.md` line numbers/locations and
      the 2 `docs/reference/api-endpoints.md` line numbers via `grep -n`
      (confirmed, all match)
- [x] Run the pre-write grill-me interview and resolve all 5 open decisions
      (outage-disclosure tone, backend-IP exposure, README line 123,
      CORS-doc-lines, PR count)
- [x] Create `plans/in-progress/2026-12-05__fix-stale-deployment-docs/README.md`
- [x] Create `plans/in-progress/2026-12-05__fix-stale-deployment-docs/requirements.md`
- [x] Create `plans/in-progress/2026-12-05__fix-stale-deployment-docs/technical-design.md`
- [x] Create `plans/in-progress/2026-12-05__fix-stale-deployment-docs/checklist.md` (this file)
- [ ] Run the post-write grill-me validation pass against all 4 documents
- [ ] Commit all 4 documents and open the Phase 0 PR
- [ ] Merge the Phase 0 PR to `main`

## Phase 1 — Fix the Stale Deployment Docs `[PR]`

- [ ] Create branch `docs/fix-stale-deployment-docs` from `main` (after
      Phase 0 is merged)
- [ ] Edit `README.md` line 23: `**Live Demo**: [kameravue.com](https://kameravue.com)`
      → `**Live Demo**: [kameravue.vercel.app](https://kameravue.vercel.app)`
- [ ] Edit `README.md` line 27: `- **Production**: [kameravue.com](https://kameravue.com)
    (Frontend) | [api.kameravue.com](https://api.kameravue.com) (Backend)`
      → `- **Production**: [kameravue.vercel.app](https://kameravue.vercel.app)
    (Frontend) | DigitalOcean Droplet via the frontend's `` `NEXT_PUBLIC_API_URL` ``
    (Backend)`
- [ ] Edit `README.md` line 123: remove
      `- **Domain**: kameravue.com (Namecheap)` entirely from the
      "Production Infrastructure" bullet list, leaving `Hosting`,
      `Reverse Proxy`, `Process Manager`, `Database` untouched and in their
      original order
- [ ] Edit `README.md` lines 181–182:
      `- **Frontend**: [https://kameravue.com](https://kameravue.com)` →
      `- **Frontend**: [https://kameravue.vercel.app](https://kameravue.vercel.app)`,
      and
      `- **Backend API**: [https://api.kameravue.com](https://api.kameravue.com)` →
      `- **Backend API**: DigitalOcean Droplet, reachable via the frontend's
    configured `` `NEXT_PUBLIC_API_URL` ``
- [ ] Edit `README.md` line 582: `**Live at**: [kameravue.com](https://kameravue.com)`
      → `**Live at**: [kameravue.vercel.app](https://kameravue.vercel.app)`
- [ ] Edit `docs/reference/api-endpoints.md` lines 378–379: replace the
      `**Production:**` subsection's two lines
      (`` - `https://kameravue.com` `` and `` - `https://www.kameravue.com` ``)
      with a single line, `` - `https://kameravue.vercel.app` ``
- [ ] Verify the `**Development:**` subsection directly above (the six
      `localhost` port lines) in `docs/reference/api-endpoints.md` is
      unchanged
- [ ] Verify no other text in either file still contains `kameravue.com` or
      `api.kameravue.com`: `grep -n "kameravue\.com\|api\.kameravue\.com"
    README.md docs/reference/api-endpoints.md` returns zero matches
- [ ] Verify neither file contains the backend's bare IP:
      `grep -n "170.64.130.3" README.md docs/reference/api-endpoints.md`
      returns zero matches
- [ ] Verify `docs/linkedin/**` and `plans/done/**` are untouched by `git
    status`/`git diff` (only `README.md` and
      `docs/reference/api-endpoints.md` appear in the diff)
- [ ] Commit with message
      `docs: update deployment urls to reflect vercel frontend migration`
- [ ] Push branch, open the Phase 1 PR, verify `kameravue-ci.yml` passes
- [ ] Merge the Phase 1 PR to `main`

## Archival `[PR]` (not counted in the 1-PR total)

- [ ] Confirm every checklist item above is checked
- [ ] `git mv plans/in-progress/2026-12-05__fix-stale-deployment-docs/ plans/done/`
- [ ] Update the moved plan's `README.md` status line to
      `✅ COMPLETED — Created 2026-12-05, Completed <actual completion date>`
- [ ] Update `plans/README.md`: move this plan's entry from "In Progress"
      to "Done (Archived)", update any Quick Stats counts
- [ ] Commit with message `docs(plan): archive fix-stale-deployment-docs plan`
- [ ] Push branch, open the archival PR, merge to `main`

## Testing Requirements

- [ ] `kameravue-ci.yml` passes on the Phase 1 PR (markdown-only change;
      no frontend/backend lint, test, or build target is expected to be
      affected by this diff, but CI must still be green before merge)
- [ ] Manual: `curl -s -o /dev/null -w "%{http_code}\n"
    https://kameravue.vercel.app/` returns `200` at the time of
      verification

## Documentation Tasks

- [ ] No `docs/` files other than `docs/reference/api-endpoints.md` are
      touched by this plan
- [ ] No new documentation files are created — this plan only edits
      existing content

## Validation Steps

- [ ] `grep -n "kameravue\.com\|api\.kameravue\.com" README.md
    docs/reference/api-endpoints.md` → zero matches
- [ ] `grep -n "170.64.130.3" README.md docs/reference/api-endpoints.md` →
      zero matches
- [ ] `grep -n "kameravue.vercel.app" README.md
    docs/reference/api-endpoints.md` → matches at all 6 README locations
      (5 Vercel-URL lines + 1 backend line with no URL) and the 1
      `api-endpoints.md` location
- [ ] `README.md`'s "Production Infrastructure" bullet list has exactly 4
      items (`Hosting`, `Reverse Proxy`, `Process Manager`, `Database`) —
      no `Domain` line
- [ ] `docs/reference/api-endpoints.md`'s CORS "Production" subsection has
      exactly 1 line

## Quality Gates

- [ ] The Phase 1 PR passes `kameravue-ci.yml` before merge
- [ ] No `--no-verify` or skipped hooks used in any commit
- [ ] No direct pushes to `main` — every PR phase goes through a branch + PR
- [ ] Public-facing diff (`README.md`, `docs/reference/api-endpoints.md`)
      contains zero mentions of "Hostinger," "phishing," "Namecheap," or
      the backend's bare IP address, per the resolved grill-me decisions
