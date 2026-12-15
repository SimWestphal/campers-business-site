# Start Action

1. Gate: Status must be `Planned` and `## Plan` must be filled. Otherwise: "Run /feature plan first."
2. Check git (read-only): working tree clean and on `main` (or the default branch). If not, stop and report what is uncommitted.
3. Give the user the commands to run (see SKILL.md "Git and Board"): `git switch -c <branch>` and the board command (card → `In Progress`). Wait for "done", then verify with `git branch --show-current`.
4. Set Status `In Progress`.
5. Show the plan steps as a todo list (`[ ]` open, `⏳` in progress, `✅` done).
6. Implement step by step:
   - Mark the step `⏳`, implement it, verify it (lint/typecheck for the touched files at minimum), mark it `✅`, show the updated list.
   - Steps marked `👤` (IaC for a service capability I have not written before): do NOT write or edit files in `infra/` for it. Explain what to build, which resources, properties and IAM permissions are needed, and link the docs. Then say "Your turn: write the code, tell me when done." and wait. Afterwards review my code (correctness, least privilege, cost, tags, naming), run `terraform fmt -check` and `terraform validate`, give feedback as hints, and add the capability (`Service: capability`) to `context/aws-services.md`.
   - Never deploy during start. `terraform apply` only after an explicit OK, and only after showing the plan.
   - Stay inside the plan. If a deviation is needed, stop, explain why, and update the plan only after approval.
   - Out-of-scope findings go to `## Follow-ups`, not into the code.
   - After 2-3 failed attempts on one problem, stop and explain.
7. When all steps are done, run the full verification: lint, typecheck, tests, build, and for infra changes `terraform fmt -check`, `terraform validate` + `terraform plan`. Fix all errors in code you wrote; for my IaC, point out the error and let me fix it.
8. For UI changes: open the page in the browser (Playwright MCP), check desktop and mobile width, and report what you saw.
9. Suggest: `/feature review`.
