# IAM Overview

<!-- Who can do what. Keep in sync with infra/ and the console setup. Good exam and interview material.
     Public repo: no account IDs, e-mail addresses or portal URLs here. Use <placeholders>. -->

See ADR 0005 (account structure, Identity Center) and ADR 0004 (Terraform).

## Accounts

```mermaid
flowchart TD
  root["Root (organization)"]
  mgmt["org-management<br/>management account<br/>billing, Organizations, Identity Center,<br/>org-wide budget, break-glass IAM user"]
  ou["OU Workloads"]
  dev["campers-site-dev<br/>member account<br/>Terraform state, budget, OIDC, CI roles,<br/>website (from feature 03)"]
  root --> mgmt
  root --> ou
  ou --> dev
```

| Account | Purpose | Root user |
|---|---|---|
| `org-management` | management account: billing, Organizations, Identity Center, org-wide budget. **No workloads.** | MFA, no access keys, root-only tasks only |
| `campers-site-dev` (OU `Workloads`) | all resources of campers-business-site in dev | own root e-mail (`+campers-site-dev` alias), MFA to be set when needed |

Naming: `<project>-<workload>-<env>`. Later: `campers-site-prod`, `campers-app-dev`, other projects in their own accounts.

## Human access

| Who | How | Permissions | Where |
|---|---|---|---|
| `simone.westphal` (Identity Center user, MFA) via group `org-admins` | AWS access portal, `aws sso login` (temporary credentials, session 4 h) | permission set `AdministratorAccess` | `campers-site-dev`, `org-management` |
| IAM user (break-glass) in `org-management` | console only, password + MFA, **no access keys** | `AdministratorAccess` | `org-management` |
| Root users | console, MFA | everything | root-only tasks only |

- Identity Center: organization instance, single-Region instance in `eu-central-1`, AWS owned key, identity source: Identity Center directory.
- Permission sets are assigned to **groups**, never directly to users.
- Each permission set creates a role `AWSReservedSSO_<permission set>_<id>` in every assigned account; a CLI session shows up as `assumed-role/AWSReservedSSO_AdministratorAccess_…/simone.westphal`.
- Local CLI: `sso-session` `org` (start URL `<portal URL>`, SSO region `eu-central-1`), profile `campers-site-dev`. Terraform uses `AWS_PROFILE=campers-site-dev`.
- `AdministratorAccess` is for the only human admin, never for application roles (CLAUDE.md).

## Roles (Terraform, `infra/bootstrap/`, feature 00 step 13)

| Role | Assumed by | Permissions | Trust condition |
|---|---|---|---|
| `github-ci-plan` | GitHub Actions (OIDC), pull requests | `s3:ListBucket` on the state bucket; `s3:GetObject` on `dev/terraform.tfstate`. Runs `terraform plan -lock=false`, so no write access | `aud` = `sts.amazonaws.com`, `sub` = `repo:SimWestphal/campers-business-site:pull_request` |
| `github-ci-deploy` | GitHub Actions (OIDC), environment `dev` (required reviewer) | `s3:ListBucket` on the state bucket; `s3:GetObject`, `s3:PutObject` on `dev/terraform.tfstate`; `s3:GetObject`, `s3:PutObject`, `s3:DeleteObject` on `dev/terraform.tfstate.tflock` | `aud` = `sts.amazonaws.com`, `sub` = `repo:SimWestphal/campers-business-site:environment:dev` |
| `<fn>-role` | Lambda (later) | e.g. `dynamodb:PutItem` on `Bookings` | `lambda.amazonaws.com` |

- No `"Resource": "*"`. Later features add exactly the resource permissions they need to both CI roles (e.g. 03: S3 + CloudFront).
- Neither CI role can read or write the `bootstrap/` state or change IAM. `infra/bootstrap/` (state bucket, budget, OIDC provider, CI roles) is applied **only locally** by the human admin, so CI can never widen its own permissions.
- IAM requires the `sub` claim in trust policies for GitHub OIDC; pin it exactly, never `repo:<owner>/*`.

## Terraform state

- S3 bucket `<state bucket>` in `campers-site-dev`: versioning, SSE-S3 encryption, public access blocked, bucket owner enforced, TLS-only bucket policy, `prevent_destroy`.
- Keys: `bootstrap/terraform.tfstate` (local admin only), `dev/terraform.tfstate` (CI).
- Locking: S3-native lock file (`use_lockfile = true`), no DynamoDB table.

## OIDC Flow

```mermaid
sequenceDiagram
  participant GH as GitHub Actions
  participant OIDC as GitHub OIDC provider
  participant STS as AWS STS
  participant AWS as campers-site-dev
  GH->>OIDC: request ID token (id-token: write)
  OIDC-->>GH: signed JWT (sub = repo:owner/repo:...)
  GH->>STS: AssumeRoleWithWebIdentity(JWT, role ARN)
  STS-->>GH: short-lived credentials (1h)
  GH->>AWS: terraform plan / apply (infra/envs/dev, dev state only)
```

## Console setup log (feature 00, 2026-12-14/15)

1. Root user: MFA (already set), no access keys. Tutorial IAM user kept as break-glass: MFA added, no access keys.
2. AWS Organizations created (all features); existing account became the management account, renamed to `org-management`.
3. Organization-wide budget: 5 USD/month, cost budget, no filters, alerts 80 % actual and 100 % forecasted (e-mail), no actions.
4. OU `Workloads`; account `campers-site-dev` created (tags `project=campers-business-site`, `env=dev`) and moved into `Workloads`. `OrganizationAccountAccessRole` was created by Organizations.
5. Identity Center enabled in `eu-central-1` (organization instance, single-Region); user `simone.westphal` (MFA), group `org-admins`, permission set `AdministratorAccess` (4 h), group assigned to both accounts.
6. CLI: `aws configure sso` (session `org`, profile `campers-site-dev`); `aws sts get-caller-identity` shows the `AWSReservedSSO_AdministratorAccess` role in `campers-site-dev`.

## Runbook: verify the e-mail for AWS User Notifications (budget alerts)

Budget alerts are delivered through **AWS User Notifications**. A new recipient gets an e-mail "Thank you for subscribing to AWS User Notifications … verify your email" and must verify while signed in to the **account that owns the budget** (`campers-site-dev`), within 12 hours.

Pitfall: the "Verify email" link opens the classic console sign-in for IAM users. It does not pick up an IAM Identity Center session, and `campers-site-dev` has no IAM users, so the browser ends up in the wrong account. Verify via the CLI instead (the SSO profile works there):

```bash
aws sso login --profile campers-site-dev
# 1. find the contact ARN and its status (read-only; add --region us-east-1 if a region error appears)
aws notificationscontacts list-email-contacts --profile campers-site-dev
# 2. copy the "Verify email" link from the e-mail (right click, copy link); it contains a 7-character code [a-z0-9]
# 3. activate (max. 5 attempts per code)
aws notificationscontacts activate-email-contact --arn <contact ARN> --code <code> --profile campers-site-dev
# check: status is now active
aws notificationscontacts list-email-contacts --profile campers-site-dev
# link expired? request a new e-mail
aws notificationscontacts send-activation-code --arn <contact ARN> --profile campers-site-dev
```

Source: https://docs.aws.amazon.com/notificationscontacts/latest/APIReference/API_ActivateEmailContact.html
