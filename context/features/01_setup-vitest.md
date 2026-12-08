# 01 Setup Vitest

<!-- Type: chore. Branch: chore/setup-vitest. Load with: /feature load 01_setup-vitest -->

## Overview

Add Vitest as the unit test runner and a `test` script, so the CI `check` job (`npm test`) passes.

## Goals

- `npm test` runs the unit tests once and exits (no watch mode), locally and in CI
- A minimal setup that later features can add tests to

## Acceptance Criteria

- [ ] `vitest` is a devDependency in `package.json`
- [ ] `package.json` has a script `"test": "vitest run"`
- [ ] `npm test` exits with code 0 locally, even before the first real feature tests exist (see Technical Notes)
- [ ] lint, typecheck, tests and build pass
- [ ] The CI `check` job passes on the first PR

## Out of Scope

- Component tests (React Testing Library, jsdom), coverage thresholds, E2E tests (Playwright)
- Tests for features that do not exist yet

## Costs

- Expected: 0 USD. No AWS resources.
- Cost risks / limits: none.

## Technical Notes

- Branch: `chore/setup-vitest`
- No `infra/` changes.
- Look up current Vitest docs (Context7) during `/feature plan`: whether a `vitest.config.ts` is needed for this Next.js 16 + TypeScript setup and how to handle path aliases from `tsconfig.json`.
- Vitest fails when it finds no test files. Decide in the plan: add one small sanity test, or use `--passWithNoTests`. Prefer a real test.
- New dependency: approved in principle (see conversation 2026-12-08), but the exact packages are confirmed in the plan.

## References

- package.json
- .github/workflows/ci.yml
