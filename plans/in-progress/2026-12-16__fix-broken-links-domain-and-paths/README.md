# Fix Broken Links: Domain Migration and Relative-Path Bugs

**Status**: 🚧 IN PROGRESS
**Created**: 2026-12-16

## Summary

A fresh repo-wide link audit
(`generated-reports/link-audit-2026-12-12-1323.md`, 2026-12-12, run by
`docs-link-checker`) found 193 broken-link instances across the repo: 41
CRITICAL, 51 HIGH, 6 MEDIUM (all FALSE_POSITIVE), 95 LOW. This plan fixes
the two parts of that audit approved for immediate action:

- **Part A** — finishes a domain migration that an earlier plan
  (`plans/done/2026-12-05__fix-stale-deployment-docs/`) started but left
  incomplete. `kameravue.com` / `api.kameravue.com` are confirmed dead
  (DNS `NXDOMAIN`, flagged as phishing by the registrar). The live
  frontend is `https://kameravue.vercel.app`. The earlier plan fixed
  `README.md` and `docs/reference/api-endpoints.md` only; 4 files were
  missed: `ROADMAP.md`, `SECURITY.md`, `deployment/README.md`,
  `deployment/deployment-guide.md`.
- **Part B** — fixes a systemic "missing one `../` level" relative-path
  bug found across 9 files, plus a related "missing `tests/` prefix"
  bug across 31 links in 2 E2E-app README files — the single largest
  concentrated finding in the audit.

A third finding (~36 forward-reference links in `docs/**` to pages that
were never written) is explicitly **out of scope** for this plan —
deferred, see `generated-reports/link-audit-2026-12-12-1323.md` HIGH
finding "Forward-reference links to never-written pages." Any
LOW-severity or archived-content findings from the same audit are
likewise out of scope.

## Scope at a Glance

| Part | What                                                                          | Files | PR    |
| ---- | ----------------------------------------------------------------------------- | ----- | ----- |
| A    | Finish `kameravue.com` → `kameravue.vercel.app` migration                     | 4     | PR-A  |
| B1   | Fix the "missing one `../` level" relative-path bug + 2 trivial related fixes | 9     | PR-B1 |
| B2   | Add missing `tests/` prefix to E2E spec-file links + 6 related-doc links      | 2     | PR-B2 |

3 implementation PRs total, plus the standard Phase 0 (plan-setup) PR and
a final archival PR/step, per this repo's established plan-lifecycle
convention (see `plans/done/2026-12-09__backfill-plans-readme-done-index/`
for precedent).

## Documents

- [requirements.md](requirements.md) — Scope, non-scope, resolved
  decisions, user stories, success criteria
- [technical-design.md](technical-design.md) — Exact before/after text
  for every edit, directory-depth reasoning, architecture diagrams
- [checklist.md](checklist.md) — Phase-by-phase atomic task checklist

## Why Now

This is the second attempt at the domain migration (the first,
`fix-stale-deployment-docs`, intentionally scoped to just `README.md` +
`docs/reference/api-endpoints.md` to ship fast) and the first attempt at
the relative-path bug, which has apparently existed since the Nx
monorepo restructure moved `frontend/` → `apps/kameravue-fe/` and
`backend/` → `apps/kameravue-be/` (evidenced by the literal string
`frontend`/`backend` still appearing in several of the broken links).

## Related Documentation

- [Link Audit Report](../../../generated-reports/link-audit-2026-12-12-1323.md)
- [Prior Plan: Fix Stale Deployment Docs](../../done/2026-12-05__fix-stale-deployment-docs/README.md)
- [Prior Plan: Backfill Plans README Done Index](../../done/2026-12-09__backfill-plans-readme-done-index/README.md) —
  precedent for this plan's Phase 0 / PR-N / archival structure
- [Plans Index](../../README.md)
