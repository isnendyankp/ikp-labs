# Fix Frontend DRY Violations

**Status**: 🏗️ In Progress (plan written and ready; Phase 1 implementation is the next
step this session; Phases 2-5 deferred to future sessions)
**Created**: 2026-12-27
**Priority**: P1 (Phase 1), P2 (Phases 2-3), P3 (Phase 4), P4 (Phase 5)
**Type**: Refactoring

---

## Overview

A DRY (Don't Repeat Yourself) audit of the whole codebase (frontend + backend) found
several duplication issues. This plan tackles the **5 frontend-only findings**. The
single backend finding — photo-response-enrichment logic duplicated across 6 controller
methods in `GalleryController.java` / `PhotoFavoriteController.java` /
`PhotoLikeController.java` — is explicitly **out of scope** here and deferred to a
separate future plan.

This plan ships as **5 implementation PRs** (one per phase) plus the standard Phase 0
plan-setup PR. **Only Phase 1 is implemented in this session.** Phases 2-5 are written
into this plan in full — scope, technical design, and checklist tasks — so the plan is
complete and self-contained, but their checklist tasks remain unchecked `[ ]` and are
**not executed now**. They resume on a future session, after the user gives explicit
go-ahead, with a mandatory fresh re-verification of every file path, line number, and
assumption before any edit — nothing in Phases 2-5 below is independently re-verified in
this session (Phase 1 is; see technical-design.md's Verification Ledger).

## Why Frontend-Only, Why Now

**Why defer the backend finding entirely**: `kameravue-fe` auto-deploys via Vercel on
every merge to `main` — no manual step required. `kameravue-be` lives on a manually
managed DigitalOcean Droplet that requires an explicit SSH redeploy after every merge.
Mixing a backend change into this plan would force a manual-deploy decision this plan is
not trying to make right now, so the backend finding is left for a dedicated future plan
that can reason about deploy timing on its own.

**Why this phase order** (already agreed with the user; not re-litigated by this plan):

| Phase | PR  | Finding                                                                                                  | Why this position                                                                                                                                                                                                                                                                                       |
| ----- | --- | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1     | PR1 | Password rule SSOT + visibility-toggle dedup                                                             | **Highest priority.** Password-rule drift is a live UX/security-adjacent correctness risk — a password could be accepted by `LoginForm` and rejected by `RegistrationForm` (or vice versa) purely because the two forms encode the same rule with two different Zod idioms (`.refine()` vs `.regex()`). |
| 2     | PR2 | `photoLikeService.ts` + `photoFavoriteService.ts` → `apiRequest<T>`                                      | Not causing a bug today, but the largest sprawl (8 near-identical functions across 4 files once Phase 3 is included) and already shows multiple slightly-different error-handling idioms coexisting — the longer this is left, the more it drifts.                                                      |
| 3     | PR3 | `galleryService.ts` + `profileService.ts` → same `apiRequest<T>`                                         | Same sprawl pattern as Phase 2; sequenced after it because it depends on the `apiRequest<T>` generalization (including the `FormData` body case) that Phase 2 delivers.                                                                                                                                 |
| 4     | PR4 | Shared `useControlledDisclosure` hook (`FilterDropdown` + `SortByDropdown`)                              | Already has **observable drift** — `SortByDropdown` is missing the Escape-key-to-close handler that `FilterDropdown` has — concrete evidence the duplication-drift risk is real. UI-only, not a data-correctness issue, so it ranks below Phases 1-3.                                                   |
| 5     | PR5 | Shared `useCollectionPhotos` hook + possible `PhotoCollectionPage` (`liked-photos` + `favorited-photos`) | Purely structural cleanup. No observed bug. Lowest urgency — last in the queue.                                                                                                                                                                                                                         |

## Scope Summary

See `requirements.md` for the full scope/non-scope breakdown. In short: 5 frontend
findings, 5 phases, no backend/Java file touched anywhere in this plan. If a future
phase's investigation reveals an unexpected backend dependency, implementation must stop
and flag it rather than touch backend code.

## Documents

- [requirements.md](./requirements.md) — Scope, non-scope, resolved decisions, user
  stories per phase, success criteria
- [technical-design.md](./technical-design.md) — Architecture, file-level implementation
  plan per phase, Verification Ledger, CI/testing integration points
- [checklist.md](./checklist.md) — Phase 0 (plan setup) + 5 phases of atomic tasks;
  Phase 1 is fully checked off, Phases 2-5 are fully written but unchecked

## Dependencies

- No cross-plan dependencies. Phase 3 depends on Phase 2 shipping first (both within
  this same plan).
- Branch protection remains active on `main`; every PR in this plan goes through the
  standard branch → PR → CI → merge cycle, never a direct push.

## Success Criteria

- All 5 phases' checklist tasks are complete and checked off
- Each phase's PR passes `kameravue-ci.yml`'s `frontend-lint`, `frontend-tests`, and
  `frontend-build` jobs before merge
- No backend/Java file appears in any diff produced by this plan
- No manual deploy step is added anywhere in this plan — `kameravue-fe` continues to
  auto-deploy via Vercel on merge to `main`

## Knowledge Capture

Deferred until the plan is fully complete (Phases 2-5 implemented). Recorded at that
time in this section, per `plan-creating-project-plans`'s Knowledge Capture step — not
before.

## References

- [`AGENTS.md`](../../../AGENTS.md) — Git workflow, governance consultation order
- [`plans/done/2026-08-05__claude-governance-gap-round-5/`](../../done/2026-08-05__claude-governance-gap-round-5/) — precedent for a multi-phase, multi-session plan with a Phase 0 plan-setup PR and a "Standard PR Recipe" block
- `apps/kameravue-fe-e2e/tests/ux-validation.spec.ts` — the E2E test depending on Phase 1's `password-toggle-button` `data-testid`
