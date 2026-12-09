# 00 Account Setup

<!-- Runs BEFORE every other feature. Load with: /feature load 00_account-setup
     Everything here is a first time: I write all IaC myself, Claude explains and reviews. -->

## Overview

Secure the AWS account and build the foundation for all later features: local access without long-lived keys, a budget alarm, CDK bootstrap and OIDC roles for GitHub Actions.

## Goals

- No long-lived access keys anywhere (local: IAM Identity Center, CI: OIDC)
- Cost surprises are caught early by a budget alarm
- CDK can deploy, CI can run `cdk diff` and deploy to `dev` after my approval

## Acceptance Criteria

- [ ] Root user has MFA, no root access keys exist (manual, console)
- [ ] AWS Organizations created with all features; my existing account is the management account (manual, console)
- [ ] OU `Workloads` created; member account `campers-site-dev` created in it; workloads (CDK, app) run only there (manual, console)
- [ ] IAM Identity Center enabled as **organization instance**, my user with a permission set for `campers-site-dev` (manual, console)
- [ ] `aws configure sso` profile `campers-site-dev` exists, `aws sso login --profile campers-site-dev` and `aws sts get-caller-identity --profile campers-site-dev` work
- [ ] `infra/` contains a CDK app (TypeScript) with a `FoundationStack`
- [ ] Organization-wide budget in the management account (manual, console): monthly limit 5 USD, e-mail at 80 % actual and 100 % forecasted
- [ ] Budget alarm as IaC in `campers-site-dev` (`aws_budgets.CfnBudget`): monthly limit 5 USD, e-mail at 80 % actual and 100 % forecasted
- [ ] `cdk bootstrap aws://<account>/eu-central-1` done (run by me or after explicit OK)
- [ ] OIDC provider `token.actions.githubusercontent.com` as IaC
- [ ] Role `github-ci-plan`: trust limited to `repo:<owner>/<repo>:pull_request`, may assume the CDK lookup role
- [ ] Role `github-ci-deploy`: trust limited to `repo:<owner>/<repo>:environment:dev`, may assume the CDK bootstrap roles
- [ ] Repo is public, or I verified that my GitHub plan supports required reviewers for private repos
- [ ] GitHub: environment `dev` with required reviewer (me), repository variables `AWS_REGION`, `AWS_ROLE_ARN_PLAN`, `AWS_ROLE_ARN_DEPLOY`
- [ ] All resources tagged `project=campers-business-site`, `env=dev`
- [ ] `docs/architecture/iam.md` filled in, `context/aws-services.md` has rows for every capability written
- [ ] `cdk synth` and `cdk diff` pass; first PR shows a green `infra-diff` job (`cdk diff --no-change-set`)
- [ ] Test: a push to `main` makes `deploy-dev` WAIT for my approval (it must not run through)

## Out of Scope

- Application resources (DynamoDB, Lambda, API, Cognito, hosting)
- prod environment, further member accounts
- SCPs, GuardDuty, Security Hub (possible follow-ups)

## Infrastructure

| AWS resource | New / changed / removed | Purpose |
|---|---|---|
| IAM Identity Center user + permission set | new (manual) | local access via `aws sso login` |
| AWS Budget + e-mail notification | new (IaC) | cost alarm |
| CDK bootstrap stack `CDKToolkit` | new (`cdk bootstrap`) | S3 asset bucket, ECR repo, deploy/lookup/publishing roles |
| IAM OIDC provider (GitHub) | new (IaC) | CI authentication without keys |
| IAM roles `github-ci-plan`, `github-ci-deploy` | new (IaC) | CI diff and deploy |

**First time for a service capability?** Yes for all: `Budgets: budget + notification`, `CDK: bootstrap + app`, `IAM: OIDC provider + CI roles`. I write the code myself.

**IAM permissions needed:**

| Principal | Actions | Resource |
|---|---|---|
| `github-ci-plan` | `sts:AssumeRole` | `arn:aws:iam::<account>:role/cdk-hnb659fds-lookup-role-<account>-<region>` |
| `github-ci-deploy` | `sts:AssumeRole` | `arn:aws:iam::<account>:role/cdk-hnb659fds-*-<account>-<region>` |

**Chicken and egg**: the `FoundationStack` (budget, OIDC, CI roles) is deployed the first time locally with my SSO profile. After that, CI takes over.

## Decisions and research (2026-12-09, from the first /feature plan)

- **Account structure: option A** (decided by me 2026-12-09). Identity Center can only grant access to AWS accounts as an *organization instance*; a standalone account only gets an *account instance* without AWS account access, so `aws sso login` would not work. Therefore: AWS Organizations, existing account = management account (no workloads), new member account `campers-site-dev` for CDK and the app. Write an ADR for this in the plan. Source: https://docs.aws.amazon.com/singlesignon/latest/userguide/identity-center-instances.html
- **Account naming** (decided by me 2026-12-09): `<project>-<workload>-<env>`, e.g. `campers-site-dev` now, later `campers-site-prod`, `campers-app-dev`. Member accounts go into an OU `Workloads`. The CLI profile has the same name as the account.
- **Budget: option 3** (decided by me 2026-12-09). (1) An organization-wide budget in the management account, created manually in the console on day one as a safety net (covers all accounts via consolidated billing). (2) A second budget as CDK code in `campers-site-dev` (covers only that account): this is the IaC exercise for `Budgets: budget + notification`. Check Budgets pricing (how many budgets are free) in the plan.
- `cdk diff --no-change-set` is deprecated; use `cdk diff --method=template` (uses the lookup role). Update `.github/workflows/ci.yml` in this feature. Source: https://docs.aws.amazon.com/cdk/v2/guide/ref-cli-cmd-diff.html
- OIDC provider: CDK recommends `iam.OidcProviderNative` (native `AWS::IAM::OIDCProvider`) for new stacks instead of `OpenIdConnectProvider` (custom resource).
- `AWS::Budgets::Budget` supports `ResourceTags`; no region restriction found in the docs, verify with the first `cdk diff`.
- Alternative not chosen: `aws login` (AWS CLI ≥ 2.32) with an IAM user and console credentials.
- 01 (CI check green) is done before the first PR of this feature, so the `check` job passes.

## Follow-ups

- **Restrict the CloudFormation execution policy**: `cdk bootstrap` gives the CloudFormation execution role `AdministratorAccess` by default. Acceptable for a learning account; later re-bootstrap with `--cloudformation-execution-policies` (custom managed policy) or a permissions boundary. Good topic for the exam and interviews.

## Costs

- Expected: 0 USD. Budgets: first 2 budgets free. IAM, Identity Center, OIDC: free. CDK bootstrap: S3 bucket + ECR repo, cents at most.
- Cost risks / limits: none always-on. Check that the bootstrap ECR repo stays empty.

## Technical Notes

- Branch: `infra/account-setup`
- Root MFA and Identity Center are console work, not IaC. Document the steps in `docs/architecture/iam.md`.
- Budgets is a global service: check in the docs which region the CloudFormation resource must be deployed to and note it in the plan.
- `cdk bootstrap` and `cdk deploy` require my explicit OK (see `.claude/settings.json`).
- Pin the trust policy `sub` condition exactly; never `repo:<owner>/*`.
- CI runs `cdk diff --no-change-set`, so the plan role only needs the lookup role. With change sets it would need the deploy role. Verify the current default in the CDK docs during `/feature plan`.
- Required reviewers for environments: free GitHub plan only for public repos. Otherwise the deploy job runs without approval.

## References

- @context/project-overview.md
- docs/architecture/iam.md
- docs/decisions/0001-use-aws-cdk-typescript-for-iac.md
- Docs: https://docs.aws.amazon.com/singlesignon/latest/userguide/getting-started.html
- Docs: https://docs.aws.amazon.com/cdk/v2/guide/bootstrapping.html
- Docs: https://docs.github.com/en/actions/security-for-github-actions/security-hardening-your-deployments/configuring-openid-connect-in-amazon-web-services
