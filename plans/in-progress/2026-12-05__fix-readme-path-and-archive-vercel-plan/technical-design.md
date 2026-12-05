# Technical Design: Fix Stale README Deploy Path and Archive the Vercel Frontend Deploy Plan

## Architecture Overview

This plan makes no code or infrastructure change. The diagram below exists
to document the **production topology this plan's Issue-2 verification
evidence is checked against** — every edge below was independently
re-confirmed with a live tool call at plan-creation time (see the
Verification Evidence Table further down for the exact command run against
each edge).

```mermaid
graph TD
    Dev["Developer following<br/>README.md Deployment Commands"]
    Vercel["Vercel Edge<br/>kameravue.vercel.app<br/>#40;apps/kameravue-fe#41;"]
    Droplet["DigitalOcean Droplet<br/>170.64.130.3<br/>PM2: kameravue-be #40;:8080#41;"]
    DropletFE["Droplet PM2: kameravue-fe<br/>leftover, pre-Vercel-migration<br/>not in current prod path"]
    DB[("PostgreSQL<br/>on the same Droplet")]

    Dev -->|"cd apps/kameravue-fe #40;fixed by Issue 1#41;"| Vercel
    Vercel -->|"fetch#40;#41; using baked<br/>NEXT_PUBLIC_API_URL"| Droplet
    Droplet -->|JDBC| DB
    Droplet -.->|"not used by production<br/>#91;out of scope, Issue 2 Non-Scope#93;"| DropletFE

    classDef active fill:#0173B2,color:#FFFFFF,stroke:#000000;
    classDef neutral fill:#CA9161,color:#000000,stroke:#000000;
    classDef unused fill:#808080,color:#FFFFFF,stroke:#000000;
    class Dev,Vercel,Droplet,DB active
    class DropletFE unused
```

**Text equivalent:**

| From        | To                                  | Edge meaning                              | Verified by                                                                                                             |
| ----------- | ----------------------------------- | ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Developer   | Vercel Edge                         | README's documented setup path            | `apps/kameravue-fe/package.json` exists with `setup:linux` script                                                       |
| Vercel Edge | Droplet (`:8080`)                   | Baked `NEXT_PUBLIC_API_URL` at build time | JS bundle on live site contains `http://170.64.130.3:8080`                                                              |
| Droplet     | PostgreSQL                          | JDBC, unchanged by this plan              | Not independently re-verified by this plan (unchanged infra)                                                            |
| Droplet     | leftover `kameravue-fe` PM2 process | Not in the current production path        | `pm2 list` over SSH shows both processes `online`, but only `kameravue-be` serves live traffic (frontend is Vercel now) |

_Figure 1: The developer-facing README path (Issue 1) and the production
topology Issue 2's archival claims are checked against — both independent
of each other, which is why they are two separate PR tracks._

## Implementation Approach

This is a documentation and plan-bookkeeping change, not a feature. There
is no new code, no new test, no new dependency. The "implementation" is:

1. One single-line text edit to `README.md` (Issue 1).
2. A set of checkbox edits plus inline verification notes to one existing
   file, `vercel-frontend-deploy/checklist.md` (Issue 2a) — no structural
   changes to that document's headings or task list, only `[ ]` → `[x]`
   plus short notes.
3. A `git mv` of a plan directory, plus edits to that moved plan's
   `README.md` and to the shared `plans/README.md` index (Issue 2b).

## Code Structure — Files Touched Per PR

**PR 1 (Issue 1):**

- `README.md` — line 197 only, inside `### Deployment Commands`.

**PR 2 (Issue 2a):**

- `plans/in-progress/2026-11-21__vercel-frontend-deploy/checklist.md` —
  checkbox + note edits only, scoped to the Phase 2 and Phase 3b sections
  (Phase 0, 1a, 1b are already `[x]`; Phase 3a's checkboxes also need
  checking — see Verification Evidence Table).

**PR 3 (Issue 2b):**

- `git mv plans/in-progress/2026-11-21__vercel-frontend-deploy/ plans/done/`
- `plans/done/2026-11-21__vercel-frontend-deploy/README.md` — status line
  and result summary.
- `plans/README.md` — "Done (Archived)" tree entry, `**Completed
Projects**` bullet + count, "In Progress" section `> Note:` line.

**Setup PR and Archival PR (this plan's own lifecycle):**

- `plans/in-progress/2026-12-05__fix-readme-path-and-archive-vercel-plan/*`
  (this plan's 4 documents, created then later moved to `plans/done/`).
- `plans/README.md` — a second, separate tree entry + count increment, for
  this plan's own archival (on top of PR 3's edit for the other plan).

## Technology Choices

None — no new library, framework, or pattern is introduced. All edits use
the existing Markdown conventions already present in each touched file
(GitHub-flavored Markdown checkboxes, the existing `plans/README.md` tree
block format).

## Database Changes

None.

## API Design

None.

## Integration Points

None — Issue 1 and Issue 2 do not share a file, a branch, or a dependency.
They are integrated only by both being closed out under this one plan's
umbrella, per the grill-me-resolved decision to track them together while
implementing them as fully independent PR tracks.

## Verification Evidence Table

Full evidence gathered at plan-creation time (2026-12-05), each
independently re-confirmed with a live tool call rather than taken from
the original task brief on faith:

| Claim                                           | Verification command                                                                                                                  | Result                                                                                                                                                                                                                                                                                                                                         |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `README.md` stale path location                 | `grep -n "cd frontend\|Deployment Commands" README.md`                                                                                | Line 192 (`### Deployment Commands`), line 197 (`cd frontend`)                                                                                                                                                                                                                                                                                 |
| `setup:linux` script exists at new path         | `grep -n "setup:linux" apps/kameravue-fe/package.json`                                                                                | Present at line 20                                                                                                                                                                                                                                                                                                                             |
| PM2 example commands not stale                  | Read of `README.md` lines 205-208                                                                                                     | Use generic `[name]` placeholder, not a literal stale process name                                                                                                                                                                                                                                                                             |
| PRs #353-#359 merged                            | `gh pr list --state merged --json number,title,mergedAt`                                                                              | All 7 confirmed merged, exact titles/dates captured                                                                                                                                                                                                                                                                                            |
| PR #359 content                                 | `gh pr view 359 --json body,commits` + `gh pr diff 359`                                                                               | Adds `"https://kameravue.vercel.app"` to `CorsConfig.java`'s `setAllowedOrigins(...)`; commit `fix(be): allow cors from vercel production frontend origin` (branch `fix/cors-allow-vercel-origin` — differs from the checklist's originally-planned `feat/cors-add-vercel-origin` branch/type); body states "Backend test suite: 298/298 pass" |
| `kameravue.vercel.app` live                     | `curl -o /dev/null -w '%{http_code}' https://kameravue.vercel.app/`                                                                   | `200`                                                                                                                                                                                                                                                                                                                                          |
| Login page renders correctly                    | `curl https://kameravue.vercel.app/login`                                                                                             | `200`, `<title>Kameravue - Your Perfect Moments, Beautifully Shared</title>`                                                                                                                                                                                                                                                                   |
| `NEXT_PUBLIC_API_URL` baked value               | Fetched the login page's JS chunk list, then `curl` + `grep` each chunk for an IP:port pattern                                        | `app/login/page-*.js` contains `http://170.64.130.3:8080` — confirms the Droplet's bare IP, **port 8080** (not 8081, as the vercel-frontend-deploy plan's own `technical-design.md` had assumed)                                                                                                                                               |
| CORS live in production                         | `curl -X OPTIONS http://170.64.130.3:8080/api/auth -H "Origin: https://kameravue.vercel.app" -H "Access-Control-Request-Method: GET"` | `200`, `Access-Control-Allow-Origin: https://kameravue.vercel.app`                                                                                                                                                                                                                                                                             |
| PM2 process names in production                 | `ssh nendy@170.64.130.3 "pm2 list"`                                                                                                   | `kameravue-be` (online, 8D uptime), `kameravue-fe` (online, 9D uptime)                                                                                                                                                                                                                                                                         |
| Droplet backend reflects the merged CORS commit | `ssh nendy@170.64.130.3 "cd /home/nendy/app-new && git log -3 --oneline && git branch"`                                               | `HEAD` = `27e9903` = exactly PR #359's merge commit, on `main`                                                                                                                                                                                                                                                                                 |
| Droplet backend build artifact matches          | `ssh nendy@170.64.130.3 "pm2 describe kameravue-be"`                                                                                  | `exec cwd: /home/nendy/app-new/apps/kameravue-be/ikp-labs-api/target`, running `java -jar ikp-labs-api-1.0.0.jar --spring.profiles.active=prod`                                                                                                                                                                                                |
| Leftover frontend process on Droplet            | `ssh nendy@170.64.130.3 "pm2 describe kameravue-fe"`                                                                                  | `exec cwd: /home/nendy/app-new/apps/kameravue-fe`, `npm start` — a pre-Vercel-migration leftover, not in the current production path                                                                                                                                                                                                           |
| `plans/done/` real folder count                 | `ls -d plans/done/*/ \| wc -l`                                                                                                        | 59 (before this plan's own two archival actions)                                                                                                                                                                                                                                                                                               |
| `plans/README.md` current drift                 | Read of `plans/README.md` lines 140-335                                                                                               | "In Progress" tree already shows no projects (pre-existing drift — `vercel-frontend-deploy` was never added there either); `**Completed Projects**: 26`; bullet list is itself missing the already-archived `fix-stale-deployment-docs` entry (confirming the backfill gap predates this plan and is not something either Issue fixes)         |

## Why This Shapes the Checklist-Correction Edits (PR 2)

Because the evidence above is strong and direct (live HTTP, a live CORS
preflight, and an SSH session confirming the Droplet's exact deployed
commit), nearly every remaining `[ ]` in Phase 2 and Phase 3b of
`vercel-frontend-deploy/checklist.md` can be checked off with a concrete
verification note. The few items that describe a one-time interactive
Vercel-dashboard click (e.g., "click Deploy") are checked off on the
strength of their necessary outcome (a live, correctly-configured deploy
cannot exist without that click having happened) rather than a
screenshot — this plan does not have Vercel dashboard/API access, and says
so explicitly in the note rather than overclaiming direct verification.
See `checklist.md` for the exact per-item notes.
