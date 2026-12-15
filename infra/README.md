# infra/

Infrastructure as Code only (Terraform, see ADR 0004). No application code here.

- First time per AWS service: **I write the code myself**, Claude explains and reviews (see `CLAUDE.md`, `context/aws-services.md`).
- Every resource is tagged `project=campers-business-site`, `env=<env>`.
- Before any apply: `terraform plan`, read the output, then apply manually or after explicit OK.
- Never commit state: `.terraform/`, `*.tfstate` and `*.tfvars` are git-ignored.
