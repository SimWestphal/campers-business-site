---
name: feature
description: Run the feature lifecycle (load, plan, start, review, test, explain, complete) based on context/current-feature.md
argument-hint: load <spec-name|description> | plan | start | review | test | explain | complete
disable-model-invocation: true
---

# Feature Workflow

Manages one feature, fix or refactor from spec to merge. Exactly ONE item is active at a time.

## Working Files

- @context/current-feature.md : the active item (single source of truth during work)
- `context/history.md` : append-only log, one line per completed item
- `context/features/NN_<kebab-name>.md` and `context/fixes/NN_<kebab-name>.md` : specs

## Git and Board: the user types the commands

The user runs every git command that changes state (branch, add, commit, merge, mv, push, branch delete) and every `gh` command that changes GitHub (board, issues) herself. Claude only runs read-only checks (`git status`, `git log`, `git branch`, `gh issue list/view`, `gh project item-list`).

- Give the commands in ONE code block, in order, with real values filled in (branch, issue number, hash, message). No AI attribution in commit messages.
- Then wait for "done" and verify with read-only commands before continuing.
- Specs of completed items move to `context/features/done/` (fixes: `context/fixes/done/`) with `git mv`.

**Board** (GitHub Project 2 of `SimWestphal`, repo `SimWestphal/campers-business-site`). Move a card with:

```bash
ITEM=$(gh project item-list 2 --owner SimWestphal --format json --jq '.items[] | select(.content.number==<ISSUE>) | .id') && gh project item-edit --id "$ITEM" --project-id PVT_kwHOEbWnt84BvE6T --field-id PVTSSF_lAHOEbWnt84BvE6TzhtGf7M --single-select-option-id <OPTION>
```

| Status | Option id | Set by |
|---|---|---|
| Backlog | `783e2fb3` | new issues |
| Planned | `872e7760` | `plan` (after approval) |
| In Progress | `a48a4c02` | `start` |
| In Review | `9cf64612` | `review` |
| Done | `89bee7aa` | `complete` |

Items that are one phase of a larger issue (e.g. `02a` of issue #3): move the card only for the first phase (`In Progress`) and the last one (`Done`); for the phases in between, tick the phase checkbox in the issue body instead.

## current-feature.md Structure

| Section | Content |
|---|---|
| `# Current Feature: <Name>` | H1 with name when active, plain `# Current Feature` when idle |
| `## Type` | `feature` \| `fix` \| `refactor` \| `chore` \| `docs` \| `infra` |
| `## Spec` | Path to the spec file, or `inline` |
| `## Status` | `Not Started` → `Planned` → `In Progress` → `In Review` → `Completed` |
| `## Goals` | Bullets: what success looks like |
| `## Acceptance Criteria` | Checkboxes, each verifiable |
| `## Infrastructure & Costs` | AWS resources, IAM, cost estimate, who writes the IaC (from the spec) |
| `## Plan` | Numbered implementation plan (written by `plan`) |
| `## Notes` | Constraints, decisions, context |
| `## Follow-ups` | Out-of-scope ideas and findings discovered during work |

## Status Gates

| Action | Requires Status | Sets Status |
|---|---|---|
| `load` | `Not Started` with empty H1, or no active item | `Not Started` |
| `plan` | `Not Started` or `Planned` | `Planned` (after user approval) |
| `start` | `Planned` | `In Progress` |
| `review` | `In Progress` or `In Review` | `In Review` |
| `test` | `In Progress` or `In Review` | unchanged |
| `explain` | any active | unchanged |
| `complete` | `In Review` with all criteria ✅ | resets to idle |

If a gate is not met, stop and tell the user which action to run first. Never skip a gate.

## Task

Execute the requested action: $ARGUMENTS

Detailed instructions per action: [actions/](actions/)

If no action is given, show the table above and the current status from current-feature.md.
