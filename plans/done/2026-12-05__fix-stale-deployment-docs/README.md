# Fix Stale Deployment Docs (Vercel Migration)

## Status

✅ **COMPLETED** — Created 2026-12-05, Completed 2026-12-05

**Result**: Phase 0 (PR #360), Phase 1 (PR #361), and this archival PR all
merged to `main`. Post-merge verification on `main` confirmed: zero
remaining `kameravue\.com`/`api\.kameravue\.com` references in `README.md`
or `docs/reference/api-endpoints.md`; zero references to the backend's
bare IP in either file; `https://kameravue.vercel.app/` returns HTTP 200.

## Overview

This repository's public-facing docs (`README.md`, `docs/reference/api-endpoints.md`)
still assert a deployment topology that no longer exists. Over the two weeks before
this plan was created, the real deployment changed substantially, but nothing in
`docs/` or the root `README.md` was updated to match:

- **`kameravue.com` and `api.kameravue.com` are both dead.** Independently
  re-verified via `dig +short kameravue.com A`/`NS` and
  `dig +short api.kameravue.com A` at plan-creation time: **NXDOMAIN, zero
  records** — not a parked page, no DNS at all. Root cause (for the internal
  record only — see below): the user's Hostinger account (which hosted this
  domain's DNS) was flagged as phishing by Hostinger's abuse system; three
  appeals went unanswered with no restoration timeline. This is a
  human/account dispute entirely outside this repository and is explicitly
  **not** something this plan attempts to fix — its only job is to stop the
  docs from claiming a dead setup works.
- **The frontend (`apps/kameravue-fe`) now runs on Vercel.** Independently
  re-verified live: `https://kameravue.vercel.app/` and
  `https://kameravue.vercel.app/login` both return HTTP 200 with the correct
  page title. This went live via PR #357 (fixed a native-binary auto-install
  bug breaking the Vercel build), PR #358 (fixed a wrong
  `outputFileTracingRoot` path in `apps/kameravue-fe/next.config.ts` breaking
  Vercel's serverless packaging), and a Vercel-dashboard project import with
  Root Directory `apps/kameravue-fe` (tracked by the still-open
  `plans/in-progress/2026-11-21__vercel-frontend-deploy/` plan).
- **The backend (`apps/kameravue-be`) did not move.** It is still the same
  DigitalOcean Droplet it always was, just redeployed with current code
  (including a Next.js CVE fix and a CORS update). Independently
  re-verified live: `curl http://170.64.130.3:8080/api/auth` returns
  HTTP 401 (expected auth-required response — the service is up).
- **CORS was updated** (PR #359,
  `apps/kameravue-be/ikp-labs-api/src/main/java/com/ikplabs/api/config/CorsConfig.java`)
  to allow `https://kameravue.vercel.app`. Independently re-verified via a
  live `OPTIONS` preflight against `http://170.64.130.3:8080`, which returns
  `Access-Control-Allow-Origin: https://kameravue.vercel.app`. The code
  **deliberately still lists** `https://kameravue.com` and
  `https://www.kameravue.com` too, commented `// domain currently
unreachable, kept for when restored` — a judgment call this plan does not
  reverse in code, only in the public doc surface (see Decision 4 in
  `requirements.md`).
- **A cryptominer compromise on the Droplet was found and remediated** during
  this same period (a disguised `xmrig`/`moneyroocean` process plus a
  `@reboot` crontab persistence entry — killed, removed, cleaned). This is
  resolved, one-time incident response, not an ongoing concern, and is
  **not** documented as a live risk anywhere — it is recorded here, in this
  plan's internal history, as the reason the backend's current deploy is a
  from-scratch `git clone` rather than a `git pull` in a long-stale
  checkout.

## Scope at a Glance

**In scope**: Update exactly the stale-domain references independently
re-confirmed in `README.md` (6 lines/locations) and
`docs/reference/api-endpoints.md` (the CORS "Production" origins list) so
the public docs describe the real, live, currently-reachable deployment —
Vercel for the frontend, a generically-described DigitalOcean Droplet for
the backend — with **no mention anywhere in those two public files** of
`kameravue.com`, Hostinger, the phishing flag, or the cryptominer incident.
The full real context above **is** preserved, deliberately, in this plan's
own `README.md`/`requirements.md` as the internal record, the same way
every other plan this session (e.g. `vercel-frontend-deploy`) documents its
real "why."

**Out of scope**: the Hostinger dispute itself; any DNS/domain restoration
work; `docs/linkedin/**` (dated social-media archives — editing them would
falsify history); anything under `plans/done/**`; the pre-existing, already
partially-stale `## Production Deployment` section intro sentence and
`### Deployment Commands` subsection in `README.md` (lines ~175–210), which
predate this plan's scope and carry their own, different staleness (e.g. a
`cd frontend` command referencing a pre-Nx-migration directory layout) —
flagged here as a separate future cleanup, not touched in this plan to keep
its diff limited to the specifically re-confirmed Vercel-migration lines;
closing out the still-open `plans/in-progress/2026-11-21__vercel-frontend-deploy/`
plan (noted as a loose end, not actioned by this plan).

Full detail in [`requirements.md`](./requirements.md).

## Documents

- [`requirements.md`](./requirements.md) — Scope, non-scope, resolved
  grill-me decisions, user stories, success criteria
- [`technical-design.md`](./technical-design.md) — Current-state diagram,
  exact before/after text for every changed line, verification method
- [`checklist.md`](./checklist.md) — Atomic tasks, testing, validation

## Phase Plan

| Phase    | Type                        | Content                                                                                                    |
| -------- | --------------------------- | ---------------------------------------------------------------------------------------------------------- |
| 0        | PR (setup, **not counted**) | Create this plan's 4 documents                                                                             |
| 1        | **PR**                      | Update `README.md` (6 locations) and `docs/reference/api-endpoints.md` (1 location) in a single bundled PR |
| Archival | PR (**not counted**)        | Move this plan folder to `plans/done/`, update `plans/README.md`                                           |

**Counted PRs: 1.** This is a documentation-only change across 2 files
discovered together as one coherent fix, bundled per the session's
established precedent for genuinely low-risk, same-class doc fixes
(`fix-plans-readme-stale-index`, `fix-three-confirmed-bugs`).

**Execution note**: Per explicit user instruction, Phase 0, Phase 1, and the
Archival PR are executed straight through to merge in this same session,
without pausing for a "continue" signal between PRs.

## Knowledge Capture

This plan is the designated "pay off the deferred doc update" step that
`plans/in-progress/2026-11-21__vercel-frontend-deploy/`'s own checklist
explicitly called out as future work ("updating them to reflect the new
Vercel URL is explicitly out of scope for this plan"). It also establishes
a reusable pattern for this repo: when a real infrastructure change creates
a tension between "docs should be honest" and "docs are a public, recruiter
-facing artifact," the resolution is to put the _complete_ factual record in
the plan's own documents (which are permanent, version-controlled, and
land in `plans/done/` as an internal record) while keeping the
public-facing `README.md`/`docs/` surface minimal and forward-looking only.
