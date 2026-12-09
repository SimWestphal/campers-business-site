# Review Action

1. Gate: Status `In Progress` or `In Review`.
2. Read current-feature.md (Goals, Acceptance Criteria, Plan).
3. Review the full diff: `git diff main...HEAD` plus uncommitted changes.
4. Run lint, typecheck, tests and build if not done after the last change.
5. Report:
   - Per acceptance criterion: ✅ met (with evidence: file, test or observed behaviour) or ❌ not met
   - ⚠️ Quality issues: bugs, missing error handling, missing validation or auth checks, naming or structure deviations, `any`, leftover logs, dead code
   - 🚫 Scope creep: changes not covered by the plan
   - 🔐 Security: secrets, unvalidated input, missing ownership checks, hard-coded account IDs/ARNs
   - ☁️ Infrastructure: IAM least privilege (wildcards?), encryption at rest/in transit, public access (S3, API without auth), tags, removal policy of stateful resources, logging/alarms. Summarize the `cdk diff` (added / changed / replaced / destroyed). Flag every replace or destroy of a stateful resource 🔴.
   - 💰 Cost: does the result match the cost estimate in the spec? Anything always-on or outside the Free Tier?
   - 📐 Docs: C4 diagrams, access patterns, IAM doc and `context/aws-services.md` up to date?
6. Tick the met criteria in current-feature.md.
7. Verdict: **Ready to complete** (all ✅, no ⚠️ of relevance) or **Needs changes** (numbered list). Set Status `In Review` either way, and on the first review give the user the board command (card → `In Review`).
