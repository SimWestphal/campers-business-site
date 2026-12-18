# AWS Services: who wrote the IaC first

<!-- Claude reads this before touching infra/. Granularity is SERVICE + CAPABILITY, not just the service:
     writing a table is different from a GSI or from Streams. A capability that is not listed here is NEW:
     Claude explains and reviews, I write the code. Add a row after I have written IaC for it the first time. -->

| Service: capability | Status | First written in (feature) | Date | What I learned / pitfalls |
|---|---|---|---|---|
| Terraform: setup + S3 state backend | written by me | 00_account-setup | 2026-12-15 | Biggest lesson: how the pieces fit together (provider, resources, state, backend). Backend block = where Terraform keeps its state, creates nothing in AWS; the bucket itself is a resource. Chicken and egg: bucket with local state first, then `init -migrate-state`; backend allows no references (read before the state). HCL: block `x { }` vs argument `x = …`; booleans without quotes. Terraform reads all `.tf` files of a folder as one: a copied example brought a duplicate `provider` block. Lock file into git, `.terraform/` not. `prevent_destroy` + versioning protect the state. |
| Budgets: budget + notification | written by me | 00_account-setup | 2026-12-18 | Variables + `terraform.tfvars` (git-ignored) keep personal data out of a public repo; never put it in `default`. `sensitive = true` hides values in plan output, not in the state. Validation blocks catch bad input early. Budget names must be unique per account, and `validate` does not check this (only `apply` would fail). Daily budget at 3 % of the monthly limit catches the spending pace early. Plan without `-out` is only a preview. |
| <!-- e.g. DynamoDB: table + GSI --> | <!-- written by me --> | <!-- 03_bookings-table --> | <!-- YYYY-MM-DD --> | <!-- key design, on-demand billing --> |
| <!-- e.g. DynamoDB: Streams (later, separate row) --> | | | | |
| <!-- e.g. Lambda: function + log retention --> | | | | |
| <!-- e.g. IAM: OIDC provider + CI roles --> | | | | |
