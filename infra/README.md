# infra/

Infrastructure as Code only (AWS CDK v2, TypeScript). No application code here.

- First time per AWS service: **I write the code myself**, Claude explains and reviews (see `CLAUDE.md`, `context/aws-services.md`).
- Every resource is tagged `project=campers-business-site`, `env=<env>`.
- Before any deploy: `cdk diff`, read the output, then deploy manually or after explicit OK.
