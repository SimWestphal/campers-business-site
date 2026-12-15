# Plan Action

Goal: an approved, concrete plan BEFORE any code is written. Do not modify source files in this action.

1. Gate: Status must be `Not Started` or `Planned`.
2. Read:
   - current-feature.md and the referenced spec (including every `@` reference in it)
   - @context/project-overview.md and @context/coding-standards.md (relevant sections)
   - relevant ADRs in `docs/decisions/` and `docs/architecture/` (C4, access patterns, IAM)
   - `context/aws-services.md` (which service capabilities I have already written IaC for)
   - the existing code the feature touches (search for related components, routes, data access, types)
3. For every library or AWS service the plan touches: fetch current docs (AWS Documentation MCP, Context7 or official docs) and note the version-specific API, construct or resource you will use.
4. Write the plan into `## Plan` of current-feature.md:
   - **Branch**: `<type>/<kebab-name>`
   - **Steps**: numbered, each small enough to verify on its own
   - **Files**: table `path | new/changed/deleted | purpose`
   - **Infrastructure**: AWS resources new/changed/removed, IaC tool and stack/module
   - **Who writes the IaC**: per service capability (e.g. `DynamoDB: Streams`) `👤 me (first time)` or `🤖 Claude (already written by me before)`, based on `context/aws-services.md`. Steps marked 👤 contain an explanation and hints, not code.
   - **IAM**: table `principal | actions | resource`, least privilege. Justify every wildcard.
   - **Costs**: rough estimate, Free Tier yes/no, always-on resources flagged ⚠️
   - **Data changes**: DynamoDB access patterns added/changed (update `docs/architecture/access-patterns.md`), data migration yes/no
   - **Deployment**: what `terraform plan` should show, deployment order, rollback idea
   - **Docs**: which C4 diagrams or architecture docs must be updated
   - **Tests**: what will be tested and how (unit, browser check)
   - **Risks & open questions**
   - **Mapping**: which step satisfies which acceptance criterion
5. Check consistency: naming, folder structure and patterns match coding-standards.md and existing code. If the plan needs a new pattern, library or folder, flag it as an architectural decision and propose an ADR (`/adr`). A new AWS service always gets an ADR.
6. Show the plan to the user and ask: "Approve plan? (yes / change X)". Wait.
7. On approval: set Status `Planned` and give the user the board command (card → `Planned`, see SKILL.md). On change requests: update the plan and ask again.
