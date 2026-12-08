---
name: adr
description: Create an Architecture Decision Record in docs/decisions
argument-hint: <short decision title>
---

# Create ADR

Title: $ARGUMENTS (if empty, ask for it)

1. Find the highest number in `docs/decisions/` (ignore `0000-template.md`). Next number, zero-padded to 4 digits.
2. File: `docs/decisions/NNNN-<kebab-title>.md`, based on `docs/decisions/0000-template.md`.
3. Fill Context, Decision, Alternatives Considered and Consequences from the current conversation and current-feature.md. Where information is missing, ask; do not invent reasons.
4. Status `Proposed` unless the user says it is accepted. Date today.
5. If it supersedes an existing ADR, set the old one to `Superseded by NNNN` and link both.
6. Add a reference line under `## Notes` in current-feature.md if an item is active.
