# Current Feature: 01 CI check green (typecheck fix + Vitest)

## Type

chore

## Spec

context/features/01_setup-vitest.md

## Status

In Review

## Goals

- `npm test` runs the unit tests once and exits (no watch mode), locally and in CI
- A minimal setup that later features can add tests to
- The CI `check` job passes (it has failed since the first push on 2026-12-08)

## Acceptance Criteria

- [x] `typecheck` script is `next typegen && tsc --noEmit` (Next.js 16 generates route types like `LayoutProps` without a full build)
- [x] `tsconfig.json` excludes `context` (the theme package is a reference, not project code)
- [x] `npm run typecheck` passes after deleting `.next/` locally (simulates CI)
- [x] `vitest` is a devDependency in `package.json`
- [x] `package.json` has a script `"test": "vitest run --passWithNoTests"` (flag removed in 02a with the first real test)
- [x] `npm test` exits with code 0 locally, even before the first real feature tests exist
- [x] lint, typecheck, tests and build pass
- [x] `infra-diff` and `deploy-dev` in `.github/workflows/ci.yml` only run when the AWS role variables exist (`vars.AWS_ROLE_ARN_PLAN != ''` / `vars.AWS_ROLE_ARN_DEPLOY != ''`), so they are skipped (not red) until 00 is done
- [ ] After the push to `main`, the CI run is green: `check` passes, `infra-diff` and `deploy-dev` are skipped

## Infrastructure & Costs

No AWS resources, no `infra/` changes. Expected cost: 0 USD.

## Plan

**Branch**: `chore/ci-check-green`

**Steps**

1. `tsconfig.json`: add `"context"` to `exclude`.
2. `package.json`: `typecheck` → `next typegen && tsc --noEmit`.
3. Verify like CI: delete the generated `.next/` folder (build output, gitignored), run `npm run typecheck` → must pass.
4. Install Vitest: `npm install -D vitest@^5.1.2` and raise `@types/node` from `^20` to `^22` (Vitest 5 declares `@types/node ^22 || >=24` as peer; CI and Vitest run on Node 22, so the types should match). No `--force`, no `--legacy-peer-deps`.
5. `package.json`: `"test": "vitest run --passWithNoTests"`. No config file yet.
6. `.github/workflows/ci.yml`: guard the AWS jobs: `infra-diff` → `if: github.event_name == 'pull_request' && vars.AWS_ROLE_ARN_PLAN != ''`, `deploy-dev` → `if: github.event_name == 'push' && github.ref == 'refs/heads/main' && vars.AWS_ROLE_ARN_DEPLOY != ''`. Comment why (removed or kept in 00).
7. Full verification: lint, typecheck, test, build.
8. After merge and push (you type it): check the CI run with `gh run list` → `check` green, other jobs skipped.

**Files**

| Path | new/changed | Purpose |
|---|---|---|
| `tsconfig.json` | changed | exclude `context` |
| `package.json` | changed | scripts `typecheck`, `test`; devDeps `vitest`, `@types/node` |
| `package-lock.json` | changed | lockfile |
| `.github/workflows/ci.yml` | changed | guards for AWS jobs |

**Infrastructure / IAM / Data changes**: none.

**Costs**: 0 USD. GitHub Actions minutes for a public repo: free.

**Note from start**: npm is configured with `save-exact=true`, so `vitest` and `@types/node` are pinned (`5.1.2`, `22.20.7`), like the other pinned packages.

**Deployment**: none. `deploy-dev` stays skipped (guard).

**Docs**: none. ADR not needed (Vitest was approved in principle on 2026-12-08, it is a dev dependency only).

**Tests**: no unit tests yet, there is no logic to test (the app is still the Create Next App page). `--passWithNoTests` keeps `npm test` green. The first real test comes in 02a: the merge test from the theme's `docs/dependencies.md`; 02a then removes `--passWithNoTests` and adds a `vitest.config.ts` (path alias `@/`).

**Library facts (Context7, 2026-12-09)**
- Next.js 16: `next typegen` generates `PageProps`/`LayoutProps` and `next-env.d.ts` without a build; recommended as `next typegen && tsc --noEmit` for CI. `next-env.d.ts` is already in `.gitignore`.
- Vitest 5.1.2: needs Node `^22.12 || ^24 || >=26` (CI: 22, local: 26 ✓), brings Vite as its own dependency. `vitest run` runs once without watch. `passWithNoTests` default `false`.

**Risks & open questions**
- If `npm install` still reports a peer conflict, stop and show it (no force flags).
- `vars.*` in job-level `if` is supported by GitHub Actions; verify in the first run (step 8).
- Deviation from the spec: AC says `"test": "vitest run"`; the plan uses `vitest run --passWithNoTests` because no real test exists yet (spec preferred a real test, but a dummy test would test nothing). Spec AC updated after approval (2026-12-09).

**Mapping**

| Acceptance criterion | Step |
|---|---|
| `typecheck` with `next typegen` | 2 |
| `tsconfig` excludes `context` | 1 |
| typecheck passes without `.next/` | 3 |
| `vitest` devDependency | 4 |
| `test` script | 5 |
| `npm test` exit 0 | 5, 7 |
| lint, typecheck, tests, build | 7 |
| guards for `infra-diff`, `deploy-dev` | 6 |
| CI green after push | 8 |

## Notes

- GitHub issue: #2
- Branch: `chore/ci-check-green`
- Moved before 00 on 2026-12-09: 00 was only loaded (no plan approved); its research and decision A are saved in `context/features/00_account-setup.md`.
- Vitest fails when it finds no test files: decide in the plan between a small sanity test and `--passWithNoTests` (prefer a real test).
- New dependency `vitest`: approved in principle (2026-12-08); exact packages confirmed in the plan.
- Look up current Vitest docs (Context7) in the plan: is a `vitest.config.ts` needed, path alias from `tsconfig.json`.

## Follow-ups

- npm warns about a peer mismatch: `eslint-plugin-react@7.37.5` (pulled in by `eslint-config-next@16.5.1`) supports ESLint up to 9.7, the project uses ESLint 10. Pre-existing, not caused by this item; `npm run lint` passes. Check when `eslint-config-next` is updated.
