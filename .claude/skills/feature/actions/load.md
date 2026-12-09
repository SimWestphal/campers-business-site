# Load Action

1. Read `context/current-feature.md`. If an item is active (H1 has a name and Status is not `Completed`), stop: "Feature '<name>' is still active. Complete it or confirm that it should be replaced."
2. Parse $ARGUMENTS after `load`:
   - Single token without spaces: look for `context/features/<token>.md`, then `context/fixes/<token>.md`. Partial match on the number prefix is allowed (`07` → `07_dashboard-items.md`). Never load `00_TEMPLATE.md`. If several match, list them and ask.
   - Multiple words: treat as inline description. Derive Goals and draft Acceptance Criteria, mark them `(draft)`, and set Spec to `inline`.
   - Empty: error "load requires a spec name or a description".
3. Fill current-feature.md:
   - H1 `# Current Feature: <Name>`
   - Type: `fix` if the spec is in `context/fixes/`, otherwise from the spec (default `feature`)
   - Spec: relative path
   - Status: `Not Started`
   - Goals, Acceptance Criteria, Notes from the spec. Do NOT invent requirements.
   - Infrastructure & Costs: copy the spec's `## Infrastructure` and `## Costs` sections (short). Mark service capabilities not yet in `context/aws-services.md` with `👤 first time`.
   - Plan: leave the placeholder comment. Follow-ups: copy the spec's `## Follow-ups` if present, otherwise leave the placeholder
4. If the spec has no Acceptance Criteria or they are not verifiable, list that as a warning. Same if infra changes are mentioned but the IAM or Costs section is empty.
5. Find the GitHub issue for this item (read-only: `gh issue list -R SimWestphal/campers-business-site --state open --search "<NN> in:title"`) and add `GitHub issue: #<n>` to `## Notes`. If none or several match, ask. The board card stays in `Backlog`.
6. Show a short summary and suggest: `/feature plan`.
