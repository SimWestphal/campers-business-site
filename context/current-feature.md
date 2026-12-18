# Current Feature: 00 Account Setup

## Type

infra

## Spec

context/features/00_account-setup.md

## Status

In Progress

## Goals

- No long-lived access keys anywhere (local: IAM Identity Center, CI: OIDC)
- Cost surprises are caught early by a budget alarm
- Terraform can apply, CI can run `terraform plan` and apply to `dev` after my approval

## Acceptance Criteria

- [x] Root user has MFA, no root access keys exist (manual, console)
- [x] AWS Organizations created with all features; my existing account is the management account (manual, console)
- [x] OU `Workloads` created; member account `campers-site-dev` created in it; workloads (Terraform, app) run only there (manual, console)
- [x] IAM Identity Center enabled as **organization instance**, my user with a permission set for `campers-site-dev` (manual, console)
- [x] `aws configure sso` profile `campers-site-dev` exists, `aws sso login --profile campers-site-dev` and `aws sts get-caller-identity --profile campers-site-dev` work
- [ ] `infra/bootstrap/` (state bucket, budget, OIDC, CI roles; applied locally only) and `infra/envs/dev/` (workloads; applied by CI, still empty) are Terraform root modules; provider versions pinned, `.terraform.lock.hcl` committed
- [x] Organization-wide budget in the management account (manual, console): monthly limit 5 USD, e-mail at 80 % actual and 100 % forecasted
- [x] Budget alarms as IaC in `campers-site-dev` (`aws_budgets_budget`, USD, e-mail via a variable whose value lives only in git-ignored `terraform.tfvars`): monthly budget 5 USD with e-mail at 50 % actual and 80 % forecasted; daily budget with e-mail when daily spend exceeds 3 % of 5 USD (≈ 90 % of the month at that pace). Unique budget names
- [ ] S3 state bucket in `campers-site-dev`: versioning, encryption, public access blocked, TLS only, `prevent_destroy`; both root modules use the S3 backend with `use_lockfile = true` (bootstrap state migrated from local)
- [ ] OIDC provider `token.actions.githubusercontent.com` as IaC
- [ ] Role `github-ci-plan`: trust limited to `repo:<owner>/<repo>:pull_request`, may only read the `dev` state (no lock, `plan -lock=false`)
- [ ] Role `github-ci-deploy`: trust limited to `repo:<owner>/<repo>:environment:dev`, may read and write the `dev` state and its lock file; no access to the `bootstrap` state
- [ ] Repo is public, or I verified that my GitHub plan supports required reviewers for private repos
- [ ] GitHub: environment `dev` with required reviewer (me), repository variables `AWS_REGION`, `AWS_ROLE_ARN_PLAN`, `AWS_ROLE_ARN_DEPLOY`
- [ ] All resources tagged `project=campers-business-site`, `env=dev`
- [ ] `docs/architecture/iam.md` filled in, `context/aws-services.md` has rows for every capability written
- [ ] `terraform fmt -check`, `validate` and `plan` pass; the pull request of this feature shows a green `infra-diff` job (`terraform plan` in `infra/envs/dev/`)
- [ ] Test: a push to `main` makes `deploy-dev` WAIT for my approval (it must not run through)

## Infrastructure & Costs

| AWS resource | New / changed / removed | Purpose | Who |
|---|---|---|---|
| AWS Organizations, OU `Workloads`, member account `campers-site-dev` | new (manual, console) | account structure, consolidated billing | me (console) |
| IAM Identity Center (organization instance), user + permission set | new (manual, console) | local access via `aws sso login` | me (console) |
| Organization-wide budget (management account) | new (manual, console) | safety net for all accounts | me (console) |
| S3 bucket for Terraform state | new (IaC, `infra/bootstrap/`) | remote state + S3-native locking | 👤 first time: `Terraform: setup + S3 state backend` |
| AWS Budget + e-mail notification in `campers-site-dev` | new (IaC, `infra/bootstrap/`) | cost alarm | 👤 first time: `Budgets: budget + notification` |
| IAM OIDC provider (GitHub) | new (IaC, `infra/bootstrap/`) | CI authentication without keys | 👤 first time: `IAM: OIDC provider + CI roles` |
| IAM roles `github-ci-plan`, `github-ci-deploy` | new (IaC, `infra/bootstrap/`) | CI plan and apply | 👤 first time: `IAM: OIDC provider + CI roles` |

Costs: expected 0 USD (Organizations, Identity Center, IAM, OIDC free; budgets without actions free; state bucket a few KB, cents at most). Risk: none always-on.

## Plan

**Branch**: `infra/account-setup` (merged via pull request)

### Phase 1: Console (you, management account) – no code

1. **Root user**: enable MFA, check that no root access keys exist (IAM → Security credentials). IAM user `Simone` (management account, `AdministratorAccess`): keep it as break-glass admin with password + MFA, delete its access keys. After phase 1 the root user is only used for root-only tasks.
2. **Organization**: create AWS Organizations with all features. Your account becomes the management account.
3. **Org-wide budget** (Billing and Cost Management → Budgets, management account): cost budget 5 USD/month, e-mail at 80 % actual and 100 % forecasted. Day one, before anything else exists.
4. **OU and member account**: OU `Workloads`; create account `campers-site-dev` (own root e-mail, e.g. a `+campers-site-dev` alias) and move it into `Workloads`. Organizations creates the role `OrganizationAccountAccessRole` in it.
5. **IAM Identity Center** (organization instance, home region `eu-central-1`): Single-Region instance; create your user `simone.westphal` (with MFA) and the group `org-admins` (member: your user); permission set `AdministratorAccess` (session 4 h); assign the **group** with this permission set to `campers-site-dev` and `org-management` (so you stop using root and the IAM user).
6. **Local CLI**: `aws configure sso` with profile `campers-site-dev`; `aws sso login --profile campers-site-dev`; `aws sts get-caller-identity --profile campers-site-dev` shows the account ID of `campers-site-dev`.
7. **ADR 0005** "Multi-account setup with AWS Organizations and IAM Identity Center" (Claude drafts via `/adr`, you accept).
8. **Docs**: Claude writes the console steps into `docs/architecture/iam.md` (account diagram, permission sets, roles).

### Phase 2: Terraform (👤 you write the code, Claude explains and reviews)

Layout (two root modules, each with its own state in the same bucket):

```
infra/
  bootstrap/   # state bucket, budget, OIDC provider, CI roles. Applied ONLY locally by you (SSO).
               # state key: bootstrap/terraform.tfstate
  envs/dev/    # workloads (hosting from feature 03 on). Applied by CI. Empty in 00.
               # state key: dev/terraform.tfstate
```

Why two: CI must never be able to change its own roles or the state bucket (privilege escalation). CI only gets the `dev` state.

9. 👤 `Terraform: setup + S3 state backend` (part 1): install Terraform locally (>= 1.10); `infra/bootstrap/` with `terraform` block (`required_version`, AWS provider pinned with `~>`), provider `region = "eu-central-1"`, `default_tags` `project=campers-business-site`, `env=dev`. No profile in the code: locally `AWS_PROFILE=campers-site-dev`. Commit `.terraform.lock.hcl`.
10. 👤 State bucket in `infra/bootstrap/`: versioning, default encryption (SSE-S3), public access block (all 4), object ownership `BucketOwnerEnforced`, bucket policy that denies non-TLS access, `lifecycle { prevent_destroy = true }`. Name without account ID (public repo), e.g. `campers-business-site-tfstate-dev`. `terraform plan`, then `terraform apply` **only after your explicit OK** (still local state).
11. 👤 (part 2) Add `backend "s3"` (key `bootstrap/terraform.tfstate`, `use_lockfile = true`, `encrypt = true`) and run `terraform init -migrate-state` **after your OK**. Afterwards no local `terraform.tfstate` remains in use (git-ignored anyway).
12. 👤 `Budgets: budget + notification`: two `aws_budgets_budget` in `infra/bootstrap/budget.tf`: monthly (5 USD, 50 % actual, 80 % forecasted) and daily (3 % of 5 USD actual, catches a spending pace of ≈ 90 % per month early). E-mail via `variables.tf` (`sensitive`, validated) + git-ignored `terraform.tfvars`, never in code. Changed by me 2026-12-18: daily budget added for outliers, earlier thresholds.
13. 👤 `IAM: OIDC provider + CI roles`: `aws_iam_openid_connect_provider` (`https://token.actions.githubusercontent.com`, client ID `sts.amazonaws.com`, no thumbprint needed); roles `github-ci-plan` and `github-ci-deploy` with trust and permissions from the IAM table; role ARNs as `output`s.
14. 👤 `infra/envs/dev/`: `terraform` block, provider, `backend "s3"` with key `dev/terraform.tfstate`. No resources yet.
15. `terraform plan` for both, Claude reviews; `terraform apply` in `infra/bootstrap/` **only after your explicit OK**; `terraform init` in `infra/envs/dev/` creates nothing in AWS.
16. **GitHub** (you type the commands): ruleset on `main` (require pull request, required status checks `check` and `infra-diff`, block force pushes and deletion, no bypass); environment `dev` with you as required reviewer; repository variables `AWS_REGION`, `AWS_ROLE_ARN_PLAN`, `AWS_ROLE_ARN_DEPLOY` (from `terraform output`).
17. **CI** (Claude): `infra-diff` → `terraform fmt -check`, `init`, `validate`, `plan -lock=false` in `infra/envs/dev/`. `deploy-dev` → `init`, `plan -out=tfplan`, `terraform show -no-color tfplan` into the job summary (`$GITHUB_STEP_SUMMARY`) so the applied plan is traceable, then `apply tfplan` (a saved plan applies without prompt, no `-auto-approve`). Terraform via `hashicorp/setup-terraform` (version checked before use). Keep the `vars` guards (public repo, fork PRs have no variables and no OIDC token).
18. `context/aws-services.md`: one row per capability (you give the learnings, Claude writes them in).
19. Pull request → `infra-diff` green, Claude summarizes the plan, you merge.
20. Test after merge: the push to `main` starts `deploy-dev`, which must WAIT for your approval.

### Who writes the IaC

| Capability | Who |
|---|---|
| `Terraform: setup + S3 state backend` | 👤 you (first time) |
| `Budgets: budget + notification` | 👤 you (first time) |
| `IAM: OIDC provider + CI roles` | 👤 you (first time) |

### IAM

| Principal | Actions | Resource | Trust |
|---|---|---|---|
| `github-ci-plan` | `s3:ListBucket` | state bucket | OIDC; `aud` = `sts.amazonaws.com`, `sub` = `repo:SimWestphal/campers-business-site:pull_request` (StringEquals) |
| | `s3:GetObject` | `<bucket>/dev/terraform.tfstate` | |
| `github-ci-deploy` | `s3:ListBucket` | state bucket | OIDC; `aud` = `sts.amazonaws.com`, `sub` = `repo:SimWestphal/campers-business-site:environment:dev` (StringEquals) |
| | `s3:GetObject`, `s3:PutObject` | `<bucket>/dev/terraform.tfstate` | |
| | `s3:GetObject`, `s3:PutObject`, `s3:DeleteObject` | `<bucket>/dev/terraform.tfstate.tflock` | |
| Identity Center group `org-admins` (member: `simone.westphal`) | `AdministratorAccess` via permission set | `campers-site-dev`, `org-management` | MFA, session 4 h |
| IAM user `Simone` (management account) | `AdministratorAccess` | management account | break-glass only: password + MFA, no access keys |

Justifications:
- No `"Resource": "*"`: both CI roles only reach the `dev` state. Later features add exactly the resource permissions they need (e.g. 03: S3 + CloudFront).
- The plan role runs `plan -lock=false`, so it needs no write access at all. A PR plan does not change anything, a lock is not needed.
- `AdministratorAccess` is for **you as the only human admin**, not for an application role (CLAUDE.md rule). `infra/bootstrap/` creates IAM roles, so it needs IAM write access.
- IAM **requires** the `sub` (or `job_workflow_ref`) claim in trust policies for GitHub OIDC; without it role creation fails with `MalformedPolicyDocument`.

### Costs

- Organizations, Identity Center, IAM, OIDC: free.
- Budgets: **budgets without actions are free with no limit**; only action-enabled budgets cost money (first two free). Both of our budgets have no actions → 0 USD.
- State bucket: a few KB plus old versions, cents at most.
- Always-on: none. ⚠️ none.

### Data changes

None (no DynamoDB, no access patterns). The state bucket is stateful: `prevent_destroy`, never delete without asking.

### Deployment

- `terraform plan` in `infra/bootstrap/` should show only creates: `aws_s3_bucket` + versioning, encryption, public access block, ownership controls, policy; `aws_budgets_budget`; `aws_iam_openid_connect_provider`; 2× `aws_iam_role` + their policies. Nothing replaced or destroyed.
- `infra/envs/dev/`: `No changes.`
- Order: phase 1 → bucket (local state) → migrate state → budget, OIDC, roles → apply → GitHub variables → PR.
- Rollback: `terraform destroy` in `infra/bootstrap/` (only after your OK); the bucket is protected by `prevent_destroy` and must be emptied and unprotected deliberately. Console resources stay.

### Docs

- ADR 0004 (Terraform) ✅ written 2026-12-14.
- ADR 0005 (account structure, Identity Center).
- `docs/architecture/iam.md` (accounts, permission sets, CI roles, OIDC flow, state access).
- `docs/architecture/c4-container.md`: label the AWS boundary with the account `campers-site-dev`.
- `context/aws-services.md` (3 rows).

### Tests

No unit tests (no application code). Manual and observable checks: `aws sts get-caller-identity`, `terraform validate`/`plan`, green `infra-diff` in the PR, `deploy-dev` waiting for approval.

### Risks and open questions

- **Login today**: answered 2026-12-14. IAM user `Simone` from a tutorial (`AdministratorAccess`). Decided 2026-12-14: the user stays as break-glass admin (password + MFA), it has no access keys. Daily work from step 5 on via Identity Center. No new IAM users or access keys.
- **E-mail for `campers-site-dev`**: every AWS account needs its own root e-mail. Decided 2026-12-14: a `+campers-site-dev` alias of your address.
- **Bucket name** must be globally unique; if `campers-business-site-tfstate-dev` is taken, add a short suffix.
- **State contains sensitive data** (e.g. ARNs, later possibly secrets): bucket private, encrypted, never in git (`*.tfstate` is ignored, Claude never reads it).
- Closing a member account later is possible but slow (post-closure period). Name it carefully now.

### Mapping

| Acceptance criterion | Step |
|---|---|
| Root MFA, no root keys | 1 ✅ |
| Organizations, management account | 2 ✅ |
| OU `Workloads`, `campers-site-dev` | 4 ✅ |
| Identity Center organization instance, permission set | 5 ✅ |
| SSO profile works | 6 ✅ |
| Terraform root modules, pinned providers | 9, 14 |
| Org-wide budget | 3 ✅ |
| Budget as IaC | 12 ✅ |
| State bucket + S3 backend | 10, 11, 14 |
| OIDC provider | 13 |
| `github-ci-plan` | 13 |
| `github-ci-deploy` | 13 |
| Repo public | already met (2026-12-08) |
| GitHub environment and variables | 16 |
| Tags | 9 (`default_tags`) |
| `iam.md`, `aws-services.md` | 8, 18 |
| fmt, validate, plan, green `infra-diff` | 15, 17, 19 |
| `deploy-dev` waits | 20 |

Sources: [Identity Center instances](https://docs.aws.amazon.com/singlesignon/latest/userguide/identity-center-instances.html) · [Terraform S3 backend](https://developer.hashicorp.com/terraform/language/backend/s3) · [aws_iam_openid_connect_provider](https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/iam_openid_connect_provider) · [aws_budgets_budget](https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/budgets_budget) · [Identity-provider controls (GitHub sub)](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_oidc_secure-by-default.html) · [Budgets pricing note](https://docs.aws.amazon.com/prescriptive-guidance/latest/aws-startup-security-baseline/acct-10.html)

## Notes

- GitHub issue: #1
- ADRs: docs/decisions/0004-use-terraform-for-iac.md (Accepted), docs/decisions/0005-multi-account-setup-with-organizations-and-identity-center.md (Accepted)
- Branch: `infra/account-setup`
- All IaC in this feature is a first time: I write it, Claude explains, links docs and reviews (hints first).
- 2026-12-14: switched from CDK to Terraform before any IaC was written (ADR 0004). Phase 1 unchanged, phase 2 replanned and approved by me 2026-12-14.
- Management account renamed to `org-management` (2026-12-14): neutral, because the organization will also hold other projects later. Member accounts are named per project (`campers-…`); one OU per project under `Workloads` if needed.
- Decisions already made (see spec "Decisions and research"): option A (Organization, management account without workloads), account name `campers-site-dev` in OU `Workloads`, budget option 3. ADR for the account structure in the plan.
- Console work (root MFA, Organizations, Identity Center, org budget) is documented in `docs/architecture/iam.md`.
- `terraform apply`, `init -migrate-state`, `destroy` and state commands require my explicit OK.
- Chicken and egg: `infra/bootstrap/` is applied locally with my SSO profile and stays local-only; CI only applies `infra/envs/dev/`.
- Pin the trust policy `sub` condition exactly; never `repo:<owner>/*`.
- CI: `terraform plan` / `apply` instead of `cdk diff` / `deploy`; keep the `vars` guards added in 01.
- Repo is public (verified 2026-12-08).
- **Every item is merged via a pull request** (decided 2026-12-14, clarified 2026-12-15: all items, not only infra). `main` gets a ruleset in step 16: changes only through PRs, required checks green, no force push, no deletion, no bypass. See `.claude/skills/feature/actions/complete.md`.
- Deploy approval gap: `deploy-dev` is approved before its fresh plan exists. Acceptable for the marketing site because `main` is protected (only PRs with a green plan) and the plan is printed in the deploy log before `apply`.

## Follow-ups

- **New feature "Alerting" (after 04 or together with 05 hardening, wished by me 2026-12-18)**: SNS topic(s) → Amazon Q Developer in chat applications (formerly AWS Chatbot) → Slack channel (e.g. `#cost-alerts-campers-dev`, `#ops-campers-dev`). Sources: the budget from 00 (switch from e-mail to SNS), CloudWatch alarms (CloudFront 5xx from 03), deploy result (04), GuardDuty findings (05). Needs an ADR (new services SNS + chat integration), topic policies with least privilege, cost check (expected 0 USD), a free Slack workspace. Add to the roadmap in project-overview.md.

- **Budget as a module for several environments (when prod comes)**: notifications from a `locals` list with a `dynamic "notification"` block, limit per environment as a variable. For now two static blocks (simpler to read).

- **Stricter deploy for the app with a database (later)**: two jobs, a plan job that shows the plan as job summary, then an apply job with approval that plans again and aborts if the plan differs.

- **Company ownership (when campers-business becomes a real company)**: root e-mails of all accounts to company distribution lists on a company domain (not personal addresses), account contact, billing and payment on the company, root MFA not bound to one person. The management account cannot be swapped later, only handed over.

- **Centralize root access for member accounts** (IAM, offered in the Organizations console): remove root credentials of `campers-site-dev` and run privileged root tasks from the management account. Check prerequisites and the effect on account recovery first.

- **Activate cost allocation tags** `project` and `env` in the management account (Billing → Cost allocation tags) once the first resources exist, so Cost Explorer can split costs by project and environment.

- Learn CloudFormation basics separately for the exams (template, stack, change set, drift), since Terraform does not teach them.
