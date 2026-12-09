# Complete Action

Invoking `/feature complete` is the user's approval to close the item. The user types all git and board commands herself (see SKILL.md "Git and Board"); pushing still needs a separate yes.

1. Gate: Status `In Review` and every acceptance criterion ticked. Otherwise: "Run /feature review first."
2. Run lint, typecheck, tests and build one final time. Abort on any failure.
3. If the project uses Prisma: run `prisma migrate status` and abort if migrations are not in sync.
4. Show `git status` and prepare the commit message (Conventional Commits, scope optional, no AI attribution). Only files that belong to this item; never `.env*` or files with secrets.
5. **User commands, block 1** (feature commit and merge):
   ```bash
   git add <files>
   git commit -m "<message>"
   git switch main
   git merge --no-ff <branch> -m "Merge <branch>"
   git branch -d <branch>
   ```
   Wait for "done", verify with `git log --oneline -3` and `git branch`.
6. Reset current-feature.md to the idle template (H1 `# Current Feature`, Status `Not Started`, all sections back to placeholder comments). Move any `## Follow-ups` entries to the summary below so they are not lost.
7. Append ONE line to `context/history.md`:
   `- YYYY-MM-DD · <type>/<name> · <what changed in one sentence> (<key files>, spec: context/features/done/<file>.md)`
8. If an architectural decision was made during this item and no ADR exists yet, say so and suggest `/adr`. Same if a new AWS service was introduced.
9. **User commands, block 2** (archive spec, close commit, board, issue):
   ```bash
   mkdir -p context/features/done
   git mv context/features/<file>.md context/features/done/<file>.md
   git add context/current-feature.md context/history.md
   git commit -m "chore: close <name> in current-feature and history"
   <board command: card → Done>
   gh issue close <n> -R SimWestphal/campers-business-site --comment "Done in <feature-commit-hash>. Spec: context/features/done/<file>.md"
   ```
   For a phase of a larger issue (see SKILL.md): instead of closing, tick the phase in the issue body; close and move to Done only with the last phase. Fixes use `context/fixes/done/`.
10. Ask: "Push main to origin? (yes/no)". After yes, give `git push` (and `git push origin --delete <branch>` if the branch was pushed before). Verify with `git status -sb`.
11. If `infra/` changed: say whether a deployment is pending. If CI deploys on push to main, say so. Otherwise show the diff/plan summary and ask "Deploy to <env>? (yes/no)" as a separate question. Never deploy without that yes, never with auto-approve.
12. Final summary:
    - ✅ Committed: `<hash>` `<message>`
    - ✅ Merged to main
    - ✅ Deleted branch `<name>`
    - ✅ Spec archived to `context/features/done/`
    - ✅ Board: Done, issue #<n> closed
    - ✅ Working tree clean
    - ☁️ Deployed: yes/no (stack, environment)
    - 📝 Follow-ups: ... (if any)
