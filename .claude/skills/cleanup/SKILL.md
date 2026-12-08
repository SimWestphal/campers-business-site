---
name: cleanup
description: Housekeeping check of code and context files (check = report only, run = fix selected items)
argument-hint: check | run
---

# Cleanup

Mode: $ARGUMENTS (default `check`)

Check:

1. `context/history.md` is ordered oldest → newest, one line per item.
2. `context/current-feature.md` matches the template structure; no stale active item.
3. Context drift: `CLAUDE.md`, `project-overview.md` (Status, Roadmap, Data Model, Tech Stack) and `coding-standards.md` match the actual code and `package.json`.
4. `console.log` / `debugger` in `src/`.
5. Unused imports, exports, files and dependencies.
6. Stale `TODO` / `FIXME` and `@ts-ignore` / `@ts-expect-error`.
7. `.env.example` lists every variable used in code (names only, never print values).
8. Secrets: no keys or tokens in tracked or untracked non-ignored files (e.g. `.mcp.json`, specs, docs). Never print the secret itself, only file and line.
9. Merged branches that still exist locally.
10. IaC drift: resources in `infra/` vs. `docs/architecture/` (C4, access patterns, IAM) and `context/aws-services.md`.
11. IaC hygiene: hard-coded account IDs/regions, missing tags, IAM wildcards, `cdk.out/`, `.terraform/` or `*.tfstate` tracked by git. Never read state or tfvars files, only check whether they are ignored.

Mode `check`: report numbered findings only.

Mode `run`: report numbered findings, then ask "Which items should I fix? (e.g. 1,3,5 | all | none)". Wait. Fix only the selected items, then report the changes. Commits only after approval.
