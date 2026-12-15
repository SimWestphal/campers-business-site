# 0001. Use AWS CDK (TypeScript) for Infrastructure as Code

- Status: Superseded by [0004](0004-use-terraform-for-iac.md)
- Date: 2026-12-08

## Context

The project needs Infrastructure as Code. It is a learning and portfolio project for the AWS Cloud Engineer exam. Terraform is already covered in my DCI training. The application stack is TypeScript (Next.js, Lambda handlers in Node.js).

## Decision

Use AWS CDK v2 with TypeScript in `infra/`.

## Alternatives Considered

- Terraform: pros: multi-cloud, widely used, already part of my DCI training. Cons: second language (HCL) next to TypeScript, I would not learn CDK.
- AWS SAM / raw CloudFormation: pros: close to CloudFormation fundamentals. Cons: verbose, less reusable, weaker developer experience.

## Consequences

- One language for app and infra, shared types possible.
- Fits the AWS Developer Associate content (CDK, CloudFormation under the hood).
- After this project I know both CDK and Terraform.
- Requires `cdk bootstrap` per account and region; CI needs permission to assume the bootstrap roles.
