# Complete Action

Invoking `/feature complete` is the user's approval to close the item. The user types all git and board commands herself (see SKILL.md "Git and Board"); pushing still needs a separate yes (step 6).

1. Gate: Status `In Review` and every acceptance criterion ticked. Otherwise: "Run /feature review first."
2. Run lint, typecheck, tests and build one final time. Abort on any failure.
3. If the project uses Prisma: run `prisma migrate status` and abort if migrations are not in sync.
4. Show `git status` and prepare the commit message (Conventional Commits, scope optional, no AI attribution). Only files that belong to this item; never `.env*` or files with secrets.
5. Prepare the close-out on the branch (`main` is protected: every change reaches `main` only through a pull request, decided 2026-12-15, so the close-out cannot be committed on `main` afterwards):
   - Reset current-feature.md to the idle template (H1 `# Current Feature`, Status `Not Started`, all sections back to placeholder comments). Move any `## Follow-ups` entries to the summary below so they are not lost.
   - Append ONE line to `context/history.md`:
     `- YYYY-MM-DD · <type>/<name> · <what changed in one sentence> (<key files>, spec: context/features/done/<file>.md)`
   - If an architectural decision was made during this item and no ADR exists yet, say so and suggest `/adr`. Same if a new AWS service was introduced.
6. Ask: "Push the branch and open the pull request? (yes/no)". After yes, **user commands, block 1** (feature commit, close commit, pull request):
   ```bash
   git add <files>
   git commit -m "<message>"
   mkdir -p context/features/done
   git mv context/features/<file>.md context/features/done/<file>.md
   git add context/current-feature.md context/history.md
   git commit -m "chore: close <name> in current-feature and history"
   git push -u origin <branch>
   gh pr create -R SimWestphal/campers-business-site --base main --head <branch> --title "<message>" --body "Closes #<n>. Spec: context/features/done/<file>.md"
   ```
   For a phase of a larger issue (see SKILL.md) use `--body "Part of #<n> (<phase>). Spec: ..."` instead of `Closes`, so the issue stays open. Fixes use `context/fixes/done/`.
   Wait for "done", verify with `git log --oneline -3` and `gh pr view <branch> -R SimWestphal/campers-business-site`.
7. Check the PR checks read-only (`gh pr checks <branch> -R SimWestphal/campers-business-site`). All required checks must be green. If `infra/` changed, summarize the `infra-diff` plan (add / change / replace / destroy, 🔴 for stateful replace/destroy) and ask the user to review it.
8. After her OK, **user commands, block 2** (merge, board):
   ```bash
   gh pr merge <branch> -R SimWestphal/campers-business-site --merge --delete-branch
   git switch main
   git pull
   git branch -d <branch>
   <board command: card → Done>
   ```
   `--merge` keeps a merge commit (same as `--no-ff`). The issue is closed by "Closes #<n>". For a phase of a larger issue: tick the phase in the issue body instead; close and move to Done only with the last phase.
   Verify with `git status -sb`, `git log --oneline -3` and the board.
9. If `infra/` changed: the merge starts `deploy-dev`, which waits for her approval in GitHub (environment `dev`). Say so, show the plan summary from the PR and remind her to check the plan in the deploy log before approving. Never deploy locally without an explicit yes, never with auto-approve.
10. If CI fails after the merge, say so immediately with the log excerpt.
11. Final summary:
    - ✅ Committed: `<hash>` `<message>`
    - ✅ Pull request #<pr> merged to main
    - ✅ Deleted branch `<name>`
    - ✅ Spec archived to `context/features/done/`
    - ✅ Board: Done, issue #<n> closed
    - ✅ Working tree clean
    - ☁️ Deployed: yes/no (stack, environment)
    - 📝 Follow-ups: ... (if any)
