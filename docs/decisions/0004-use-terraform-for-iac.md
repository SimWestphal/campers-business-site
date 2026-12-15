# 0004. Use Terraform for Infrastructure as Code

- Status: Accepted
- Date: 2026-12-14

## Context

ADR 0001 chose AWS CDK (TypeScript). Before any IaC was written (feature 00, phase 1 done in the console only), I reconsidered: Terraform appears more often in job postings and works beyond AWS. My goal is a cloud/platform engineering role; CDK is close to application development and would keep me in the developer role, while Terraform is the typical tool in cloud and platform job postings. Adding CDK later is easier than migrating from CDK to Terraform. The project is a learning and portfolio project, so what I learn and can show matters more than speed.

## Decision

Use Terraform (HCL, version >= 1.10) with the AWS provider in `infra/`. This supersedes ADR 0001.

- State: S3 backend in the account `campers-site-dev`, encrypted, versioned, with S3-native locking (`use_lockfile = true`). No DynamoDB lock table (DynamoDB locking is deprecated in the S3 backend).
- The state bucket itself is written in Terraform: created with local state first, then migrated into the bucket (`terraform init -migrate-state`).

## Alternatives Considered

- AWS CDK v2, TypeScript (ADR 0001): pros: same language as the app, CloudFormation under the hood (exam content). Cons: less common in job postings, AWS only, hides state and deploy permissions behind bootstrap roles.
- OpenTofu: pros: open-source fork, nearly identical syntax. Cons: "Terraform" is what job postings name.
- HCP Terraform (HashiCorp's hosted state and runs): pros: no state bucket to manage. Cons: less to learn about S3 and IAM, extra external service.

## Consequences

- Broader skill set: Terraform is used across clouds and in many job postings.
- Second language (HCL) next to TypeScript.
- CloudFormation is no longer learned as a side effect. The AWS exams (Cloud Practitioner, Solutions Architect) ask about CloudFormation, so I learn its basics separately.
- I manage the state myself: the state bucket must exist before everything else (chicken and egg), must never be public and must never be committed (`*.tfstate` is git-ignored).
- The CI roles need real resource permissions instead of assuming CDK bootstrap roles. Least privilege becomes visible and must grow per feature.
- Terraform is licensed under the BSL since 2023. Fine for this project.
- ADR 0002 assumed CDK `BucketDeployment` for uploading the static export; the hosting feature (03) must choose another way (e.g. `aws s3 sync` in CI after `terraform apply`).
