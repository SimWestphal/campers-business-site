# IAM Overview

<!-- Who can do what. Keep in sync with infra/. Good exam and interview material. -->

## Roles

| Role | Assumed by | Permissions (summary) | Trust condition |
|---|---|---|---|
| `github-ci-plan` | GitHub Actions (OIDC) | `sts:AssumeRole` on the CDK **lookup** role `arn:aws:iam::<account>:role/cdk-hnb659fds-lookup-role-<account>-<region>` (without it `cdk diff` fails in CI). Nothing else, as long as CI runs `cdk diff --no-change-set` (a change set would need the deploy role) | `repo:<owner>/<repo>:pull_request` |
| `github-ci-deploy` | GitHub Actions (OIDC) | `sts:AssumeRole` on the CDK bootstrap roles `cdk-hnb659fds-deploy-role-*`, `-file-publishing-role-*`, `-image-publishing-role-*`, `-lookup-role-*` (account + region). No direct resource permissions | `repo:<owner>/<repo>:environment:dev` |
| `cdk-hnb659fds-*` | CDK (created by `cdk bootstrap`) | deploy via CloudFormation | account trust (bootstrap default). The CloudFormation execution role gets `AdministratorAccess` by default (see follow-up in feature 00) |
| `<fn>-role` | Lambda | e.g. `dynamodb:PutItem` on `Bookings` | `lambda.amazonaws.com` |

Notes:
- `hnb659fds` is the default bootstrap qualifier. If you bootstrap with a custom qualifier, adjust the ARNs.
- Local access uses IAM Identity Center (`aws sso login --profile <profile>`), no long-lived access keys anywhere.

## OIDC Flow

```mermaid
sequenceDiagram
  participant GH as GitHub Actions
  participant OIDC as GitHub OIDC provider
  participant STS as AWS STS
  participant AWS as AWS account
  GH->>OIDC: request ID token (id-token: write)
  OIDC-->>GH: signed JWT (sub = repo:owner/repo:...)
  GH->>STS: AssumeRoleWithWebIdentity(JWT, role ARN)
  STS-->>GH: short-lived credentials (1h)
  GH->>AWS: cdk diff / deploy
```
