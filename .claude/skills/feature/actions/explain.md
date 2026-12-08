# Explain Action

Read-only. Do not change files.

1. Read current-feature.md.
2. Run `git diff main --name-status` (include uncommitted changes).
3. Output:

## Files Changed

**path/to/file.ts** (new | modified | deleted)
1-2 sentences: what it does or what changed, and why. Name key functions, components or patterns.

## How It All Connects

Short description of the data and control flow (request → component → action → data layer → DB). A small Mermaid diagram if it helps.

## Infrastructure

For every AWS resource added or changed: what it does, how it is connected (event source, permissions, environment variables), which IAM permissions it has and why, what it costs. Name the Well-Architected pillar(s) it touches (security, reliability, performance, cost, operational excellence, sustainability).

## Exam Angle

2-4 bullets: what from this item is likely relevant for the AWS exam (concepts, limits, typical traps).

## Decisions

Non-obvious choices and their alternatives.
