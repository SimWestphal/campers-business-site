# 01 CI check green (typecheck fix + Vitest)

<!-- Type: chore. Branch: chore/ci-check-green. Load with: /feature load 01_setup-vitest -->

## Overview

Make the CI `check` job pass: fix `typecheck` in CI and add Vitest with a `test` script. The job has failed since the first push (2026-12-08): `LayoutProps` is missing in CI because Next.js only generates it during `next dev`/`next build`, and `tsc` also checks the theme package in `context/design/`.

## Goals

- `npm test` runs the unit tests once and exits (no watch mode), locally and in CI
- A minimal setup that later features can add tests to

## Acceptance Criteria

- [ ] `typecheck` script is `next typegen && tsc --noEmit` (Next.js 16 generates route types like `LayoutProps` without a full build)
- [ ] `tsconfig.json` excludes `context` (the theme package is a reference, not project code)
- [ ] `npm run typecheck` passes after deleting `.next/` locally (simulates CI)
- [ ] `vitest` is a devDependency in `package.json`
- [ ] `package.json` has a script `"test": "vitest run --passWithNoTests"` (flag removed in 02a with the first real test)
- [ ] `npm test` exits with code 0 locally, even before the first real feature tests exist (see Technical Notes)
- [ ] lint, typecheck, tests and build pass
- [ ] `infra-diff` and `deploy-dev` in `.github/workflows/ci.yml` only run when the AWS role variables exist (`if: ... && vars.AWS_ROLE_ARN_PLAN != ''` / `vars.AWS_ROLE_ARN_DEPLOY != ''`), so they are skipped (not red) until 00 is done
- [ ] After the push to `main`, the CI run is green: `check` passes, `infra-diff` and `deploy-dev` are skipped

## Out of Scope

- Component tests (React Testing Library, jsdom), coverage thresholds, E2E tests (Playwright)
- Tests for features that do not exist yet

## Costs

- Expected: 0 USD. No AWS resources.
- Cost risks / limits: none.

## Technical Notes

- Branch: `chore/ci-check-green`
- No `infra/` changes.
- Why the CI guard: once `check` is green, a push to `main` would start `deploy-dev`. Without AWS roles (00) it fails, because `infra/` has no CDK app yet and the role variables are empty. The guard is removed or kept in 00, decided there.
- Look up current Vitest docs (Context7) during `/feature plan`: whether a `vitest.config.ts` is needed for this Next.js 16 + TypeScript setup and how to handle path aliases from `tsconfig.json`.
- Vitest fails when it finds no test files. Decide in the plan: add one small sanity test, or use `--passWithNoTests`. Prefer a real test.
- New dependency: approved in principle (see conversation 2026-12-08), but the exact packages are confirmed in the plan.

## References

- package.json
- .github/workflows/ci.yml
