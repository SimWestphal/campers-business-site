# 00 Account Setup

<!-- Runs BEFORE every other feature. Load with: /feature load 00_account-setup
     Everything here is a first time: I write all IaC myself, Claude explains and reviews.
     2026-12-14: switched from CDK to Terraform (ADR 0004). -->

## Overview

Secure the AWS account and build the foundation for all later features: local access without long-lived keys, a budget alarm, a Terraform state backend and OIDC roles for GitHub Actions.

## Goals

- No long-lived access keys anywhere (local: IAM Identity Center, CI: OIDC)
- Cost surprises are caught early by a budget alarm
- Terraform can apply, CI can run `terraform plan` and apply to `dev` after my approval

## Acceptance Criteria

- [ ] Root user has MFA, no root access keys exist (manual, console)
- [ ] AWS Organizations created with all features; my existing account is the management account (manual, console)
- [ ] OU `Workloads` created; member account `campers-site-dev` created in it; workloads (Terraform, app) run only there (manual, console)
- [ ] IAM Identity Center enabled as **organization instance**, my user with a permission set for `campers-site-dev` (manual, console)
- [ ] `aws configure sso` profile `campers-site-dev` exists, `aws sso login --profile campers-site-dev` and `aws sts get-caller-identity --profile campers-site-dev` work
- [ ] `infra/bootstrap/` (state bucket, budget, OIDC, CI roles; applied locally only) and `infra/envs/dev/` (workloads; applied by CI, still empty) are Terraform root modules; provider versions pinned, `.terraform.lock.hcl` committed
- [ ] Organization-wide budget in the management account (manual, console): monthly limit 5 USD, e-mail at 80 % actual and 100 % forecasted
- [ ] Budget alarms as IaC in `campers-site-dev` (`aws_budgets_budget`, USD, e-mail via a variable whose value lives only in git-ignored `terraform.tfvars`): monthly budget 5 USD with e-mail at 50 % actual and 80 % forecasted; daily budget with e-mail when daily spend exceeds 3 % of 5 USD (≈ 90 % of the month at that pace). Unique budget names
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

## Out of Scope

- Application resources (DynamoDB, Lambda, API, Cognito, hosting)
- prod environment, further member accounts
- SCPs, GuardDuty, Security Hub (possible follow-ups)

## Infrastructure

| AWS resource                                   | New / changed / removed | Purpose                                                   |
| ---------------------------------------------- | ----------------------- | --------------------------------------------------------- |
| IAM Identity Center user + permission set      | new (manual)            | local access via `aws sso login`                          |
| AWS Budget + e-mail notification               | new (IaC)               | cost alarm                                                |
| S3 bucket for Terraform state                  | new (IaC)               | remote state + S3-native locking                          |
| IAM OIDC provider (GitHub)                     | new (IaC)               | CI authentication without keys                            |
| IAM roles `github-ci-plan`, `github-ci-deploy` | new (IaC)               | CI diff and deploy                                        |

**First time for a service capability?** Yes for all: `Terraform: setup + S3 state backend`, `Budgets: budget + notification`, `IAM: OIDC provider + CI roles`. I write the code myself.

**IAM permissions needed:**

| Principal          | Actions | Resource |
| ------------------ | ------- | -------- |
| `github-ci-plan`   | `s3:ListBucket`; `s3:GetObject` | state bucket; `dev/terraform.tfstate` |
| `github-ci-deploy` | `s3:ListBucket`; `s3:GetObject`, `s3:PutObject`; + `s3:DeleteObject` on the lock file | state bucket; `dev/terraform.tfstate`, `dev/terraform.tfstate.tflock` |

Later features add the resource permissions they need to both roles.

**Chicken and egg**: `infra/bootstrap/` is applied locally with my SSO profile (first with local state, then migrated into the bucket it created). It stays local-only, so CI can never change its own roles. CI only applies `infra/envs/dev/`.

## Decisions and research (2026-12-09, from the first /feature plan)

- **Account structure: option A** (decided by me 2026-12-09). Identity Center can only grant access to AWS accounts as an _organization instance_; a standalone account only gets an _account instance_ without AWS account access, so `aws sso login` would not work. Therefore: AWS Organizations, existing account = management account (no workloads), new member account `campers-site-dev` for the infrastructure and the app. Write an ADR for this in the plan. Source: https://docs.aws.amazon.com/singlesignon/latest/userguide/identity-center-instances.html
- **Account naming** (decided by me 2026-12-09): `<project>-<workload>-<env>`, e.g. `campers-site-dev` now, later `campers-site-prod`, `campers-app-dev`. Member accounts go into an OU `Workloads`. The CLI profile has the same name as the account.
- **Budget: option 3** (decided by me 2026-12-09). (1) An organization-wide budget in the management account, created manually in the console on day one as a safety net (covers all accounts via consolidated billing). (2) A second budget as IaC in `campers-site-dev` (covers only that account): this is the IaC exercise for `Budgets: budget + notification`. Check Budgets pricing (how many budgets are free) in the plan.
- **IaC tool: Terraform instead of CDK** (decided by me 2026-12-14, ADR 0004). Reasons: more common in job postings, works beyond AWS, more learning (state, real CI permissions).
- S3 backend: S3-native locking with `use_lockfile = true` (Terraform >= 1.10); DynamoDB locking is deprecated. Source: https://developer.hashicorp.com/terraform/language/backend/s3
- OIDC provider: `aws_iam_openid_connect_provider`, `thumbprint_list` is optional; for GitHub AWS uses its trusted root CAs anyway.
- `aws_budgets_budget` supports `tags` and provider `default_tags`.
- Alternative not chosen: `aws login` (AWS CLI ≥ 2.32) with an IAM user and console credentials.
- 01 (CI check green) is done before the first PR of this feature, so the `check` job passes.

## Follow-ups

- Learn CloudFormation basics separately for the exams (template, stack, change set, drift), since Terraform does not teach them.

## Costs

- Expected: 0 USD. Budgets: first 2 budgets free. IAM, Identity Center, OIDC: free. Terraform state bucket: a few KB, cents at most.
- Cost risks / limits: none always-on.

## Technical Notes

- Branch: `infra/account-setup`
- Root MFA and Identity Center are console work, not IaC. Document the steps in `docs/architecture/iam.md`.
- `terraform apply`, `destroy` and state commands require my explicit OK (see `.claude/settings.json`).
- Pin the trust policy `sub` condition exactly; never `repo:<owner>/*`.
- Required reviewers for environments: free GitHub plan only for public repos. Otherwise the deploy job runs without approval.

## References

- @context/project-overview.md
- docs/architecture/iam.md
- docs/decisions/0004-use-terraform-for-iac.md
- Docs: https://docs.aws.amazon.com/singlesignon/latest/userguide/getting-started.html
- Docs: https://developer.hashicorp.com/terraform/language/backend/s3
- Docs: https://docs.github.com/en/actions/security-for-github-actions/security-hardening-your-deployments/configuring-openid-connect-in-amazon-web-services
