# 0002. Host the Next.js frontend as a static export on S3 + CloudFront

- Status: Accepted
- Date: 2026-12-08

## Context

The frontend is Next.js. It needs hosting on AWS that is simple, cheap and fits the Free Tier. Backend logic runs in Lambda behind API Gateway anyway.

## Decision

Build Next.js as a static export (`output: 'export'`) and serve it from a private S3 bucket through CloudFront (Origin Access Control).

## Alternatives Considered

- Amplify Hosting with SSR: pros: SSR and server actions work, managed CI. Cons: less control, less to learn about the building blocks, harder to model in CDK.
- OpenNext on Lambda + CloudFront: pros: full Next.js features. Cons: significantly more complex (several Lambdas, cache handling), more cost and debugging effort.

## Consequences

- Simple and cheap, good exam material (S3, CloudFront, OAC, cache invalidation).
- No SSR, no server actions, no Next.js API routes, no `next/image` optimization by default. Dynamic data comes from the API via client-side fetching.
- The app must be built (`next build` → `out/`) BEFORE `cdk deploy`, because CDK uploads the files (e.g. `BucketDeployment`). The CI deploy job currently only builds `infra/`: the hosting feature spec must add the frontend build step.
- Update 2026-12-14: IaC is now Terraform (ADR 0004), so `BucketDeployment` is not available. Feature 03 decides how the files are uploaded (e.g. `aws s3 sync` in CI after `terraform apply`).
- If SSR becomes necessary later, supersede this ADR.
