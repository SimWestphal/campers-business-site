output "ci_plan_role_arn" {
  description = "ARN of the GitHub Actions role for terraform plan (pull requests)"
  value       = aws_iam_role.github_ci_plan.arn
}

output "ci_deploy_role_arn" {
  description = "ARN of the GitHub Actions role for terraform apply (environment dev)"
  value       = aws_iam_role.github_ci_deploy.arn
}
