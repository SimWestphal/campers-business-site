# Complete Action

Invoking `/feature complete` is the user's approval to commit and merge locally. Pushing still needs a separate yes.

1. Gate: Status `In Review` and every acceptance criterion ticked. Otherwise: "Run /feature review first."
2. Run lint, typecheck, tests and build one final time. Abort on any failure.
3. If the project uses Prisma: run `prisma migrate status` and abort if migrations are not in sync.
4. Show `git status` and the commit message you intend to use (Conventional Commits, scope optional, no AI attribution). Stage only files that belong to this item. Never stage `.env*` or files with secrets.
5. Commit on the feature branch.
6. Switch to `main`, merge with `--no-ff` (message: `Merge <branch>`), delete the local branch.
7. Reset current-feature.md to the idle template (H1 `# Current Feature`, Status `Not Started`, all sections back to placeholder comments). Move any `## Follow-ups` entries to the summary below so they are not lost.
8. Append ONE line to `context/history.md`:
   `- YYYY-MM-DD · <type>/<name> · <what changed in one sentence> (<key files>)`
9. If an architectural decision was made during this item and no ADR exists yet, say so and suggest `/adr`. Same if a new AWS service was introduced.
10. Commit: `chore: close <name> in current-feature and history`.
11. Ask: "Push main to origin? (yes/no)". Only push after yes. If the branch was pushed before, also delete it on origin after yes.
12. If `infra/` changed: say whether a deployment is pending. If CI deploys on push to main, say so. Otherwise show the diff/plan summary and ask "Deploy to <env>? (yes/no)" as a separate question. Never deploy without that yes, never with auto-approve.
13. Final summary:
    - ✅ Committed: `<hash>` `<message>`
    - ✅ Merged to main
    - ✅ Deleted branch `<name>`
    - ✅ Working tree clean
    - ☁️ Deployed: yes/no (stack, environment)
    - 📝 Follow-ups: ... (if any)
