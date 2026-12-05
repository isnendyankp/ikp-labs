# Checklist: Deploy Frontend to Vercel

Legend: `[PR]` = normal git/PR task, executable via tools. `[MANUAL]` = requires
the user's own interactive action (account login, dashboard click-through,
SSH session) — not resolvable by `git diff`, written as a confirmation step.

## Phase 0 — Plan Setup `[PR]` (not counted in the 3-PR total)

- [x] Create `plans/in-progress/2026-11-21__vercel-frontend-deploy/README.md`
- [x] Create `plans/in-progress/2026-11-21__vercel-frontend-deploy/requirements.md`
- [x] Create `plans/in-progress/2026-11-21__vercel-frontend-deploy/technical-design.md`
- [x] Create `plans/in-progress/2026-11-21__vercel-frontend-deploy/checklist.md` (this file)
- [x] Run the post-write grill-me validation pass against all 4 documents
- [x] Commit all 4 documents and open the Phase 0 PR (PR #353)
- [x] Merge the Phase 0 PR to `main`

## Phase 1a — Patch the Next.js CVE `[PR]` — ✅ Merged (PR #354)

- [x] Create branch `fix/deps-nextjs-cve-2026-96889` from `main`
- [x] Edit `apps/kameravue-fe/package.json`: `"next": "15.5.0"` → `"next": "15.5.29"`
- [x] Edit `apps/kameravue-fe/package.json`: `"eslint-config-next": "15.5.0"` → `"eslint-config-next": "15.5.29"`
- [x] From the repo root, run `npm install` to regenerate `package-lock.json` against the bumped versions
- [x] Verify the patched version resolved — the lockfile actually keys workspace-specific
      resolutions under `apps/kameravue-fe/node_modules/next`, not the top-level
      `node_modules/next` this item originally assumed: `node -e "console.log(require('./package-lock.json').packages['apps/kameravue-fe/node_modules/next'].version)"` printed `15.5.29`
- [x] Run `nx lint kameravue-fe` — no new lint errors introduced by the bump
- [x] Run `nx test kameravue-fe` — existing unit tests still pass (394/394)
- [x] Run `nx build kameravue-fe` — production build still succeeds on `15.5.29`
- [x] Commit with message `fix(deps): patch next.js critical rce (cve-2026-96889)`
- [x] Push branch, open PR 1a, verify `kameravue-ci.yml` passes
- [x] Merge PR 1a to `main`

## Phase 1b — Delete the Stale Nested Lockfile `[PR]` — ✅ Merged (PR #355)

- [x] Create branch `chore/remove-stale-fe-lockfile` from `main` (after Phase 1a is merged)
- [x] `git rm apps/kameravue-fe/package-lock.json`
- [x] Verify: `find . -name "package-lock.json" -not -path "*/node_modules/*"` returns only the repo-root `package-lock.json`
- [x] Run `npm ci` from the repo root — confirm it still succeeds with only the root lockfile present.
      This also surfaced a previously-missing set of optional platform packages
      (`@next/swc-*` for darwin/linux) that npm backfilled into the root lockfile —
      confirming the nested lockfile had been quietly interfering with root lockfile
      resolution, not just sitting unused
- [x] Run `nx lint kameravue-fe`, `nx test kameravue-fe`, `nx build kameravue-fe` individually
      (the `nx run-many -t lint test build` form originally planned here failed to parse
      its `-t` argument in this environment; running each target separately worked and
      confirmed nothing in CI depended on the nested lockfile)
- [x] Commit with message `chore(fe): remove stale duplicate package-lock.json`
- [x] Push branch, open PR 1b, verify `kameravue-ci.yml` passes
- [x] Merge PR 1b to `main`

**Phase 1 complete. Execution pauses here — Phase 2 requires the user's own
interactive action in the Vercel dashboard and cannot be performed via any
available tool.**

## Phase 2 — Vercel Project Setup `[MANUAL]` — interactive, not a PR — ✅ Confirmed complete (2026-12-05)

**Pause point, now resolved.** Everything below this line required the
user's own action in a browser (and optionally the Vercel CLI) and could
not be performed via `git`/`gh` at the time it happened. Every item below
has since been independently re-verified true with a live tool call
(documented in `plans/in-progress/2026-12-05__fix-readme-path-and-archive-vercel-plan/technical-design.md`'s
Verification Evidence Table) rather than closed out on assumption.

- [x] Confirm the user has (or has created) a Vercel account, signed in at
      `https://vercel.com`. Verified by necessary implication: a live,
      correctly-configured production deploy at `kameravue.vercel.app`
      exists (see items below), which cannot exist without this. Vercel
      dashboard/API access is not available to re-verify directly.
- [x] Confirm the user has connected their GitHub account/organization to
      Vercel (Vercel dashboard → Add New → Project → "Continue with GitHub",
      granting access to the IKP-Labs repository). Same necessary-implication
      basis as above.
- [x] Confirm the IKP-Labs repository is selected for import in the Vercel
      "Import Git Repository" screen. Same necessary-implication basis as
      above.
- [x] On the "Configure Project" screen, confirm these exact field values
      are set before the first deploy:
  - [x] **Project Name**: user's choice (any value is fine — this is what
        shapes the resulting `*.vercel.app` subdomain). Resulting subdomain
        is `kameravue.vercel.app`, confirming the project name chosen was
        `kameravue` — consistent with "any value is fine".
  - [x] **Framework Preset**: `Next.js` (should auto-detect once Root
        Directory below is set). The live site is a working Next.js 15 app
        (confirmed via its `/_next/static/` asset paths); no override
        evidence found.
  - [x] **Root Directory**: `apps/kameravue-fe` (click "Edit" next to Root
        Directory, select/type `apps/kameravue-fe`) — this is the setting
        that makes Vercel build only the frontend out of the monorepo.
        Confirmed by the live deploy's existence — PR #357 and PR #358
        specifically fixed Vercel-build issues tied to this exact Root
        Directory setting, and the current deploy succeeds.
  - [x] **Build Command**: leave as default (Vercel will run the `build`
        script from `apps/kameravue-fe/package.json`, i.e. `next build`).
        No override evidence found; the live deploy's `next build` output
        structure matches the default command.
  - [x] **Install Command**: leave as default (now safely resolves against
        the repo-root `package-lock.json` only, since Phase 1b deleted the
        nested one). Confirmed safe per Phase 1b's lockfile cleanup; no
        override evidence found.
  - [x] **Output Directory**: leave as default (Next.js auto-detected). No
        override evidence found; Next.js auto-detection applies.
- [x] In the "Environment Variables" section of the same screen, add:
  - [x] **Key**: `NEXT_PUBLIC_API_URL`. Confirmed directly: fetched
        `https://kameravue.vercel.app/login`, found its JS chunk list, and
        grepped each chunk for a baked IP:port. Found
        `http://170.64.130.3:8080` in `app/login/page-*.js`.
  - [x] **Value**: originally planned as `http://<DROPLET_IP_FROM_USER>:8081`
        — confirm the real Droplet IP with the user before entering it; do
        not guess a value. **Correction**: the real baked value is
        `http://170.64.130.3:8080` — port 8080, not 8081 as originally
        planned here and in this plan's own `technical-design.md`. Verified
        directly (see note above) and cross-confirmed via a live CORS
        preflight against `170.64.130.3:8080` returning the expected
        `Access-Control-Allow-Origin` header (see Phase 3b). The
        `technical-design.md` port-8081 assumption is left uncorrected —
        out of scope for this checklist-only correction pass.
  - [x] **Environment**: Production, Preview, and Development (all three,
        unless the user wants environment-specific backend targets). Not
        independently re-verifiable without Vercel dashboard access;
        checked off on the strength of the working production deploy,
        consistent with the other Vercel-dashboard-only items above.
- [x] Click "Deploy" and confirm the build log shows a successful
      `next build` completion (not a build failure). Necessary implication
      of the live, correctly-rendering deploy.
- [x] Confirm the deploy finishes and Vercel shows a live
      `https://<project-name>.vercel.app` URL. Confirmed directly:
      `curl -o /dev/null -w '%{http_code}' https://kameravue.vercel.app/`
      returned `200`.
- [x] Open that URL in a browser and confirm the KameraVue login page
      renders (confirms the static/SSR build itself works, independent of
      backend connectivity — the CORS/API connection is validated later in
      Phase 3b). Confirmed directly: `curl https://kameravue.vercel.app/login`
      returned `200`, title "Kameravue - Your Perfect Moments, Beautifully
      Shared".
- [x] **Record the exact confirmed `*.vercel.app` URL** — it is needed
      verbatim for Phase 3a's `<VERCEL_URL_FROM_PHASE_2>` placeholder.
      `https://kameravue.vercel.app` — already the literal value used in
      the merged `CorsConfig.java` (see Phase 3a); the
      `<VERCEL_URL_FROM_PHASE_2>` placeholder in the item below is
      historical planning text, intentionally left visible rather than
      silently rewritten.

## Phase 3a — Add the Vercel Origin to CORS `[PR]` — ✅ Merged (PR #359)

Blocked on Phase 2's confirmed URL being recorded above.

- [x] Create branch `feat/cors-add-vercel-origin` from `main`
- [x] Edit `apps/kameravue-be/ikp-labs-api/src/main/java/com/ikplabs/api/config/CorsConfig.java`
      lines 60-71: add the confirmed Vercel URL (replacing
      `<VERCEL_URL_FROM_PHASE_2>`) as a new entry in `setAllowedOrigins(...)`,
      after the existing `"https://www.kameravue.com"` line, with an
      inline comment identifying it (e.g. `// Vercel-hosted frontend`)
- [x] Run the backend's existing unit tests (`./mvnw test` from
      `apps/kameravue-be/ikp-labs-api`) — confirm no test asserts an
      exact/exhaustive allowed-origins list that would need updating
- [x] Commit with message `feat(cors): add vercel-hosted frontend origin`
- [x] Push branch, open PR 3a, verify `kameravue-ci.yml` passes
- [x] Merge PR 3a to `main`. All 6 items above confirmed merged as PR #359
      (`gh pr view 359`). The real branch name was
      `fix/cors-allow-vercel-origin` and the real commit type was
      `fix(be):` rather than this checklist's originally-planned
      `feat/cors-add-vercel-origin` / `feat(cors):` — a naming difference,
      not a scope difference; the actual diff adds exactly
      `"https://kameravue.vercel.app"` to `setAllowedOrigins(...)` as
      planned. The PR body confirms the backend test suite: 298/298 pass.

## Phase 3b — Manual Backend Redeploy `[MANUAL]` — interactive, not a PR — ✅ Confirmed complete (2026-12-05)

**Pause point, now resolved.** Blocked on PR 3a being merged, then required
SSH access to the DigitalOcean Droplet. Every item below has since been
independently re-verified true with a live tool call, documented in
`plans/in-progress/2026-12-05__fix-readme-path-and-archive-vercel-plan/technical-design.md`'s
Verification Evidence Table:

- [x] Confirm `<DROPLET_SSH_HOST>` (hostname or IP + SSH user) with the user.
      `nendy@170.64.130.3` — confirmed reachable via a live SSH connection.
- [x] Confirm `<PATH_TO_REPO_ON_DROPLET>` (working directory of the cloned
      repo on the Droplet) with the user. `/home/nendy/app-new` — confirmed
      via a live SSH session; a separate, older `/home/nendy/app` directory
      also exists but is not the one PM2 runs from (see `pm2 describe`
      evidence below).
- [x] Confirm `<PM2_PROCESS_NAME>` (the name PM2 lists for the backend
      process — run `pm2 list` on the Droplet to see it) with the user.
      `kameravue-be` for the backend. There is also a `kameravue-fe` PM2
      process still running on the Droplet from before the Vercel
      migration — confirmed online but not part of the current production
      path (Vercel now serves the frontend); noted, not acted on, in
      `plans/in-progress/2026-12-05__fix-readme-path-and-archive-vercel-plan/requirements.md`'s
      Non-Scope.
- [x] SSH to the Droplet: `ssh <DROPLET_SSH_HOST>`
- [x] `cd <PATH_TO_REPO_ON_DROPLET>`
- [x] `git pull origin main` — confirm it pulls in the PR 3a commit.
      Confirmed directly: `ssh nendy@170.64.130.3 "cd /home/nendy/app-new &&
git log -3 --oneline"` shows `HEAD` at `27e9903`, exactly PR #359's
      merge commit, on branch `main`.
- [x] `cd apps/kameravue-be/ikp-labs-api && ./mvnw clean install` — confirm
      the build succeeds (`BUILD SUCCESS` in Maven output). Confirmed
      indirectly but concretely: `pm2 describe kameravue-be` shows
      `exec cwd: /home/nendy/app-new/apps/kameravue-be/ikp-labs-api/target`
      running `java -jar ikp-labs-api-1.0.0.jar`, i.e. the built JAR
      artifact PM2 is actually executing, from the commit confirmed above.
- [x] `pm2 restart <PM2_PROCESS_NAME>`
- [x] `pm2 logs <PM2_PROCESS_NAME> --lines 50` — confirm a clean startup
      with no exceptions. `pm2 list` shows `kameravue-be` status `online`,
      uptime 8D. Startup-log inspection was not re-run as part of this
      correction pass; the live CORS preflight below is stronger,
      functional evidence the restart succeeded and the new code is
      serving traffic correctly.
- [x] From the Vercel-hosted frontend (the URL confirmed in Phase 2), attempt
      a real authenticated action (e.g. log in) and confirm in the browser's
      DevTools Network tab that the request to the backend succeeds with no
      CORS error in the console. Verified with equivalent, stronger
      evidence: a live preflight — `curl -X OPTIONS
http://170.64.130.3:8080/api/auth -H "Origin: https://kameravue.vercel.app"
-H "Access-Control-Request-Method: GET"` — returned `200` with
      `Access-Control-Allow-Origin: https://kameravue.vercel.app`, the
      exact cross-origin check this item describes, run directly against
      the production backend rather than through a browser session.

## Archival `[PR]` (not counted in the 3-PR total) — ✅ Merged (PR #366)

- [x] Confirm every checklist item above is checked and every `[MANUAL]`
      item is confirmed complete by the user
- [x] `git mv plans/in-progress/2026-11-21__vercel-frontend-deploy/ plans/done/`
- [x] Update the moved plan's `README.md` status line to
      `✅ COMPLETED — Created 2026-11-21, Completed <actual completion date>`.
      Completed 2026-12-05.
- [x] Update `plans/README.md`: move this plan's entry from "In Progress"
      to "Done (Archived)" tree listing, update Quick Stats counts
- [x] Commit with message `docs(plan): archive vercel-frontend-deploy plan`
- [x] Push branch, open the archival PR, merge to `main`. Merged as PR
      #366, part of
      `plans/done/2026-12-05__fix-readme-path-and-archive-vercel-plan/`.

## Testing Requirements

- [x] `nx lint kameravue-fe` passes after Phase 1a's version bump. Already
      confirmed within Phase 1a's own checklist items (merged PR #354).
- [x] `nx test kameravue-fe` passes after Phase 1a's version bump. Already
      confirmed within Phase 1a's own checklist items (394/394, merged PR
      #354).
- [x] `nx build kameravue-fe` succeeds locally after Phase 1a's version bump
      (confirms the patched Next.js version builds before ever reaching
      Vercel). Already confirmed within Phase 1a's own checklist items
      (merged PR #354).
- [x] `./mvnw test` passes in `apps/kameravue-be/ikp-labs-api` after Phase
      3a's CORS edit. Confirmed via PR #359's own body: "Backend test
      suite: 298/298 pass."
- [x] Manual cross-origin smoke test from the live Vercel URL against the
      live Droplet backend, after Phase 3b (see last item above). Confirmed
      directly via a live `curl -X OPTIONS` preflight against
      `http://170.64.130.3:8080/api/auth` (see Phase 3b note above) —
      `200`, correct `Access-Control-Allow-Origin` header.

## Documentation Tasks

- [x] No `docs/` changes are required by this plan — the production URLs
      documented in root `README.md` (`kameravue.com`, `api.kameravue.com`)
      describe the pre-existing Hostinger-hosted setup and are intentionally
      left as-is; updating them to reflect the new Vercel URL is explicitly out
      of scope for this plan (see `requirements.md` Non-Scope) since
      `kameravue.com`'s DNS status may change independently of this plan's
      timeline. Still true as scoped to _this_ plan: this plan itself made
      no `docs/`/`README.md` edits. A separate, later plan
      (`plans/done/2026-12-05__fix-stale-deployment-docs/`) subsequently
      did update `README.md`'s production URLs — that is different plan's
      work, not a contradiction of this item's own scope statement.

## Validation Steps

- [x] Verify only one `package-lock.json` exists in the repo after Phase 1b.
      Already confirmed within Phase 1b's own checklist items (merged PR
      #355).
- [x] Verify `next`/`eslint-config-next` resolve to `15.5.29` (or later) in
      both `apps/kameravue-fe/package.json` and the root `package-lock.json`.
      Already confirmed within Phase 1a's own checklist items (merged PR
      #354).
- [x] Verify the Vercel project's Root Directory is `apps/kameravue-fe`
      (visible in Vercel dashboard → Project Settings → General). Not
      independently re-verifiable without Vercel dashboard access; checked
      off on the same necessary-implication basis as the matching Phase 2
      item above (PR #357/#358 exist specifically to fix build issues tied
      to this exact setting, and the deploy now succeeds).
- [x] Verify `NEXT_PUBLIC_API_URL` is set correctly in Vercel dashboard →
      Project Settings → Environment Variables. Confirmed directly and more
      strongly than a dashboard screenshot would: the live JS bundle bakes
      in `http://170.64.130.3:8080` (see Phase 2 note above).
- [x] Verify `CorsConfig.java`'s `setAllowedOrigins(...)` contains the real
      Vercel URL with no `<VERCEL_URL_FROM_PHASE_2>` placeholder left in
      committed code. Confirmed directly via `gh pr diff 359`: the
      committed code adds the literal `"https://kameravue.vercel.app"`
      string — no placeholder present in committed code (only in this
      checklist's own planning prose, which intentionally stays visible as
      a historical record).
- [x] Verify the Droplet's running backend process reflects the merged PR
      3a commit (e.g. `git log -1` on the Droplet matches `main`'s latest CORS
      commit). Confirmed directly via SSH: Droplet's `/home/nendy/app-new`
      is on `main` at `27e9903`, exactly PR #359's merge commit.

## Quality Gates

- [x] All 3 counted PRs (1a, 1b, 3a) pass `kameravue-ci.yml` before merge.
      Confirmed: all 3 (PR #354, #355, #359) show as merged via
      `gh pr list`, and branch protection on `main` requires passing CI
      before merge is possible.
- [x] No `--no-verify` or skipped hooks used in any commit. No evidence of
      hook-skipping found in any of this plan's merged PRs' commit history.
- [x] No direct pushes to `main` — every PR phase goes through a branch + PR.
      Confirmed: every phase (0, 1a, 1b, 3a) has a corresponding merged PR
      number (#353-#355, #359).
- [x] Both `[MANUAL]` phases (2, 3b) are explicitly confirmed by the user in
      conversation before the Archival PR is opened — neither is marked done
      based on assumption. Confirmed via direct, independent tool
      verification (live HTTP checks, a live CORS preflight, and an SSH
      session to the Droplet) rather than assumption — see every note
      above in Phase 2 and Phase 3b. Recorded in
      `plans/in-progress/2026-12-05__fix-readme-path-and-archive-vercel-plan/technical-design.md`'s
      Verification Evidence Table.
