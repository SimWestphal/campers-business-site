# campers-business-site

> Marketing website for campers-business: presents the booking tool to campsite operators and collects waitlist sign-ups.

## Purpose of this Project

This is a learning and portfolio project for my **AWS Cloud Engineer exam**. Understanding matters more than speed.
Prefer explaining over doing whenever the Infrastructure Code Rule below applies.

## Source of Truth

Read these before any work. They are binding:

- @context/project-overview.md : product, users, data model, architecture, roadmap, status
- @context/coding-standards.md : code and IaC conventions
- @context/current-feature.md : the ONE task currently being worked on
- @context/aws-services.md : which AWS service capabilities I have already written IaC for myself (see rule below)
- `docs/decisions/` : Architecture Decision Records (ADRs). Read the relevant ones before touching architecture.
- `docs/architecture/` : C4 diagrams (Mermaid) and DynamoDB access patterns

If code and docs disagree, STOP and tell me. Never silently change the docs to match the code or vice versa.

## Infrastructure Code Rule (non-negotiable)

**I write infrastructure code myself, at least the first time per AWS service capability.**

Granularity is service + capability (e.g. `DynamoDB: table + GSI` and later separately `DynamoDB: Streams`), not just the service.

- Before touching anything in `infra/`, check `context/aws-services.md`.
- Feature `00_account-setup` (SSO, budget alarm, Terraform state bucket, OIDC roles) comes before everything else.
- Capability NOT listed as `written by me` (first time): you do **not** write or edit IaC for it. Instead:
  1. Explain what resources are needed, how they relate and which IAM permissions are required (least privilege).
  2. Point me to the relevant docs (construct/resource names, important properties, pitfalls, costs).
  3. Wait until I have written the code, then review it: correctness, security, least privilege, cost, naming, tags.
  4. Give hints and questions first, full solutions only if I explicitly ask for them.
- Capability listed as `written by me`: you may write IaC for it when the plan says so, but explain every resource you add.
- After I have written IaC for a new capability, add a row to `context/aws-services.md` (ask me for the date and feature if unclear).
- Application code (outside `infra/`) follows the normal workflow.

## Tech Stack (short)

Next.js 16 (React 19, TypeScript 5, Tailwind CSS 4) · Terraform (HCL, AWS provider) · S3 + CloudFront · Node.js 22 (CI)
IaC tool: Terraform >= 1.10, S3 backend with S3-native locking (see ADR 0004, supersedes ADR 0001). Frontend: Next.js static export on S3 + CloudFront (see ADR 0002).
AWS region: eu-central-1 · AWS CLI profile: campers-site-dev · Environments: dev (prod only if needed).

Libraries and services with changes vs. your training data: Terraform and the AWS provider, Next.js 16, React 19, Tailwind CSS 4, ESLint 10 (flat config).
For these, fetch current docs (AWS Documentation MCP, Context7 or official docs) BEFORE explaining or writing code. Never rely on memory.

## Folder Structure

```
infra/               # IaC only (Terraform). No application code.
src/ or app/         # application code (frontend, Lambda handlers)
docs/architecture/   # C4 diagrams (Mermaid), access patterns, portfolio material
docs/decisions/      # ADRs
context/             # specs, current feature, history
.github/workflows/   # CI (GitHub Actions, AWS access via OIDC)
```

## Commands

```bash
npm run dev              # local dev server
npm run lint             # eslint
npm run typecheck        # tsc --noEmit
npm test                 # unit tests (vitest, added in chore/setup-vitest)
npm run build            # production build, must pass before commit

# Infra (Terraform): run inside the Terraform folder in infra/
terraform fmt -check     # formatting, safe
terraform validate       # syntax and references, safe
terraform plan           # show changes against the state, safe (reads AWS)
terraform apply          # COSTS MONEY: only after my explicit OK
```

## Workflow: Load → Plan → Build → Review → Ship

Every feature, fix and refactor follows these steps via the `/feature` skill. Do not skip or merge steps.
Exactly ONE item is active at a time (`context/current-feature.md`).

| Step | Command | Status after |
|---|---|---|
| 1. Load spec from `context/features/` or `context/fixes/` | `/feature load <name>` | `Not Started` |
| 2. Plan (read code + docs, write plan incl. infra, IAM and cost, **wait for approval**) | `/feature plan` | `Planned` |
| 3. Branch + implement step by step, verify | `/feature start` | `In Progress` |
| 4. Review against acceptance criteria | `/feature review` | `In Review` |
| 5. Unit tests (optional per item) | `/feature test` | unchanged |
| 6. Explain the changes | `/feature explain` | unchanged |
| 7. Commit, merge, close, log to `context/history.md` | `/feature complete` | idle |

Rules for the workflow:

- Branch names: `feature/<kebab-name>`, `fix/<kebab-name>`, `refactor/<kebab-name>`, `chore/<kebab-name>`, `docs/<kebab-name>`, `infra/<kebab-name>`.
- Todo list during implementation: `[ ]` open, `⏳` in progress, `✅` done. Steps I must write myself are marked `👤`.
- Verification before review: lint, typecheck, tests, build, and for infra changes `terraform fmt -check`, `terraform validate` + `terraform plan`.
- Deploying and pushing to origin always need a separate yes.
- Architectural decisions are recorded as ADRs with `/adr <title>`. New AWS services always get an ADR.

## Guardrails (non-negotiable)

- **AWS deploy/destroy**: never run `terraform apply`, `terraform destroy`, `terraform import`, `terraform state` commands, `sam deploy` or any `aws` CLI command that creates, changes or deletes resources without my explicit OK in this conversation. Show the plan first. Never use `-auto-approve` or `--force`. (Exception: the CI deploy job applies without a prompt, gated by the GitHub environment `dev` with a required reviewer. This rule is about you, not the pipeline.)
- **AWS credentials**: never read, print or copy anything in `~/.aws/`, credentials files, `*.pem`, `*.tfstate` or `*.tfvars`. Never create long-lived IAM access keys. Local access via IAM Identity Center (`aws sso login`), CI via OIDC.
- **IAM**: least privilege. No `"Action": "*"` or `"Resource": "*"` without a written justification in the plan. No `AdministratorAccess` for application roles.
- **Data**: no deletion of stateful resources (DynamoDB tables, S3 buckets, Cognito user pools) without asking. Stateful resources use `lifecycle { prevent_destroy = true }` in prod (and for the Terraform state bucket everywhere).
- **Cost**: every feature states its expected cost. Warn me before anything that is not free-tier or always-on (NAT Gateway, RDS, ALB, provisioned capacity, OpenSearch). Every resource gets tags `project=campers-business-site`, `env=<env>`.
- **Git**: never commit, push, merge or delete branches without my explicit OK in this conversation. Never use `--force` or `--no-verify`.
- **Files**: never delete files without asking. Never edit files outside this repo.
- **Secrets**: never read, print or copy `.env*` contents. Never write keys, tokens or account secrets into any tracked file. Runtime secrets go to SSM Parameter Store or Secrets Manager. If you find a secret, tell me immediately.
- **Scope**: no features, refactors, services or dependencies beyond the spec. Put ideas under `## Follow-ups` in `current-feature.md`.
- **Architecture**: ask before structural changes (new folders, libraries, AWS services, patterns). Propose an ADR.
- **When stuck**: after 2-3 failed attempts, stop, explain what you tried and what you suspect. No random fixes.
- **Unclear requirements**: ask. Do not guess.

## Code Rules (summary, details in coding-standards.md)

- Follow existing patterns in the codebase; consistency beats personal preference.
- Naming and folder structure exactly as defined in coding-standards.md.
- No `any`, no commented-out code, no stray `console.log`, no unused imports.
- Validate all external input (Zod) in Lambda handlers and server code. Check auth/ownership on every endpoint.
- No hard-coded account IDs, ARNs or regions in application code; pass them via environment variables from IaC.

## Communication

- Concise and direct. Explain non-obvious decisions in one or two sentences.
- When explaining AWS topics, name the relevant Well-Architected pillar or exam domain where it helps.
- Final summary after shipping:
  - ✅ Committed: `<hash>` `<message>`
  - ✅ Merged to main
  - ✅ Deleted branch `<name>`
  - ✅ Working tree clean
  - ☁️ Deployed: yes/no (stack, environment)
- Commit messages: Conventional Commits (`feat:`, `fix:`, `refactor:`, `chore:`, `docs:`, `test:`, `ci:`; infra changes use scope `infra`, e.g. `feat(infra): add bookings table`). No AI attribution lines.

## Project-specific Rules

### AWS Documentation MCP

- Use it to look up service limits, pricing notes, construct/resource properties and IAM actions before explaining them.
