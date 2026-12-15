# {{Feature Name}}

<!-- Copy to context/features/NN_<kebab-name>.md (NN = next number). Keep features small:
     one branch, one commit, roughly < 10 files. Split larger work into phases.
     Infra-heavy features: consider one item for infra and one for application code. -->

## Overview

One or two sentences: what and why.

## Goals

- ...

## Acceptance Criteria

- [ ] Given ..., when ..., then ...
- [ ] lint, typecheck, tests and build pass
- [ ] `terraform validate` passes, plan reviewed (if infra changes)

## Out of Scope

- ...

## Infrastructure

<!-- Delete this section if nothing in infra/ changes. -->

| AWS resource | New / changed / removed | Purpose |
|---|---|---|
| e.g. DynamoDB table `Bookings` | new | stores bookings |

**First time for a service capability?** {{e.g. `DynamoDB: Streams` → yes: I write the IaC myself (see context/aws-services.md) | no}}

**IAM permissions needed** (least privilege, who needs what on which resource):

| Principal | Actions | Resource |
|---|---|---|
| e.g. Lambda `createBooking` | `dynamodb:PutItem` | table `Bookings` |

**Data / access patterns**: new or changed DynamoDB access patterns? Update `docs/architecture/access-patterns.md`.

## Costs

<!-- Rough estimate, e.g. "Lambda invocations + DynamoDB on-demand, within Free Tier".
     Flag anything always-on or outside the Free Tier (NAT Gateway, RDS, ALB, provisioned capacity). -->

- Expected: ...
- Cost risks / limits: ...

## Technical Notes

Constraints, affected areas, libraries with breaking changes, deployment order. CI changes needed (e.g. build step before `terraform apply`)?

## References

- @context/project-overview.md
- @context/coding-standards.md
- docs/architecture/...
- Docs: https://docs.aws.amazon.com/...
