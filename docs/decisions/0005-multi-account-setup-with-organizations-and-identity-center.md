# 0005. Multi-account setup with AWS Organizations and IAM Identity Center

- Status: Accepted
- Date: 2026-12-15

## Context

The project needs local AWS access without long-lived access keys (CLAUDE.md) and a place where workloads run that is separated from billing and administration. IAM Identity Center can grant access to AWS accounts only as an **organization instance**; a standalone account only gets an account instance without AWS account access, so `aws sso login` would not work there. Source: https://docs.aws.amazon.com/singlesignon/latest/userguide/identity-center-instances.html

The organization will hold other projects later, not only campers-business.

## Decision

- **AWS Organizations** with all features. The existing account is the management account, renamed to `org-management`. It runs no workloads; it holds billing, the organization, Identity Center and the organization-wide budget.
- **OU `Workloads`** for all workload accounts. Member accounts are named `<project>-<workload>-<env>`, e.g. `campers-site-dev` now, later `campers-site-prod` or `campers-app-dev`. One OU per project under `Workloads` if it grows.
- **IAM Identity Center**, organization instance, single-Region instance in `eu-central-1` (AWS owned key, no extra cost). Humans only sign in here (federated identity, temporary credentials).
- Permission sets are assigned to **groups**, not users: group `org-admins` (member: `simone.westphal`) gets `AdministratorAccess` (session 4 h) on `campers-site-dev` and `org-management`.
- **Break-glass**: the existing IAM user in `org-management` stays as emergency admin with password + MFA and no access keys. Root users have MFA and no access keys and are only used for root-only tasks.
- **Organization-wide budget** (5 USD/month, 80 % actual, 100 % forecasted, no filters) in `org-management`, created in the console. A second budget for `campers-site-dev` is written in Terraform (feature 00).
- Local CLI: one `sso-session` (`org`) and one profile per account (`campers-site-dev`).

## Alternatives Considered

- Single account with an IAM user and access keys: pros: simplest. Cons: long-lived keys (forbidden by CLAUDE.md), no separation of billing/admin and workloads.
- Single account with Identity Center account instance: pros: no Organization needed. Cons: an account instance cannot grant AWS account access, so no `aws sso login`.
- Single account with `aws login` (AWS CLI >= 2.32, console credentials of an IAM user): pros: no Organization needed, temporary credentials. Cons: still an IAM user per human, no multi-account structure for later projects and prod.
- Management account named after the project (`campers-management`): rejected, because the organization will also hold other projects.

## Consequences

- Workloads are isolated from billing and administration; a mistake in `campers-site-dev` cannot touch the organization (smaller blast radius).
- Onboarding a person later: create an Identity Center user, add to a group; offboarding: disable one user. No changes in the accounts.
- Every account needs its own root e-mail (`+` aliases of my address for now). If campers-business becomes a company, root e-mails move to company distribution lists; the management account cannot be swapped, only handed over, or the `campers-*` accounts move to a new organization.
- SCPs can be attached to `Workloads` later (e.g. EU regions only).
- Closing a member account is possible but slow (post-closure period), so names are chosen carefully.
- Costs: Organizations, Identity Center (AWS owned key) and budgets without actions are free.
