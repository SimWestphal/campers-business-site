variable "budget_alert_emails" {
  type        = set(string)
  description = "List with email addresses for notifications"
  sensitive   = true
  validation {
    condition     = length(var.budget_alert_emails) >= 1
    error_message = "Add at least one email address."
  }
  validation {
    condition = alltrue([
      for email in var.budget_alert_emails :
      can(regex("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$", email))
    ])
    error_message = "All entries have to be email addresses."
  }
}

variable "environment" {
  type        = string
  description = "Environment name"
}

variable "monthly_budget_limit" {
  type        = string
  description = "Monthly spending limit in USD"
}
